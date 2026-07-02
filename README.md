# Eshuli Technology Ltd - Complete Platform

Professional digital education platform, TV maintenance services, internship programs, and admin management system for Rwanda.

## 🎯 Project Overview

Eshuli Technology Ltd is a comprehensive technology company offering:
- 📚 **Digital Learning Platform** - Online education with lessons, assessments, and interactive tools
- 📺 **Professional TV Maintenance** - Expert flat TV repair and maintenance services
- 💼 **Internship Programs** - Career development opportunities for students
- 🛠️ **Admin Dashboard** - Manage all submissions, applications, and requests

## 📁 Project Structure

```
eshul tv websit/
├── frontend/                      # Complete web application
│   ├── index.html                # Main landing page (public)
│   ├── admin-login.html          # Admin login page (protected)
│   ├── admin.html                # Admin dashboard (protected)
│   ├── css/
│   │   ├── styles.css            # Website styling
│   │   └── admin.css             # Dashboard styling
│   ├── js/
│   │   ├── firebase-config.js    # Firebase initialization
│   │   ├── firebase-auth.js      # Auth & form handling
│   │   ├── email-service.js      # Email notifications
│   │   ├── script.js             # Website functionality
│   │   ├── admin.js              # Dashboard functionality
│   │   └── admin-login.js        # Admin login
│   ├── FIREBASE_SETUP.md         # Firebase documentation
│   ├── ADMIN_SETUP.md            # Admin dashboard guide
│   └── assets/                   # Images and media files
│
├── backend/                      # Backend server (optional)
│   ├── functions/                # Cloud functions (email, etc)
│   ├── README.md                 # Backend documentation
│   └── package.json              # Dependencies
│
├── SETUP.md                      # Complete setup guide
└── README.md                     # This file
```

## 🚀 Quick Start

### Open the Website

1. **Public Website:**
   ```
   Open: frontend/index.html in your browser
   ```

2. **Admin Dashboard:**
   ```
   Navigate to: frontend/admin-login.html
   Login with: demo@eshuli.rw / Demo123456!
   ```

### What You Can Do

**On Public Website:**
- ✅ View services and pricing
- ✅ Submit contact forms
- ✅ Apply for internships
- ✅ Request TV maintenance
- ✅ Fully responsive design

**In Admin Dashboard:**
- 📊 View all submissions
- 📧 Manage contact forms
- 💼 Review applications
- 🔧 Track maintenance requests
- 👥 Manage users
- 📬 Send email responses

## 📚 Documentation

For detailed setup instructions, see:
- [Complete Setup Guide](SETUP.md) - Full configuration and deployment
- [Firebase Setup](frontend/FIREBASE_SETUP.md) - Database and authentication
- [Admin Guide](frontend/ADMIN_SETUP.md) - Dashboard and email notifications

## 🔧 Frontend Setup

1. Navigate to the frontend folder:
   ```bash
   cd frontend
   ```

2. Open `index.html` in your web browser:
   ```
   Double-click index.html or use a local server
   ```

3. Or use Python HTTP Server:
   ```bash
   python -m http.server 8000
   ```
   Then visit: `http://localhost:8000`

### Backend Setup

See [backend/README.md](backend/README.md) for detailed backend setup instructions.

## Features

### Frontend
✅ Responsive Design (Mobile, Tablet, Desktop)
✅ Professional UI with Green Branding
✅ Navigation with Hamburger Menu
✅ Hero Section with Call-to-Action
✅ About Section with Statistics
✅ Features Showcase
✅ Services & Pricing Cards
✅ Contact Form with Firebase Integration
✅ Smooth Animations
✅ Fast Loading
✅ Form Validation

### Admin Dashboard
✅ Secure Admin Login (Firebase Authentication)
✅ View All Submissions in Real-Time
✅ Contact Form Management
✅ Internship Application Review
✅ Maintenance Request Tracking
✅ User Management
✅ Modal Detail Views
✅ Email Response System
✅ Status Tracking
✅ Fully Responsive

