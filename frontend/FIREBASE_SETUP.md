# Firebase Integration Guide

## Firebase Project Setup

This project is integrated with Firebase for:
- User Authentication
- Firestore Database
- Cloud Storage
- Realtime Database
- Analytics

## Firebase Configuration

**Project ID:** eshuli-tv-web  
**Region:** Global  
**Firebase Console:** https://console.firebase.google.com/project/eshuli-tv-web

## Firestore Collections

### 1. Users Collection
```
users/
  {uid}/
    - uid: string
    - email: string
    - displayName: string
    - role: string (student, teacher, admin, customer)
    - createdAt: timestamp
    - updatedAt: timestamp
```

### 2. Contacts Collection
```
contacts/
  {docId}/
    - name: string
    - email: string
    - phone: string
    - service: string
    - message: string
    - submittedAt: timestamp
    - status: string (new, read, responded)
```

### 3. Internship Applications Collection
```
internship_applications/
  {docId}/
    - fullName: string
    - email: string
    - phone: string
    - educationLevel: string
    - field: string
    - internshipType: string
    - cv: file path
    - coverLetter: text
    - appliedAt: timestamp
    - status: string (pending, reviewing, accepted, rejected)
```

### 4. Maintenance Requests Collection
```
maintenance_requests/
  {docId}/
    - customerName: string
    - email: string
    - phone: string
    - tvBrand: string
    - tvModel: string
    - issue: string
    - preferredDate: timestamp
    - requestedAt: timestamp
    - status: string (pending, scheduled, completed)
```

## Available Functions

### Authentication
- `registerUser(email, password, displayName, userRole)` - Register new user
- `loginUser(email, password)` - Login user
- `logoutUser()` - Logout current user
- `getCurrentUser()` - Get current authenticated user

### Form Submissions
- `submitContactForm(formData)` - Submit contact form
- `submitInternshipApplication(applicationData)` - Apply for internship
- `submitMaintenanceRequest(requestData)` - Request TV maintenance

### Data Retrieval
- `getUserData(uid)` - Get specific user data
- `getAllContacts()` - Get all contact submissions (admin)
- `getPendingApplications()` - Get pending internship applications (admin)

## Usage Examples

### Register User
```javascript
import { registerUser } from './firebase-auth.js';

const result = await registerUser(
    'user@example.com',
    'password123',
    'John Doe',
    'student'
);

if (result.success) {
    console.log('Registration successful:', result.user);
} else {
    console.error('Registration failed:', result.error);
}
```

### Submit Contact Form
```javascript
import { submitContactForm } from './firebase-auth.js';

const result = await submitContactForm({
    name: 'Jane Smith',
    email: 'jane@example.com',
    phone: '+250790123456',
    service: 'platform',
    message: 'I am interested in the digital learning platform.'
});

if (result.success) {
    console.log('Form submitted successfully');
}
```

### Submit Internship Application
```javascript
import { submitInternshipApplication } from './firebase-auth.js';

const result = await submitInternshipApplication({
    fullName: 'Alice Johnson',
    email: 'alice@example.com',
    phone: '+250730987654',
    educationLevel: 'Bachelor',
    field: 'Information Technology',
    internshipType: 'Digital Learning',
    cv: 'path/to/cv.pdf',
    coverLetter: 'I am passionate about education technology...'
});
```

### Submit Maintenance Request
```javascript
import { submitMaintenanceRequest } from './firebase-auth.js';

const result = await submitMaintenanceRequest({
    customerName: 'Bob Wilson',
    email: 'bob@example.com',
    phone: '+250790654321',
    tvBrand: 'Samsung',
    tvModel: 'UE55AU7100',
    issue: 'Screen flickering',
    preferredDate: new Date('2024-07-15')
});
```

## Security Rules (Firestore)

### Current Settings
```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Allow anyone to read/write to their own user document
    match /users/{uid} {
      allow read, write: if request.auth.uid == uid;
    }
    
    // Allow anyone to submit contact forms
    match /contacts/{document=**} {
      allow create: if request.auth != null;
      allow read: if request.auth.token.admin == true;
    }
    
    // Allow authenticated users to apply for internships
    match /internship_applications/{document=**} {
      allow create: if request.auth != null;
      allow read: if request.auth.token.admin == true;
    }
    
    // Allow anyone to request maintenance
    match /maintenance_requests/{document=**} {
      allow create: if true;
      allow read: if request.auth.token.admin == true;
    }
  }
}
```

## Environment Variables

No .env file needed - Firebase config is embedded in the code.

For sensitive operations, use Firebase Cloud Functions instead of client-side code.

## API Reference

See individual function documentation in `firebase-auth.js`

## Troubleshooting

### Firebase not initializing?
- Check browser console for errors
- Verify Firebase SDK is loaded
- Confirm internet connection

### Authentication failing?
- Check email/password format
- Verify user exists in Firebase
- Check Firestore security rules

### Database operations failing?
- Verify Firestore rules allow operation
- Check data structure matches collection schema
- Ensure user is authenticated if required

## Support

For Firebase issues:
- Firebase Console: https://console.firebase.google.com
- Firebase Documentation: https://firebase.google.com/docs
- Support Email: support@eshuli.rw

---

**Last Updated:** July 2, 2024
