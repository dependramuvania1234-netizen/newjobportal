from rest_framework import serializers
from applications.models import Application
from accounts.serializers import UserSerializer
from jobs.serializers import JobListSerializer


class ApplicationSerializer(serializers.ModelSerializer):
    """
    Serializer for Application model - Full CRUD
    """
    applicant = UserSerializer(read_only=True)
    applicant_id = serializers.IntegerField(write_only=True, required=False)
    job = JobListSerializer(read_only=True)
    job_id = serializers.IntegerField(write_only=True)
    
    class Meta:
        model = Application
        fields = ['id', 'job', 'job_id', 'applicant', 'applicant_id', 'resume', 
                  'cover_letter', 'status', 'applied_at', 'updated_at']
        read_only_fields = ['id', 'applicant', 'applied_at', 'updated_at']
    
    def validate(self, data):
        """
        Validate that user hasn't already applied for this job
        """
        job_id = data.get('job_id')
        request = self.context.get('request')
        
        if request and job_id:
            existing = Application.objects.filter(
                job_id=job_id,
                applicant=request.user
            ).exists()
            if existing:
                raise serializers.ValidationError("You have already applied for this job")
        
        return data
    
    def create(self, validated_data):
        job_id = validated_data.pop('job_id')
        validated_data.pop('applicant_id', None)  # Remove if present
        
        from jobs.models import Job
        
        job = Job.objects.get(id=job_id)
        applicant = self.context['request'].user
        
        application = Application.objects.create(
            job=job, 
            applicant=applicant, 
            **validated_data
        )
        return application


class ApplicationListSerializer(serializers.ModelSerializer):
    """
    Simplified application serializer for listing applications
    """
    applicant_name = serializers.CharField(source='applicant.get_full_name', read_only=True)
    applicant_email = serializers.CharField(source='applicant.email', read_only=True)
    job_title = serializers.CharField(source='job.title', read_only=True)
    company_name = serializers.CharField(source='job.company_name', read_only=True)
    
    class Meta:
        model = Application
        fields = ['id', 'job_title', 'company_name', 'applicant_name', 'applicant_email', 
                  'status', 'applied_at']


class ApplicationDetailSerializer(serializers.ModelSerializer):
    """
    Detailed application serializer with full information
    """
    applicant = UserSerializer(read_only=True)
    job = JobListSerializer(read_only=True)
    
    class Meta:
        model = Application
        fields = ['id', 'job', 'applicant', 'resume', 'cover_letter', 
                  'status', 'applied_at', 'updated_at']
        read_only_fields = ['id', 'applied_at', 'updated_at']


class ApplicationStatusUpdateSerializer(serializers.ModelSerializer):
    """
    Serializer for updating application status only
    """
    class Meta:
        model = Application
        fields = ['status']
    
    def validate_status(self, value):
        """
        Validate status is one of the allowed choices
        """
        valid_statuses = [choice[0] for choice in Application.STATUS_CHOICES]
        if value not in valid_statuses:
            raise serializers.ValidationError(f"Status must be one of: {', '.join(valid_statuses)}")
        return value
        read_only_fields = ['id', 'applied_at']


class ApplicationDetailSerializer(serializers.ModelSerializer):
    """
    Detailed application serializer with full information
    """
    applicant = UserSerializer(read_only=True)
    job = JobListSerializer(read_only=True)
    
    class Meta:
        model = Application
        fields = ['id', 'job', 'applicant', 'resume', 'cover_letter', 'status', 
                  'applied_at', 'updated_at']
        read_only_fields = ['id', 'applied_at', 'updated_at']


class ApplicationStatusUpdateSerializer(serializers.ModelSerializer):
    """
    Serializer for updating application status
    """
    class Meta:
        model = Application
        fields = ['status']
