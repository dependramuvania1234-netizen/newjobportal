from django.contrib import admin
from jobs.models import Job


class JobAdmin(admin.ModelAdmin):
    model = Job
    list_display = ['title', 'company_name', 'location', 'job_type', 'experience_required', 'is_active', 'created_at']
    list_filter = ['job_type', 'experience_required', 'is_active', 'city', 'created_at']
    search_fields = ['title', 'company_name', 'description', 'skills_required']
    readonly_fields = ['created_at', 'updated_at']
    fieldsets = (
        ('Job Details', {'fields': ('recruiter', 'title', 'description')}),
        ('Company Info', {'fields': ('company_name', 'company_logo')}),
        ('Location', {'fields': ('location', 'city', 'state')}),
        ('Compensation & Experience', {'fields': ('salary_min', 'salary_max', 'job_type', 'experience_required')}),
        ('Requirements', {'fields': ('skills_required',)}),
        ('Status', {'fields': ('is_active',)}),
        ('Timestamps', {'fields': ('created_at', 'updated_at')}),
    )
    ordering = ['-created_at']


admin.site.register(Job, JobAdmin)
