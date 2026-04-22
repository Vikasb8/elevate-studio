from django.db import models


class ServiceInquiry(models.Model):
    full_name = models.CharField(max_length=100)
    email = models.EmailField()
    company_name = models.CharField(max_length=100)
    phone_number = models.CharField(max_length=20, blank=True, null=True)
    service_type = models.CharField(max_length=100)
    project_description = models.TextField()
    timeline = models.CharField(max_length=100)
    budget_range = models.CharField(max_length=100)
    agreed_to_contact = models.BooleanField()
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    is_reviewed = models.BooleanField(default=False)

    class Meta:
        ordering = ["-created_at"]
        verbose_name_plural = "Service Inquiries"

    def __str__(self):
        return f"{self.full_name} - {self.service_type}"


class ContactSubmission(models.Model):
    """New contact form model for the premium lead capture system."""
    name = models.CharField(max_length=150)
    email = models.EmailField()
    phone = models.CharField(max_length=30, blank=True, default="")
    project_type = models.CharField(max_length=100)
    budget = models.CharField(max_length=100, blank=True, default="")
    timeline = models.CharField(max_length=100, blank=True, default="")
    message = models.TextField()
    preferred_date = models.CharField(max_length=100, blank=True, default="")
    created_at = models.DateTimeField(auto_now_add=True)
    is_reviewed = models.BooleanField(default=False)

    class Meta:
        ordering = ["-created_at"]
        verbose_name_plural = "Contact Submissions"

    def __str__(self):
        return f"{self.name} — {self.project_type} ({self.created_at:%b %d, %Y})"
