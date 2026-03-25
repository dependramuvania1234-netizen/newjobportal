from django.db import models
from django.contrib.auth import get_user_model

User = get_user_model()


class Job(models.Model):
    """
    Job listing model
    """
    JOB_TYPE_CHOICES = (
        ('full_time', 'Full Time'),
        ('part_time', 'Part Time'),
        ('contract', 'Contract'),
        ('freelance', 'Freelance'),
        ('internship', 'Internship'),
    )
    
    EXPERIENCE_CHOICES = (
        ('fresher', 'Fresher'),
        ('0_1', '0-1 Year'),
        ('1_3', '1-3 Years'),
        ('3_5', '3-5 Years'),
        ('5_plus', '5+ Years'),
    )
    
    recruiter = models.ForeignKey(User, on_delete=models.CASCADE, related_name='jobs_posted')
    title = models.CharField(max_length=100)
    description = models.TextField()
    company_name = models.CharField(max_length=100)
    company_logo = models.ImageField(upload_to='company_logos/', blank=True, null=True)
    location = models.CharField(max_length=100)
    city = models.CharField(max_length=50)
    state = models.CharField(max_length=50)
    salary_min = models.IntegerField(blank=True, null=True)
    salary_max = models.IntegerField(blank=True, null=True)
    job_type = models.CharField(max_length=20, choices=JOB_TYPE_CHOICES, default='full_time')
    experience_required = models.CharField(max_length=20, choices=EXPERIENCE_CHOICES, default='0_1')
    skills_required = models.TextField(help_text="Comma separated skills")
    is_active = models.BooleanField(default=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    
    def __str__(self):
        return f"{self.title} at {self.company_name}"
    
    class Meta:
        ordering = ['-created_at']
        indexes = [
            models.Index(fields=['city']),
            models.Index(fields=['job_type']),
            models.Index(fields=['is_active']),
        ]
