from django.contrib import admin
from applications.models import Application


class ApplicationAdmin(admin.ModelAdmin):
    model = Application
    list_display = ['get_applicant_name', 'get_job_title', 'status', 'applied_at', 'updated_at']
    list_filter = ['status', 'applied_at', 'job']
    search_fields = ['applicant__username', 'job__title']
    readonly_fields = ['applied_at', 'updated_at']
    fieldsets = (
        ('Application Details', {'fields': ('job', 'applicant')}),
        ('Application Content', {'fields': ('resume', 'cover_letter')}),
        ('Status', {'fields': ('status',)}),
        ('Timestamps', {'fields': ('applied_at', 'updated_at')}),
    )
    ordering = ['-applied_at']
    
    def get_applicant_name(self, obj):
        return obj.applicant.get_full_name() or obj.applicant.username
    get_applicant_name.short_description = 'Applicant'
    
    def get_job_title(self, obj):
        return obj.job.title
    get_job_title.short_description = 'Job'


admin.site.register(Application, ApplicationAdmin)
