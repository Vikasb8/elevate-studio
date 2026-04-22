from rest_framework import serializers
from .models import ServiceInquiry, ContactSubmission


class ServiceInquirySerializer(serializers.ModelSerializer):
    class Meta:
        model = ServiceInquiry
        fields = "__all__"
        read_only_fields = ["id", "created_at", "updated_at", "is_reviewed"]

    def validate_agreed_to_contact(self, value):
        if not value:
            raise serializers.ValidationError("You must agree to be contacted.")
        return value
    
    def validate_project_description(self, value):
        if len(value.strip()) < 10:
            raise serializers.ValidationError("Project description must be at least 10 characters.")
        return value.strip()


class ContactSubmissionSerializer(serializers.ModelSerializer):
    class Meta:
        model = ContactSubmission
        fields = "__all__"
        read_only_fields = ["id", "created_at", "is_reviewed"]

    def validate_message(self, value):
        if len(value.strip()) < 10:
            raise serializers.ValidationError("Please provide a more detailed project description (at least 10 characters).")
        return value.strip()

    def validate_email(self, value):
        return value.lower().strip()
