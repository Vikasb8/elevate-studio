from django.urls import path
from .views import ServiceInquiryCreateView, ContactSubmissionCreateView

urlpatterns = [
    path("inquiries/", ServiceInquiryCreateView.as_view(), name="create-inquiry"),
    path("contact/", ContactSubmissionCreateView.as_view(), name="contact-submit"),
]
