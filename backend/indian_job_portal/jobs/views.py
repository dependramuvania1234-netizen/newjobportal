import requests
from rest_framework import viewsets, status, filters
from rest_framework.decorators import action, api_view
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated, AllowAny, IsAuthenticatedOrReadOnly
from rest_framework.pagination import PageNumberPagination
# DjangoFilterBackend ko hata diya, isliye import bhi comment kar diya
# from django_filters.rest_framework import DjangoFilterBackend
from jobs.models import Job
from jobs.serializers import JobSerializer, JobListSerializer, JobDetailSerializer


class JobPagination(PageNumberPagination):
    page_size = 10
    page_size_query_param = 'page_size'
    max_page_size = 100


class JobViewSet(viewsets.ModelViewSet):
    """
    ViewSet for job listings with proper filtering and pagination
    """
    queryset = Job.objects.all()
    serializer_class = JobSerializer
    permission_classes = [IsAuthenticatedOrReadOnly]
    pagination_class = JobPagination

    # SAFE FILTERS: Ye crash nahi honge
    filter_backends = [filters.SearchFilter, filters.OrderingFilter]
    search_fields = ['title', 'description', 'company_name', 'skills_required']
    ordering_fields = ['created_at', 'salary_max']
    ordering = ['-created_at']

    def get_queryset(self):
        queryset = Job.objects.all()

        # Frontend parameters handle karo manually
        search = self.request.query_params.get('search')
        if search:
            # Search in multiple fields for better results
            queryset = queryset.filter(
                title__icontains=search
            ) | queryset.filter(
                description__icontains=search
            ) | queryset.filter(
                company_name__icontains=search
            ) | queryset.filter(
                skills_required__icontains=search
            )

        # Handle keyword parameter as well (alternative to search)
        keyword = self.request.query_params.get('keyword')
        if keyword:
            queryset = queryset.filter(
                title__icontains=keyword
            ) | queryset.filter(
                description__icontains=keyword
            ) | queryset.filter(
                company_name__icontains=keyword
            ) | queryset.filter(
                skills_required__icontains=keyword
            )

        location = self.request.query_params.get('location')
        if location:
            # Search in both city and state fields
            queryset = queryset.filter(
                city__icontains=location
            ) | queryset.filter(
                state__icontains=location
            )

        job_type = self.request.query_params.get('job_type')
        if job_type:
            queryset = queryset.filter(job_type__icontains=job_type)

        # Salary filtering
        salary_min = self.request.query_params.get('salary_min')
        if salary_min:
            try:
                salary_min = int(salary_min)
                queryset = queryset.filter(salary_max__gte=salary_min)
            except (ValueError, TypeError):
                pass  # Ignore invalid salary values

        salary_max = self.request.query_params.get('salary_max')
        if salary_max:
            try:
                salary_max = int(salary_max)
                queryset = queryset.filter(salary_min__lte=salary_max)
            except (ValueError, TypeError):
                pass  # Ignore invalid salary values

        # Experience level filtering
        experience_level = self.request.query_params.get('experience_level')
        if experience_level:
            queryset = queryset.filter(experience_level__icontains=experience_level)

        return queryset

    def list(self, request, *args, **kwargs):
        """
        Override list method to return proper pagination format
        """
        queryset = self.filter_queryset(self.get_queryset())

        page = self.paginate_queryset(queryset)
        if page is not None:
            serializer = self.get_serializer(page, many=True)
            return self.get_paginated_response(serializer.data)

        serializer = self.get_serializer(queryset, many=True)
        return Response(serializer.data)

    def get_serializer_class(self):
        if self.action == 'list':
            return JobListSerializer
        elif self.action == 'retrieve':
            return JobDetailSerializer
        return JobSerializer

    def perform_create(self, serializer):
        """Auto-assign logged-in user as the recruiter"""
        serializer.save(recruiter=self.request.user)

    @action(detail=False, methods=['get'], permission_classes=[IsAuthenticated])
    def my_jobs(self, request):
        """Return jobs posted by the currently logged-in recruiter"""
        queryset = Job.objects.filter(recruiter=request.user).order_by('-created_at')
        page = self.paginate_queryset(queryset)
        if page is not None:
            serializer = JobListSerializer(page, many=True)
            return self.get_paginated_response(serializer.data)
        serializer = JobListSerializer(queryset, many=True)
        return Response(serializer.data)

# ======== LIVE RAPIDAPI FUNCTION ========
@api_view(['GET'])
def live_jobs(request):
    search_query = request.query_params.get('search', 'Python developer')
    location_query = request.query_params.get('location', 'India')
    
    url = "https://jsearch.p.rapidapi.com/search"
    querystring = {"query": f"{search_query} in {location_query}", "num_pages": "1"}
    headers = {
        "X-RapidAPI-Key": "17c4672345msha145905b3c5b568p12c2f8jsn36addf7d9a37",
        "X-RapidAPI-Host": "jsearch.p.rapidapi.com"
    }

    try:
        response = requests.get(url, headers=headers, params=querystring)
        if response.status_code == 200:
            data = response.json().get('data', [])
            
            # YE SABSE IMPORTANT HAI: Data ko Frontend ke format mein convert karo
            formatted_jobs = []
            for job in data:
                formatted_jobs.append({
                    "id": job.get("job_id"),
                    "title": job.get("job_title"),           # Map job_title -> title
                    "company_name": job.get("employer_name"), # Map employer_name -> company_name
                    "location": job.get("job_city"),
                    "description": job.get("job_description"),
                    "job_type": job.get("job_employment_type"),
                    "salary_min": job.get("job_min_salary"),
                    "salary_max": job.get("job_max_salary"),
                    "created_at": job.get("job_posted_at_datetime_utc"),
                    "apply_link": job.get("job_apply_link"),
                })
            
            return Response(formatted_jobs)
        else:
            return Response({"error": "API Error"}, status=400)
    except Exception as e:
        return Response({"error": str(e)}, status=500)