# Eshuli Technology Website - Complete Setup Guide

## 🎯 Project Overview

This is a professional website for **Eshuli Technology Ltd** - Rwanda's digital education and TV maintenance platform. The site includes:

- **Public Website:** Landing page with services, contact forms, internship applications
- **Admin Dashboard:** Manage all submissions and applications
- **Firebase Integration:** Cloud database and authentication
- **Email Notifications:** Automated confirmations and alerts

---

## 📁 Project Structure

```
eshul tv websit/
├── frontend/                          # Public website & admin dashboard
│   ├── index.html                    # Main landing page
│   ├── admin-login.html              # Admin login page
│   ├── admin.html                    # Admin dashboard
│   ├── css/
│   │   ├── styles.css                # Website styles
│   │   └── admin.css                 # Dashboard styles
│   ├── js/
│   │   ├── firebase-config.js        # Firebase initialization
│   │   ├── firebase-auth.js          # Authentication & forms
│   │   ├── email-service.js          # Email notifications
│   │   ├── script.js                 # Website functionality
│   │   ├── admin.js                  # Dashboard functionality
│   │   └── admin-login.js            # Login functionality
│   ├── FIREBASE_SETUP.md             # Firebase documentation
│   ├── ADMIN_SETUP.md                # Admin setup guide
│   └── SETUP.md                      # This file
│
└── backend/                           # Backend setup (for Cloud Functions)
    ├── functions/
    │   ├── index.js                  # Cloud Functions
    │   └── package.json
    └── README.md
```

---

## 🚀 Quick Start (5 Minutes)

### 1. **Open the Website**
```
Double-click: frontend/index.html
Or open in browser: file:///c:/Users/Theophile/Desktop/eshul%20tv%20websit/frontend/index.html
```

### 2. **Test Contact Form**
- Scroll to "Contact Us" section
- Fill in form and submit
- Should show success notification
- Data saves to Firebase

### 3. **Access Admin Dashboard**
```
Navigate to: frontend/admin-login.html
OR: file:///c:/Users/Theophile/Desktop/eshul%20tv%20websit/frontend/admin-login.html

Demo Credentials:
- Email: demo@eshuli.rw
- Password: Demo123456!

Note: Demo account must exist in Firebase first
```

### 4. **View Dashboard**
- See all form submissions
- View internship applications
- Manage maintenance requests
- Update user information

---

## 🔥 Firebase Setup (Already Configured)

### Current Configuration
```javascript
Project: eshuli-tv-web
API Key: AIzaSyDBWEWXf21OhK_5vkAqORNauA01cHc6llo
Database: https://eshuli-tv-web-default-rtdb.firebaseio.com
```

### Firestore Collections
- **contacts** - Form submissions
- **internship_applications** - Job applications
- **maintenance_requests** - Service requests
- **users** - Registered users

### To Use Your Own Firebase Project:

1. **Create Firebase Project:**
   - Go to: https://console.firebase.google.com
   - Click "Create Project"
   - Name it "eshuli-tv" or similar
   - Enable Google Analytics

2. **Get Credentials:**
   - Project Settings → General tab
   - Copy "Web" config
   - Replace values in `frontend/js/firebase-config.js`

3. **Enable Services:**
   - Authentication → Enable "Email/Password"
   - Firestore → Create database
   - Storage → Enable if using file uploads

4. **Create Collections:**
   In Firestore console, create:
   - contacts
   - internship_applications
   - maintenance_requests
   - users

---

## 📧 Email Notifications Setup

### Option 1: EmailJS (Quick Setup)

1. **Sign Up:**
   - Visit: https://www.emailjs.com/
   - Create free account
   - Verify email

2. **Connect Email Service:**
   - Go to "Email Services"
   - Add Gmail (recommended) or custom SMTP
   - Complete verification
   - Note the SERVICE_ID

3. **Create Template:**
   - Go to "Email Templates"
   - Create new template named "contact_email"
   - Use these variables:
     ```
     {{to_email}} - recipient
     {{subject}} - subject line
     {{message}} - email body
     {{from_name}} - sender name
     {{reply_to}} - reply address
     ```
   - Note the TEMPLATE_ID

