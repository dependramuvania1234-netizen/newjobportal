from rest_framework import serializers
from jobs.models import Job
from accounts.serializers import UserSerializer


class JobSerializer(serializers.ModelSerializer):
    """
    Serializer for Job model
    """
    recruiter = UserSerializer(read_only=True)

    class Meta:
        model = Job
        fields = ['id', 'recruiter', 'title', 'description', 
                  'company_name', 'company_logo', 'location', 'city', 'state', 
                  'salary_min', 'salary_max', 'job_type', 'experience_required', 
                  'skills_required', 'is_active', 'created_at', 'updated_at']
        read_only_fields = ['id', 'recruiter', 'created_at', 'updated_at']


class JobListSerializer(serializers.ModelSerializer):
    """
    Simplified serializer for job listings
    """
    recruiter_name = serializers.CharField(source='recruiter.get_full_name', read_only=True)
    
    class Meta:
        model = Job
        fields = ['id', 'title', 'company_name', 'location', 'city', 'salary_min', 
                  'salary_max', 'job_type', 'experience_required', 'recruiter_name', 'created_at']
        read_only_fields = ['id', 'created_at']


class JobDetailSerializer(serializers.ModelSerializer):
    """
    Detailed job serializer with recruiter info
    """
    recruiter = UserSerializer(read_only=True)
    applications_count = serializers.SerializerMethodField()
    
    class Meta:
        model = Job
        fields = ['id', 'recruiter', 'title', 'description', 'company_name', 
                  'company_logo', 'location', 'city', 'state', 'salary_min', 
                  'salary_max', 'job_type', 'experience_required', 'skills_required', 
                  'is_active', 'applications_count', 'created_at', 'updated_at']
        read_only_fields = ['id', 'recruiter', 'applications_count', 'created_at', 'updated_at']
    
    def get_applications_count(self, obj):
        return obj.applications.filter(status='applied').count()
