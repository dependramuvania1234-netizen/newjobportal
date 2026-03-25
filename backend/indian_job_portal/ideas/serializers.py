from rest_framework import serializers
from ideas.models import StartupIdea, Vote
from accounts.serializers import UserSerializer


class VoteSerializer(serializers.ModelSerializer):
    """
    Serializer for Vote model
    """
    voter_name = serializers.CharField(source='voter.username', read_only=True)
    
    class Meta:
        model = Vote
        fields = ['id', 'voter_name', 'vote', 'created_at']
        read_only_fields = ['id', 'created_at']


class StartupIdeaSerializer(serializers.ModelSerializer):
    """
    Serializer for StartupIdea model
    """
    creator = UserSerializer(read_only=True)
    creator_id = serializers.IntegerField(write_only=True)
    votes = VoteSerializer(many=True, read_only=True)
    total_votes = serializers.SerializerMethodField()
    
    class Meta:
        model = StartupIdea
        fields = ['id', 'creator', 'creator_id', 'title', 'description', 'category', 
                  'target_market', 'problem_statement', 'solution', 'market_size', 
                  'is_public', 'views_count', 'votes', 'total_votes', 
                  'created_at', 'updated_at']
        read_only_fields = ['id', 'creator', 'views_count', 'created_at', 'updated_at']
    
    def create(self, validated_data):
        creator_id = validated_data.pop('creator_id')
        from django.contrib.auth import get_user_model
        User = get_user_model()
        creator = User.objects.get(id=creator_id)
        idea = StartupIdea.objects.create(creator=creator, **validated_data)
        return idea
    
    def get_total_votes(self, obj):
        upvotes = obj.votes.filter(vote=1).count()
        downvotes = obj.votes.filter(vote=-1).count()
        return upvotes - downvotes


class StartupIdeaListSerializer(serializers.ModelSerializer):
    """
    Simplified serializer for startup idea listings
    """
    creator_name = serializers.CharField(source='creator.username', read_only=True)
    total_votes = serializers.SerializerMethodField()
    
    class Meta:
        model = StartupIdea
        fields = ['id', 'title', 'category', 'creator_name', 'target_market', 
                  'views_count', 'total_votes', 'created_at']
        read_only_fields = ['id', 'created_at']
    
    def get_total_votes(self, obj):
        upvotes = obj.votes.filter(vote=1).count()
        downvotes = obj.votes.filter(vote=-1).count()
        return upvotes - downvotes


class StartupIdeaDetailSerializer(serializers.ModelSerializer):
    """
    Detailed startup idea serializer with creator and votes
    """
    creator = UserSerializer(read_only=True)
    votes = VoteSerializer(many=True, read_only=True)
    total_votes = serializers.SerializerMethodField()
    
    class Meta:
        model = StartupIdea
        fields = ['id', 'creator', 'title', 'description', 'category', 
                  'target_market', 'problem_statement', 'solution', 'market_size', 
                  'is_public', 'views_count', 'votes', 'total_votes', 
                  'created_at', 'updated_at']
        read_only_fields = ['id', 'creator', 'views_count', 'created_at', 'updated_at']
    
    def get_total_votes(self, obj):
        upvotes = obj.votes.filter(vote=1).count()
        downvotes = obj.votes.filter(vote=-1).count()
        return upvotes - downvotes


class VoteCreateSerializer(serializers.ModelSerializer):
    """
    Serializer for creating votes
    """
    voter_id = serializers.IntegerField(write_only=True)
    idea_id = serializers.IntegerField(write_only=True)
    
    class Meta:
        model = Vote
        fields = ['voter_id', 'idea_id', 'vote']
    
    def create(self, validated_data):
        voter_id = validated_data.pop('voter_id')
        idea_id = validated_data.pop('idea_id')
        
        from django.contrib.auth import get_user_model
        User = get_user_model()
        
        voter = User.objects.get(id=voter_id)
        idea = StartupIdea.objects.get(id=idea_id)
        
        vote, created = Vote.objects.update_or_create(
            idea=idea,
            voter=voter,
            defaults={'vote': validated_data['vote']}
        )
        return vote