4. **Get Public Key:**
   - Account Settings → Copy PUBLIC_KEY

5. **Update Configuration:**
   Edit `frontend/js/email-service.js`:
   ```javascript
   const EMAILJS_SERVICE_ID = 'service_xxxxx';     // Your service ID
   const EMAILJS_TEMPLATE_ID = 'template_xxxxx';   // Your template ID
   const EMAILJS_PUBLIC_KEY = 'public_xxxxx';      // Your public key
   ```

6. **Test:**
   - Fill out contact form
   - Check your email for confirmation

### Option 2: Firebase Cloud Functions (Production)

For production email sending, use Firebase Cloud Functions:

```bash
# Install Firebase CLI
npm install -g firebase-tools

# Login to Firebase
firebase login

# Initialize functions
firebase init functions

# Create send-email function (in functions/index.js)
```

Example function:
```javascript
const functions = require("firebase-functions");
const nodemailer = require("nodemailer");

const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.GMAIL_USER,
    pass: process.env.GMAIL_PASSWORD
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

---

## 👤 User Accounts

### Admin Account Creation

1. **Firebase Console:**
   - Go to: https://console.firebase.google.com
   - Select project: "eshuli-tv-web"
   - Authentication → Users
   - Click "Add User"

2. **Create Admin:**
   - Email: admin@eshuli.rw
   - Password: (secure password)
   - Click "Create"

3. **Set Admin Role:**
   - Firestore → Collection "users"
   - Create document with ID = admin user ID
   - Add fields:
     ```
     displayName: "Admin Name"
     email: "admin@eshuli.rw"
     role: "admin"
     createdAt: (timestamp)
     ```

4. **Test Login:**
   - Go to `admin-login.html`
   - Use admin credentials
   - Should redirect to `admin.html`

### Demo Account (for testing)

```
Email: demo@eshuli.rw
Password: Demo123456!
```

To create:
- Same steps as Admin Account above
- Set role to "student" or "teacher"

---

## 🛡️ Security Rules

### Firestore Security Rules

```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    
    // Anyone can submit forms
    match /contacts/{document=**} {
      allow create: if true;
      allow read, write: if request.auth.token.admin == true;
    }
    
    match /internship_applications/{document=**} {
      allow create: if true;
      allow read, write: if request.auth.token.admin == true;
    }
    
    match /maintenance_requests/{document=**} {
      allow create: if true;
      allow read, write: if request.auth.token.admin == true;
    }
    
    match /users/{uid} {
      allow read, write: if request.auth.uid == uid;
      allow read: if request.auth.token.admin == true;
      allow write: if request.auth.token.admin == true;
    }
  }
}
```

### Deployment:
1. Firestore Console → Rules tab
2. Replace default rules with above
3. Click "Publish"

---

## 🎨 Customization

### Change Colors

Edit `frontend/css/styles.css` and `frontend/css/admin.css`:

```css
:root {
    --primary-color: #00FF00;        /* Bright Green */
    --secondary-color: #6c757d;      /* Gray */
    --success-color: #28a745;        /* Green */
    --danger-color: #ff6b6b;         /* Red */
    --dark-color: #1a1a1a;           /* Dark */
    --light-color: #f8f9fa;          /* Light */
}
```

### Update Company Info

Search for "Eshuli" in:
- `frontend/index.html` - Replace with your company name
- `frontend/js/firebase-auth.js` - Update email addresses
- `frontend/js/email-service.js` - Update contact info
- `frontend/ADMIN_SETUP.md` - Update documentation

### Add/Remove Sections

In `frontend/index.html`:
- Add new sections with class `section`
- Update navigation menu
- Add CSS styling in `styles.css`
- Add JavaScript handlers in `script.js`

---

## 📱 Responsive Testing

### Desktop (1200px+)
- Full navigation
- Multi-column layouts
- Sidebar on admin dashboard

### Tablet (768-1199px)
- Hamburger menu
- 2-column grids
- Stacked sidebar

### Mobile (<767px)
- Full-width layouts
- Single column
- Touch-friendly buttons

**Test using:**
- Chrome DevTools (F12 → Toggle Device Toolbar)
- Different browsers
- Real devices

---

## 🧪 Testing Checklist

### Website
- [ ] Logo displays correctly
- [ ] Navigation menu works
- [ ] Hamburger menu on mobile
- [ ] All sections load
- [ ] Contact form submits
- [ ] Form shows success message
- [ ] Responsive on mobile/tablet

### Admin Dashboard
- [ ] Login page loads
- [ ] Demo credentials work
- [ ] Redirect to dashboard
- [ ] Statistics display
- [ ] Contact table loads
- [ ] Can view details
- [ ] Modal opens/closes
- [ ] Status updates work
- [ ] Responsive layout

### Firebase
- [ ] Contacts saved to Firestore
- [ ] Users can register
- [ ] Login/logout works
- [ ] Data syncs in real-time

### Email (if configured)
- [ ] Confirmation emails arrive
- [ ] Admin notifications send
- [ ] Email content correct

---

## 🐛 Troubleshooting

### Firebase Connection Issues
```
Error: "Cannot read properties of undefined (reading 'auth')"
Solution: 
- Clear browser cache
- Check firebase-config.js is loaded
- Verify API key in console
```

### Contact Form Not Submitting
```
Solution:
- Check browser console (F12)
- Verify Firestore rules allow "create"
- Check network tab for API errors
```

### Admin Dashboard Not Loading
```
Solution:
- Verify you're logged in
- Check user has admin role in Firestore
- Check email matches auth
```

### Emails Not Sending
```
If using EmailJS:
- Verify credentials in email-service.js
- Check EmailJS dashboard for errors
- Verify email service is connected
- Check spam folder

