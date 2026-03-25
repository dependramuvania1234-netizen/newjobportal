from django.contrib import admin
from django.contrib.auth.admin import UserAdmin
from accounts.models import User


class CustomUserAdmin(UserAdmin):
    model = User
    fieldsets = UserAdmin.fieldsets + (
        ('Additional Info', {'fields': ('role', 'phone_number', 'city', 'state', 'profile_image', 'bio', 'is_email_verified')}),
    )
    list_display = ['username', 'email', 'first_name', 'last_name', 'role', 'is_email_verified']
    list_filter = ['role', 'is_email_verified', 'created_at']
    search_fields = ['username', 'email', 'first_name', 'last_name']
    ordering = ['-created_at']


admin.site.register(User, CustomUserAdmin)
