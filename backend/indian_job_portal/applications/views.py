from rest_framework import viewsets, status, filters
from rest_framework.decorators import action
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated, AllowAny
from django_filters.rest_framework import DjangoFilterBackend
from django.http import FileResponse
from applications.models import Application
from applications.serializers import (
    ApplicationSerializer, ApplicationListSerializer, 
    ApplicationDetailSerializer, ApplicationStatusUpdateSerializer
)


class ApplicationViewSet(viewsets.ModelViewSet):
    """
    ViewSet for job applications
    
    Endpoints:
    - POST /api/applications/ - Apply for job (job seekers)
    - GET /api/applications/my_applications/ - View own applications
    - GET /api/applications/job/{job_id}/ - View job applicants (recruiters)
    - PATCH /api/applications/{id}/update_status/ - Update status (recruiters)
    - POST /api/applications/{id}/shortlist/ - Shortlist (recruiters)
    - POST /api/applications/{id}/reject/ - Reject (recruiters)
    - GET /api/applications/{id}/download_resume/ - Download resume (recruiters)
    """
    queryset = Application.objects.all()
    serializer_class = ApplicationSerializer
    permission_classes = [IsAuthenticated]
    filter_backends = [DjangoFilterBackend, filters.OrderingFilter]
    filterset_fields = ['status', 'job']
    ordering_fields = ['applied_at', 'updated_at']
    ordering = ['-applied_at']
    
    def get_serializer_class(self):
        if self.action == 'list':
            return ApplicationListSerializer
        elif self.action == 'retrieve':
            return ApplicationDetailSerializer
        elif self.action == 'update_status':
            return ApplicationStatusUpdateSerializer
        return ApplicationSerializer
    
    def get_queryset(self):
        """
        Filter applications based on user role
        """
        user = self.request.user
        
        # Recruiters can only see applications for their jobs
        if hasattr(user, 'profile') and getattr(user, 'role', None) == 'recruiter':
            return Application.objects.filter(job__recruiter=user)
        
        # Job seekers can only see their own applications
        return Application.objects.filter(applicant=user)
    
    def create(self, request, *args, **kwargs):
        """
        Create an application (job seekers only)
        """
        # Check user role
        user_role = getattr(request.user, 'role', None)
        if user_role == 'recruiter':
            return Response({
                'error': 'Recruiters cannot apply for jobs'
            }, status=status.HTTP_403_FORBIDDEN)
        
        data = request.data.copy()
        serializer = self.get_serializer(data=data, context={'request': request})
        serializer.is_valid(raise_exception=True)
        self.perform_create(serializer)
        headers = self.get_success_headers(serializer.data)
        return Response(
            {
                'message': 'Application submitted successfully',
                'data': serializer.data
            },
            status=status.HTTP_201_CREATED,
            headers=headers
        )
    
    @action(detail=False, methods=['get'], permission_classes=[IsAuthenticated])
    def my_applications(self, request):
        """
        Get applications submitted by current job seeker
        """
        applications = Application.objects.filter(applicant=request.user)
        serializer = ApplicationListSerializer(applications, many=True)
        return Response({
            'count': applications.count(),
            'results': serializer.data
        })
    
    @action(detail=False, methods=['get'], permission_classes=[IsAuthenticated])
    def job(self, request):
        """
        Get applications for a specific job (recruiters only)
        Query param: ?job_id=1
        """
        job_id = request.query_params.get('job_id')
        if not job_id:
            return Response({
                'error': 'job_id query parameter is required'
            }, status=status.HTTP_400_BAD_REQUEST)
        
        applications = Application.objects.filter(
            job_id=job_id,
            job__recruiter=request.user
        )
        
        if not applications.exists():
            return Response({
                'error': 'You do not have permission to view these applications or job not found'
            }, status=status.HTTP_403_FORBIDDEN)
        
        serializer = ApplicationListSerializer(applications, many=True)
        return Response({
            'count': applications.count(),
            'results': serializer.data
        })
    
    @action(detail=True, methods=['patch'], permission_classes=[IsAuthenticated])
    def update_status(self, request, pk=None):
        """
        Update application status
        Only recruiters who posted the job can update
        """
        application = self.get_object()
        
        # Check permission
        if application.job.recruiter != request.user:
            return Response({
                'error': 'You do not have permission to update this application'
            }, status=status.HTTP_403_FORBIDDEN)
        
        serializer = self.get_serializer(application, data=request.data, partial=True)
        serializer.is_valid(raise_exception=True)
        serializer.save()
        return Response({
            'message': 'Application status updated successfully',
            'data': ApplicationDetailSerializer(application).data
        }, status=status.HTTP_200_OK)
    
    @action(detail=True, methods=['post'], permission_classes=[IsAuthenticated])
    def shortlist(self, request, pk=None):
        """
        Shortlist an application
        """
        application = self.get_object()
        
        if application.job.recruiter != request.user:
            return Response({
                'error': 'You do not have permission to update this application'
            }, status=status.HTTP_403_FORBIDDEN)
        
        application.status = 'shortlisted'
        application.save()
        return Response({
            'message': 'Application shortlisted successfully',
            'data': ApplicationDetailSerializer(application).data
        }, status=status.HTTP_200_OK)
    
    @action(detail=True, methods=['post'], permission_classes=[IsAuthenticated])
    def reject(self, request, pk=None):
        """
        Reject an application
        """
        application = self.get_object()
        
        if application.job.recruiter != request.user:
            return Response({
                'error': 'You do not have permission to update this application'
            }, status=status.HTTP_403_FORBIDDEN)
        
        application.status = 'rejected'
        application.save()
        return Response({
            'message': 'Application rejected',
            'data': ApplicationDetailSerializer(application).data
        }, status=status.HTTP_200_OK)
    
    @action(detail=True, methods=['get'], permission_classes=[IsAuthenticated])
    def download_resume(self, request, pk=None):
        """
        Download resume file
        Only recruiters can download
        """
        application = self.get_object()
        
        # Check permission
        if application.job.recruiter != request.user:
            return Response({
                'error': 'You do not have permission to download this resume'
            }, status=status.HTTP_403_FORBIDDEN)
        
        if not application.resume:
            return Response({
                'error': 'No resume attached to this application'
            }, status=status.HTTP_404_NOT_FOUND)
        
        return FileResponse(
            application.resume.open('rb'),
            as_attachment=True,
            filename=f"{application.applicant.username}_resume.pdf"
        )