If using Cloud Functions:
- Deploy functions: firebase deploy --only functions
- Check logs in Firebase Console
```

### CSS Not Loading
```
Solution:
- Check file paths are correct
- Clear browser cache (Ctrl+Shift+R)
- Check file exists in frontend/css/
```

---

## 📦 Deployment

### Firebase Hosting (Recommended)

```bash
# Install Firebase CLI
npm install -g firebase-tools

# Login
firebase login

# Initialize
firebase init hosting

# Deploy
firebase deploy
```

### GitHub Pages
1. Push to GitHub repository
2. Enable GitHub Pages in repo settings
3. Deploy static files from frontend/ folder

### Traditional Hosting
1. Upload `frontend/` folder to web host
2. Update Firebase credentials if needed
3. Configure HTTPS (required for production)

---

## 📞 Support & Resources

### Documentation
- Firebase Docs: https://firebase.google.com/docs
- EmailJS Docs: https://www.emailjs.com/docs
- Eshuli Admin Guide: `frontend/ADMIN_SETUP.md`
- Firebase Setup: `frontend/FIREBASE_SETUP.md`

### Configuration
- Firebase Project: https://console.firebase.google.com
- EmailJS Dashboard: https://dashboard.emailjs.com
- GitHub Repository: (Add your repo URL)

### Contact
- Email: support@eshuli.rw
- Phone: +250 790 123 456
- Website: www.eshuli.rw

---

## 📋 File Summary

| File | Purpose |
|------|---------|
| index.html | Main landing page |
| admin.html | Admin dashboard |
| admin-login.html | Admin login |
| styles.css | Website styling |
| admin.css | Dashboard styling |
| firebase-config.js | Firebase setup |
| firebase-auth.js | Auth & forms |
| email-service.js | Email notifications |
| script.js | Website functions |
| admin.js | Dashboard functions |
| admin-login.js | Login functions |

---

## ✅ Final Checklist

Before going live:
- [ ] Firebase project created
- [ ] Firestore collections created
- [ ] Security rules deployed
- [ ] Admin account created
- [ ] Email service configured (if using)
- [ ] All links tested
- [ ] Mobile responsive tested
- [ ] Contact form tested
- [ ] Admin dashboard tested
- [ ] Domain configured
- [ ] HTTPS enabled
- [ ] Backup plan in place

---

**Last Updated:** July 2024
**Version:** 1.0
**Status:** Production Ready

For questions or issues, check the troubleshooting section or review the individual setup guides.
