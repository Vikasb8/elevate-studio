from django.core.mail import send_mail
from django.conf import settings

def send_team_notification(inquiry):
    """Send email notification to the team about a new project inquiry."""
    subject = f"🚀 New Project Inquiry from {inquiry.full_name} - Elevate Studio"
    message = f"""
New project inquiry received!

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Client Details
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Name:        {inquiry.full_name}
Email:       {inquiry.email}
Company:     {inquiry.company_name}
Phone:       {inquiry.phone_number or 'Not provided'}
Service:     {inquiry.service_type}
Timeline:    {inquiry.timeline}
Budget:      {inquiry.budget_range}

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Project Description
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

{inquiry.project_description}

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Submitted: {inquiry.created_at.strftime('%B %d, %Y at %I:%M %p') if inquiry.created_at else 'N/A'}
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Please follow up with the client within 24 hours.
"""
    try:
        send_mail(
            subject=subject,
            message=message,
            from_email=settings.DEFAULT_FROM_EMAIL,
            recipient_list=[settings.TEAM_EMAIL],
            fail_silently=False,
        )
    except Exception as e:
        print(f"[EMAIL ERROR] Failed to send team notification: {e}")

def send_client_confirmation(inquiry):
    """Send confirmation email to the client."""
    subject = "Thanks for contacting Elevate Studio!"
    message = f"""
Hi {inquiry.full_name},

Thanks for reaching out to Elevate Studio! 🎉

We've received your inquiry about {inquiry.service_type} and our team is already reviewing your project details.

What happens next:
  → Our team will review your requirements
  → We'll reach out within 24 hours
  → We'll schedule a discovery call to discuss your project

If you have any urgent questions, feel free to reply to this email.

Best regards,
The Elevate Studio Team
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Elevate Studio | Creative Digital Agency
"""
    try:
        send_mail(
            subject=subject,
            message=message,
            from_email=settings.DEFAULT_FROM_EMAIL,
            recipient_list=[inquiry.email],
            fail_silently=False,
        )
    except Exception as e:
        print(f"[EMAIL ERROR] Failed to send client confirmation: {e}")


# ─── NEW CONTACT FORM EMAILS ─────────────────────────────────

def send_contact_team_email(submission):
    """Notify team about a new contact form submission."""
    subject = f"📩 New Lead: {submission.name} — {submission.project_type}"
    message = f"""
New contact form submission!

━━━━ Client Info ━━━━
Name:         {submission.name}
Email:        {submission.email}
Phone:        {submission.phone or 'Not provided'}

━━━━ Project Details ━━━━
Type:         {submission.project_type}
Budget:       {submission.budget or 'Not specified'}
Timeline:     {submission.timeline or 'Not specified'}
Preferred:    {submission.preferred_date or 'Not specified'}

━━━━ Message ━━━━
{submission.message}

━━━━━━━━━━━━━━━━━━━━━━
Submitted: {submission.created_at.strftime('%B %d, %Y at %I:%M %p') if submission.created_at else 'N/A'}

Follow up within 24 hours.
"""
    try:
        send_mail(
            subject=subject,
            message=message,
            from_email=settings.DEFAULT_FROM_EMAIL,
            recipient_list=[settings.TEAM_EMAIL],
            fail_silently=False,
        )
    except Exception as e:
        print(f"[EMAIL ERROR] Contact team email failed: {e}")


def send_contact_auto_reply(submission):
    """Auto-reply to the user after contact form submission."""
    subject = "We received your message — Elevate Studio"
    message = f"""
Hi {submission.name},

Thanks for reaching out! We've received your message about {submission.project_type}.

Our team will review your project details and get back to you within 24 hours.

Best regards,
The Elevate Studio Team
"""
    try:
        send_mail(
            subject=subject,
            message=message,
            from_email=settings.DEFAULT_FROM_EMAIL,
            recipient_list=[submission.email],
            fail_silently=False,
        )
    except Exception as e:
        print(f"[EMAIL ERROR] Contact auto-reply failed: {e}")
