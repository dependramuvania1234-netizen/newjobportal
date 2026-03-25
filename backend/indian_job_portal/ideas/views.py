from rest_framework import viewsets, status, filters
from rest_framework.decorators import action
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated, AllowAny
from django_filters.rest_framework import DjangoFilterBackend
from ideas.models import StartupIdea, Vote
from ideas.serializers import (
    StartupIdeaSerializer, StartupIdeaListSerializer, 
    StartupIdeaDetailSerializer, VoteCreateSerializer, VoteSerializer
)


class StartupIdeaViewSet(viewsets.ModelViewSet):
    """
    ViewSet for startup ideas
    """
    queryset = StartupIdea.objects.filter(is_public=True)
    serializer_class = StartupIdeaSerializer
    permission_classes = [AllowAny]
    filter_backends = [DjangoFilterBackend, filters.SearchFilter, filters.OrderingFilter]
    filterset_fields = ['category', 'is_public']
    search_fields = ['title', 'description', 'problem_statement', 'target_market']
    ordering_fields = ['created_at', 'views_count']
    ordering = ['-created_at']
    
    def get_serializer_class(self):
        if self.action == 'list':
            return StartupIdeaListSerializer
        elif self.action == 'retrieve':
            return StartupIdeaDetailSerializer
        return StartupIdeaSerializer
    
    def create(self, request, *args, **kwargs):
        """
        Override create to set creator as current user
        """
        data = request.data.copy()
        data['creator_id'] = request.user.id
        serializer = self.get_serializer(data=data)
        serializer.is_valid(raise_exception=True)
        self.perform_create(serializer)
        headers = self.get_success_headers(serializer.data)
        return Response(serializer.data, status=status.HTTP_201_CREATED, headers=headers)
    
    def retrieve(self, request, *args, **kwargs):
        """
        Increment view count when idea is retrieved
        """
        instance = self.get_object()
        instance.views_count += 1
        instance.save()
        serializer = self.get_serializer(instance)
        return Response(serializer.data)
    
    @action(detail=False, methods=['get'], permission_classes=[IsAuthenticated])
    def my_ideas(self, request):
        """
        Get ideas created by current user
        """
        ideas = StartupIdea.objects.filter(creator=request.user)
        serializer = StartupIdeaListSerializer(ideas, many=True)
        return Response(serializer.data)
    
    @action(detail=False, methods=['get'], permission_classes=[AllowAny])
    def trending(self, request):
        """
        Get trending ideas (most voted)
        """
        ideas = StartupIdea.objects.filter(is_public=True).order_by('-views_count')[:10]
        serializer = StartupIdeaListSerializer(ideas, many=True)
        return Response(serializer.data)
    
    @action(detail=False, methods=['get'], permission_classes=[AllowAny])
    def popular(self, request):
        """
        Get popular ideas based on votes
        """
        from django.db.models import Count, Q
        ideas = StartupIdea.objects.filter(is_public=True).annotate(
            vote_count=Count('votes', filter=Q(votes__vote=1))
        ).order_by('-vote_count')[:10]
        serializer = StartupIdeaListSerializer(ideas, many=True)
        return Response(serializer.data)
    
    @action(detail=True, methods=['post'], permission_classes=[IsAuthenticated])
    def vote(self, request, pk=None):
        """
        Vote on an idea
        """
        idea = self.get_object()
        data = {
            'voter_id': request.user.id,
            'idea_id': idea.id,
            'vote': request.data.get('vote')
        }
        serializer = VoteCreateSerializer(data=data)
        if serializer.is_valid():
            serializer.save()
            return Response({
                'message': 'Vote recorded successfully',
                'data': VoteSerializer(serializer.instance).data
            }, status=status.HTTP_201_CREATED)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)
    
    @action(detail=True, methods=['get'], permission_classes=[AllowAny])
    def votes(self, request, pk=None):
        """
        Get all votes for an idea
        """
        idea = self.get_object()
        votes = idea.votes.all()
        serializer = VoteSerializer(votes, many=True)
        return Response(serializer.data)


class VoteViewSet(viewsets.ModelViewSet):
    """
    ViewSet for votes
    """
    queryset = Vote.objects.all()
    serializer_class = VoteSerializer
    permission_classes = [IsAuthenticated]
    
    def create(self, request, *args, **kwargs):
        """
        Create a vote
        """
        data = {
            'voter_id': request.user.id,
            'idea_id': request.data.get('idea_id'),
            'vote': request.data.get('vote')
        }
        serializer = VoteCreateSerializer(data=data)
        if serializer.is_valid():
            serializer.save()
            return Response({
                'message': 'Vote recorded successfully',
                'data': VoteSerializer(serializer.instance).data
            }, status=status.HTTP_201_CREATED)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

