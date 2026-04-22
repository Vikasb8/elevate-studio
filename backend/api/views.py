from rest_framework import generics, status
from rest_framework.response import Response
from .models import ServiceInquiry, ContactSubmission
from .serializers import ServiceInquirySerializer, ContactSubmissionSerializer
from .emails import send_team_notification, send_client_confirmation, send_contact_team_email, send_contact_auto_reply


class ServiceInquiryCreateView(generics.CreateAPIView):
    """
    POST /api/inquiries/
    Creates a new project inquiry, saves to DB, and sends email notifications.
    """
    queryset = ServiceInquiry.objects.all()
    serializer_class = ServiceInquirySerializer

    def create(self, request, *args, **kwargs):
        serializer = self.get_serializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        inquiry = serializer.save()

        # Send emails (non-blocking in dev since we use console backend)
        send_team_notification(inquiry)
        send_client_confirmation(inquiry)

        return Response(
            {
                "status": "success",
                "message": "Thank you for your inquiry!",
                "inquiry_id": inquiry.id,
            },
            status=status.HTTP_201_CREATED,
        )


class ContactSubmissionCreateView(generics.CreateAPIView):
    """
    POST /api/contact/
    Creates a new contact submission from the lead capture form.
    """
    queryset = ContactSubmission.objects.all()
    serializer_class = ContactSubmissionSerializer

    def create(self, request, *args, **kwargs):
        serializer = self.get_serializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        submission = serializer.save()

        send_contact_team_email(submission)
        send_contact_auto_reply(submission)

        return Response(
            {
                "status": "success",
                "message": "Your request has been received. We'll contact you shortly.",
            },
            status=status.HTTP_201_CREATED,
        )
