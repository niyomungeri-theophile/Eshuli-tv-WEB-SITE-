// ================================
// EMAIL NOTIFICATION SERVICE
// ================================
// Using EmailJS for client-side email sending
// Sign up for free at: https://www.emailjs.com

// IMPORTANT: Replace these with your actual EmailJS credentials
const EMAILJS_SERVICE_ID = 'YOUR_SERVICE_ID';
const EMAILJS_TEMPLATE_ID = 'YOUR_TEMPLATE_ID';
const EMAILJS_PUBLIC_KEY = 'YOUR_PUBLIC_KEY';

// Initialize EmailJS (must be done before sending)
export function initializeEmailJS() {
    if (typeof emailjs !== 'undefined') {
        emailjs.init(EMAILJS_PUBLIC_KEY);
        console.log('EmailJS initialized');
    } else {
        console.warn('EmailJS library not loaded. Email notifications will be disabled.');
    }
}

// ================================
// SEND EMAIL NOTIFICATION
// ================================
export async function sendEmailNotification(options) {
    try {
        if (typeof emailjs === 'undefined') {
            console.warn('EmailJS not available');
            return { success: false, error: 'Email service not configured' };
        }

        const templateParams = {
            to_email: options.to,
            subject: options.subject,
            message: options.message,
            from_name: 'Eshuli Technology Ltd',
            reply_to: 'support@eshuli.rw'
        };

        const response = await emailjs.send(
            EMAILJS_SERVICE_ID,
            EMAILJS_TEMPLATE_ID,
            templateParams
        );

        console.log('Email sent successfully:', response);
        return { success: true, messageId: response.text };
    } catch (error) {
        console.error('Email sending error:', error);
        return { success: false, error: error.message };
    }
}

// ================================
// SEND CONTACT FORM CONFIRMATION
// ================================
export async function sendContactConfirmation(email, name) {
    const message = `
        Dear ${name},
        
        Thank you for contacting Eshuli Technology Ltd. We have received your message and will respond as soon as possible.
        
        Our team typically responds within 24-48 business hours.
        
        Best regards,
        Eshuli Technology Ltd Team
        support@eshuli.rw
        +250 790 123 456
    `;

    return await sendEmailNotification({
        to: email,
        subject: 'Thank You - Eshuli Technology Contact Form',
        message: message
    });
}

// ================================
// SEND INTERNSHIP CONFIRMATION
// ================================
export async function sendInternshipConfirmation(email, name) {
    const message = `
        Dear ${name},
        
        Thank you for applying for an internship position at Eshuli Technology Ltd!
        
        We have received your application and will review it carefully. We will contact you within 5-7 business days with updates.
        
        If you have any questions, feel free to reach out to us.
        
        Best regards,
        HR Department
        Eshuli Technology Ltd
        hr@eshuli.rw
    `;

    return await sendEmailNotification({
        to: email,
        subject: 'Application Received - Eshuli Technology Internship',
        message: message
    });
}

// ================================
// SEND MAINTENANCE CONFIRMATION
// ================================
export async function sendMaintenanceConfirmation(email, customerName, tvBrand) {
    const message = `
        Dear ${customerName},
        
        Your TV maintenance request has been received. We appreciate your trust in Eshuli Technology Ltd!
        
        TV Brand: ${tvBrand}
        
        Our technicians will contact you within 24 hours to schedule an appointment at your convenience.
        
        Thank you for choosing us!
        
        Best regards,
        Service Department
        Eshuli Technology Ltd
        service@eshuli.rw
        +250 730 987 654
    `;

    return await sendEmailNotification({
        to: email,
        subject: 'Service Request Confirmed - Eshuli Technology TV Maintenance',
        message: message
    });
}

// ================================
// SEND ADMIN NOTIFICATION
// ================================
export async function sendAdminNotification(type, data) {
    const adminEmail = 'admin@eshuli.rw';
    let message = '';

    if (type === 'contact') {
        message = `
            New contact form submission:
            
            Name: ${data.name}
            Email: ${data.email}
            Phone: ${data.phone}
            Service: ${data.service}
            Message: ${data.message}
        `;
    } else if (type === 'internship') {
        message = `
            New internship application:
            
            Name: ${data.fullName}
            Email: ${data.email}
            Phone: ${data.phone}
            Field: ${data.field}
            Type: ${data.internshipType}
        `;
    } else if (type === 'maintenance') {
        message = `
            New maintenance request:
            
            Customer: ${data.customerName}
            Email: ${data.email}
            Phone: ${data.phone}
            TV: ${data.tvBrand} ${data.tvModel}
            Issue: ${data.issue}
        `;
    }

    return await sendEmailNotification({
        to: adminEmail,
        subject: `New ${type} - Eshuli Technology`,
        message: message
    });
}

console.log('%c Email Service Module Loaded ', 'background: #00FF00; color: #1a1a1a; font-size: 12px; padding: 5px;');

// ================================
// SETUP INSTRUCTIONS
// ================================
/*
TO ENABLE EMAIL NOTIFICATIONS:

1. Sign up for EmailJS (free tier available):
   https://www.emailjs.com/

2. Create an email service:
   - Add your email service (Gmail, Outlook, etc.)
   - Save the SERVICE_ID

3. Create an email template:
   - Use template variables: {{to_email}}, {{subject}}, {{message}}, {{from_name}}, {{reply_to}}
   - Save the TEMPLATE_ID

4. Get your Public Key:
   - Copy from EmailJS Account settings

5. Update the constants at the top of this file:
   - EMAILJS_SERVICE_ID = 'service_xxxxx'
   - EMAILJS_TEMPLATE_ID = 'template_xxxxx'
   - EMAILJS_PUBLIC_KEY = 'public_key_xxxxx'

6. Add EmailJS library to index.html:
   <script src="https://cdn.jsdelivr.net/npm/@emailjs/browser@3/dist/index.min.js"></script>

7. Call initializeEmailJS() on page load

For production, use Firebase Cloud Functions instead:
https://firebase.google.com/docs/functions/get-started
*/