### Backend
✅ Firebase Firestore Database
✅ Firebase Authentication
✅ Real-Time Data Sync
✅ Cloud Storage (optional)
✅ Email Notifications
✅ Security Rules
✅ User Roles & Permissions

## Technology Stack

### Frontend
- HTML5
- CSS3 (Responsive, Grid, Flexbox, Animations)
- Vanilla JavaScript (ES6+)
- Font Awesome Icons 6.4.0
- Firebase SDK (v10.7.0)

### Backend & Database
- Firebase Firestore (NoSQL Database)
- Firebase Authentication
- Firebase Hosting (optional)
- Firebase Cloud Functions (optional)
- Firebase Cloud Storage (optional)

### Email Service
- EmailJS (Client-side - for demo)
- Firebase Cloud Functions (Production-ready)
- Custom SMTP (optional)

## Color Scheme

- **Primary Color:** Bright Green (#00FF00)
- **Secondary Color:** Dark Gray (#6c757d)
- **Dark Color:** Very Dark (#1a1a1a)
- **Background:** Light Gray (#f8f9fa)

## Responsive Breakpoints

- **Large Screens:** 1200px+ (Desktop)
- **Medium Screens:** 768px - 1199px (Tablets)
- **Small Screens:** 480px - 767px (Mobile)
- **Extra Small:** < 480px (Small Phones)

## Contact Information

- **Location:** Kigali, Rwanda
- **Phone:** +250 790 123 456 | +250 730 987 654
- **Email:** info@eshuli.rw | support@eshuli.rw
- **Hours:** Mon-Fri: 8:00 AM - 6:00 PM, Sat: 9:00 AM - 3:00 PM

## File Sizes

- HTML: Optimized and Minified
- CSS: 25KB (Comprehensive styling)
- JavaScript: 10KB (Interactive features)
- Total: Lightweight and Fast-Loading

## Browser Compatibility

- Chrome (Latest)
- Firefox (Latest)
- Safari (Latest)
- Edge (Latest)
- Mobile Browsers

## Performance

- Fast loading times
- Mobile-optimized
- SEO-friendly
- Accessible design (WCAG)

## Future Enhancements

- [ ] Student learning dashboard with progress tracking
- [ ] Payment integration (Stripe/M-Pesa)
- [ ] Video tutorials and media library
- [ ] Certificate generation and tracking
- [ ] Mobile app (React Native)
- [ ] SMS notifications
- [ ] Multi-language support (Kinyarwanda, French, English)
- [ ] Chat and support system
- [ ] Advanced analytics dashboard
- [ ] Social media integration

## Documentation

### Quick Links
- [Complete Setup Guide](SETUP.md) - Full configuration guide
- [Firebase Setup](frontend/FIREBASE_SETUP.md) - Database & auth configuration
- [Admin Dashboard Guide](frontend/ADMIN_SETUP.md) - Admin panel and email setup

### Key Files
- `frontend/index.html` - Main landing page
- `frontend/admin.html` - Admin dashboard
- `frontend/admin-login.html` - Admin login
- `frontend/css/admin.css` - Dashboard styles
- `frontend/js/firebase-config.js` - Firebase initialization
- `frontend/js/admin.js` - Dashboard functionality

## Troubleshooting

### Contact Form Not Submitting?
- Check browser console (F12)
- Verify Firebase credentials
- Check Firestore security rules
- See [SETUP.md](SETUP.md) troubleshooting section

### Admin Dashboard Not Loading?
- Verify you're logged in
- Check user has admin role
- Clear browser cache
- See admin login page for demo credentials

### Email Notifications Not Working?
- Configure EmailJS or Cloud Functions
- See [ADMIN_SETUP.md](frontend/ADMIN_SETUP.md) for setup
- Check email service credentials

## License

Proprietary - Eshuli Technology Ltd 2024
All rights reserved.
- Email: support@eshuli.rw
- Phone: +250 790 123 456

---

**Eshuli Technology Ltd - Transforming Education in Rwanda through Digital Innovation** 🟢📚💻
