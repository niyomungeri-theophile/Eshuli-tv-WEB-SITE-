# Admin Dashboard & Email Notifications Setup

## Features Included

### 1. **Admin Dashboard** (admin.html)
Professional admin panel for managing all submissions:
- 📊 Dashboard with statistics
- 📧 Contact form submissions
- 💼 Internship applications
- 🔧 Maintenance requests
- 👥 User management
- 📱 Fully responsive design

### 2. **Contact Form Integration**
- Forms now submit directly to Firebase
- Real-time form validation
- Success/error notifications
- Automatic email confirmations (optional)

### 3. **Email Notifications**
Multiple notification systems available:
- EmailJS (client-side)
- Firebase Cloud Functions (backend)
- SendGrid integration (optional)

---

## Quick Start Guide

### Access Admin Dashboard

1. **Login Requirements:**
   - Admin must be registered in Firebase
   - Navigate to: `frontend/admin.html`
   - Authenticates via Firebase Auth

2. **Dashboard URL:**
   ```
   file:///c:/Users/Theophile/Desktop/eshul%20tv%20websit/frontend/admin.html
   ```

### Admin Features

**Dashboard Tab:**
- View statistics for all submissions
- See recent submissions at a glance

**Contact Forms Tab:**
- View all contact submissions
- Click "View" to see full details
- Respond to contacts with email reply
- Track response status

**Internship Applications Tab:**
- Monitor all applications
- Update application status
- Send status update emails to applicants
- Filter by pending/reviewing/accepted/rejected

**Maintenance Requests Tab:**
- View all maintenance requests
- Schedule appointments
- Track request status

**Users Tab:**
- View all registered users
- See user roles and join dates
- Edit user information

---

## Email Notifications Setup

### Option 1: EmailJS (Easiest for Frontend)

**Setup Steps:**

1. **Sign Up for EmailJS:**
   - Go to: https://www.emailjs.com/
   - Create a free account
   - Verify your email

2. **Add Email Service:**
   - Go to Email Services
   - Connect Gmail, Outlook, or custom SMTP
   - Save the SERVICE_ID

3. **Create Email Template:**
   - Go to Email Templates
   - Create a new template with variables:
     ```
     Subject: {{subject}}
     To: {{to_email}}
     From: {{from_name}}
     
     {{message}}
     
     Reply to: {{reply_to}}
     ```
   - Save the TEMPLATE_ID

4. **Get Public Key:**
   - Account Settings → Public Key
   - Copy your PUBLIC_KEY

5. **Update Configuration:**
   Edit `frontend/js/email-service.js`:
   ```javascript
   const EMAILJS_SERVICE_ID = 'service_xxxxx';
   const EMAILJS_TEMPLATE_ID = 'template_xxxxx';
   const EMAILJS_PUBLIC_KEY = 'public_key_xxxxx';
   ```

6. **Initialize in index.html:**
   Already included - just configure the keys

### Option 2: Firebase Cloud Functions (Recommended for Production)

For production, use Firebase Cloud Functions:

1. **Install Firebase CLI:**
   ```bash
   npm install -g firebase-tools
   ```

2. **Initialize Functions:**
   ```bash
   firebase init functions
   ```

3. **Create send-email function:**
   ```javascript
   const functions = require("firebase-functions");
   const nodemailer = require("nodemailer");

   const transporter = nodemailer.createTransport({
     service: 'gmail',
     auth: {
       user: 'your-email@gmail.com',
       pass: 'your-app-password'
     }
   });

   exports.sendEmail = functions.https.onCall(async (data, context) => {
     const mailOptions = {
       from: 'noreply@eshuli.rw',
       to: data.email,
       subject: data.subject,
       text: data.message
     };

     await transporter.sendMail(mailOptions);
     return { success: true };
   });
   ```

4. **Deploy:**
   ```bash
   firebase deploy --only functions
   ```

---

## Contact Form Integration

The contact form now:
1. **Collects Data:**
   - Name, Email, Phone
   - Service type
   - Message

2. **Validates Input:**
   - Required fields
   - Email format
   - Message length

3. **Saves to Firebase:**
   - Stores in `contacts` collection
   - Records timestamp
   - Sets status as "new"

4. **Sends Confirmations (Optional):**
   - User confirmation email
   - Admin notification

### Example Submit:
```javascript
import { submitContactForm } from './firebase-auth.js';

const result = await submitContactForm({
    name: 'John Doe',
    email: 'john@example.com',
    phone: '+250790123456',
    service: 'platform',
    message: 'I am interested in learning more...'
});
```

---

## Security Considerations

### Firestore Security Rules

Set up proper security rules:

```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    
    // Anyone can submit forms
    match /contacts/{document=**} {
      allow create: if true;
      allow read, write: if request.auth.token.admin == true;
    }
    
    // Anyone can apply for internships
    match /internship_applications/{document=**} {
      allow create: if true;
      allow read, write: if request.auth.token.admin == true;
    }
    
    // Anyone can request maintenance
    match /maintenance_requests/{document=**} {
      allow create: if true;
      allow read, write: if request.auth.token.admin == true;
    }
    
    // Only admins can manage users
    match /users/{uid} {
      allow read, write: if request.auth.token.admin == true;
    }
  }
}
```

### Email Security

- Never expose API keys in frontend code
- Use Firebase Cloud Functions for production
- Implement rate limiting for form submissions
- Use reCAPTCHA to prevent spam

---

## File Structure

```
frontend/
├── index.html                 # Main website with contact form
├── admin.html                 # Admin dashboard
├── css/
│   ├── styles.css            # Website styles
│   └── admin.css             # Dashboard styles
├── js/
│   ├── firebase-config.js    # Firebase setup
│   ├── firebase-auth.js      # Auth & form handling
│   ├── email-service.js      # Email notifications
│   ├── admin.js              # Dashboard functionality
│   └── script.js             # Website scripts
└── FIREBASE_SETUP.md         # Firebase documentation
```

---

## Troubleshooting

### Forms Not Submitting?
- Check Firebase connection
- Verify Firestore security rules
- Check browser console for errors

### Emails Not Sending?
- Verify EmailJS credentials
- Check email service is connected
- Review email template variables
- Check spam folder

### Admin Dashboard Not Loading?
- Verify user is logged in as admin
- Check Firebase authentication
- Ensure user role is set to 'admin'

### CORS Errors?
- Use Firebase Cloud Functions instead of EmailJS
- Or configure CORS properly in backend

---

## Support

For issues:
- Firebase Console: https://console.firebase.google.com
- EmailJS Support: https://www.emailjs.com/docs
- Eshuli Support: support@eshuli.rw

---

**Last Updated:** July 2, 2024
