from django.contrib import admin
from .models import ServiceInquiry, ContactSubmission

@admin.register(ServiceInquiry)
class ServiceInquiryAdmin(admin.ModelAdmin):
    list_display = ("full_name", "email", "service_type", "created_at", "is_reviewed")
    list_filter = ("service_type", "is_reviewed", "timeline", "budget_range")
    search_fields = ("full_name", "email", "company_name")


@admin.register(ContactSubmission)
class ContactSubmissionAdmin(admin.ModelAdmin):
    list_display = ("name", "email", "project_type", "budget", "timeline", "created_at", "is_reviewed")
    list_filter = ("project_type", "is_reviewed", "budget", "timeline")
    search_fields = ("name", "email", "message")
    readonly_fields = ("created_at",)
