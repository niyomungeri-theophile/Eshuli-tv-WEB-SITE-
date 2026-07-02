// ================================
// FIREBASE AUTHENTICATION FUNCTIONS
// ================================
import { auth, db } from './firebase-config.js';
import { 
    createUserWithEmailAndPassword,
    signInWithEmailAndPassword,
    signOut,
    onAuthStateChanged,
    updateProfile
} from "https://www.gstatic.com/firebasejs/10.7.0/firebase-auth.js";
import { 
    doc, 
    setDoc, 
    getDoc, 
    collection, 
    addDoc, 
    getDocs, 
    query, 
    where 
} from "https://www.gstatic.com/firebasejs/10.7.0/firebase-firestore.js";

// ================================
// USER REGISTRATION
// ================================
export async function registerUser(email, password, displayName, userRole = 'student') {
    try {
        // Create user account
        const userCredential = await createUserWithEmailAndPassword(auth, email, password);
        const user = userCredential.user;

        // Update profile
        await updateProfile(user, {
            displayName: displayName
        });

        // Save user data to Firestore
        await setDoc(doc(db, 'users', user.uid), {
            uid: user.uid,
            email: email,
            displayName: displayName,
            role: userRole,
            createdAt: new Date(),
            updatedAt: new Date()
        });

        console.log('User registered successfully:', user.uid);
        return { success: true, user: user };
    } catch (error) {
        console.error('Registration error:', error.message);
        return { success: false, error: error.message };
    }
}

// ================================
// USER LOGIN
// ================================
export async function loginUser(email, password) {
    try {
        const userCredential = await signInWithEmailAndPassword(auth, email, password);
        const user = userCredential.user;
        console.log('User logged in successfully:', user.uid);
        return { success: true, user: user };
    } catch (error) {
        console.error('Login error:', error.message);
        return { success: false, error: error.message };
    }
}

// ================================
// USER LOGOUT
// ================================
export async function logoutUser() {
    try {
        await signOut(auth);
        console.log('User logged out successfully');
        return { success: true };
    } catch (error) {
        console.error('Logout error:', error.message);
        return { success: false, error: error.message };
    }
}

// ================================
// GET CURRENT USER
// ================================
export function getCurrentUser() {
    return new Promise((resolve, reject) => {
        onAuthStateChanged(auth, (user) => {
            if (user) {
                resolve(user);
            } else {
                resolve(null);
            }
        }, (error) => {
            reject(error);
        });
    });
}

// ================================
// CONTACT FORM SUBMISSION
// ================================
export async function submitContactForm(formData) {
    try {
        const docRef = await addDoc(collection(db, 'contacts'), {
            name: formData.name,
            email: formData.email,
            phone: formData.phone,
            service: formData.service,
            message: formData.message,
            submittedAt: new Date(),
            status: 'new'
        });
        console.log('Contact form submitted successfully:', docRef.id);
        
        // Send confirmation email to user
        sendEmailConfirmation(formData.email, formData.name);
        
        return { success: true, id: docRef.id };
    } catch (error) {
        console.error('Contact form error:', error.message);
        return { success: false, error: error.message };
    }
}

// Send confirmation emails
async function sendEmailConfirmation(email, name) {
    try {
        const emailResponse = await fetch('/.netlify/functions/send-email', {
            method: 'POST',
            body: JSON.stringify({
                to: email,
                name: name,
                type: 'contact-confirmation'
            })
        }).catch(() => {
            // Silently fail if email service not available
            console.log('Email service not configured');
        });
    } catch (error) {
        console.log('Email notification skipped');
    }
}

// ================================
// INTERNSHIP APPLICATION
// ================================
export async function submitInternshipApplication(applicationData) {
    try {
        const docRef = await addDoc(collection(db, 'internship_applications'), {
            fullName: applicationData.fullName,
            email: applicationData.email,
            phone: applicationData.phone,
            educationLevel: applicationData.educationLevel,
            field: applicationData.field,
            internshipType: applicationData.internshipType,
            cv: applicationData.cv,
            coverLetter: applicationData.coverLetter,
            appliedAt: new Date(),
            status: 'pending'
        });
        console.log('Internship application submitted:', docRef.id);
        return { success: true, id: docRef.id };
    } catch (error) {
        console.error('Internship application error:', error.message);
        return { success: false, error: error.message };
    }
}

// ================================
// MAINTENANCE REQUEST
// ================================
export async function submitMaintenanceRequest(requestData) {
    try {
        const docRef = await addDoc(collection(db, 'maintenance_requests'), {
            customerName: requestData.customerName,
            email: requestData.email,
            phone: requestData.phone,
            tvBrand: requestData.tvBrand,
            tvModel: requestData.tvModel,
            issue: requestData.issue,
            preferredDate: requestData.preferredDate,
            requestedAt: new Date(),
            status: 'pending'
        });
        console.log('Maintenance request submitted:', docRef.id);
        return { success: true, id: docRef.id };
    } catch (error) {
        console.error('Maintenance request error:', error.message);
        return { success: false, error: error.message };
    }
}

// ================================
// GET USER DATA
// ================================
export async function getUserData(uid) {
    try {
        const docRef = doc(db, 'users', uid);
        const docSnap = await getDoc(docRef);
        
        if (docSnap.exists()) {
            return { success: true, data: docSnap.data() };
        } else {
            return { success: false, error: 'User not found' };
        }
    } catch (error) {
        console.error('Get user data error:', error.message);
        return { success: false, error: error.message };
    }
}

// ================================
// GET ALL CONTACTS (Admin)
// ================================
export async function getAllContacts() {
    try {
        const querySnapshot = await getDocs(collection(db, 'contacts'));
        const contacts = [];
        querySnapshot.forEach((doc) => {
            contacts.push({ id: doc.id, ...doc.data() });
        });
        return { success: true, data: contacts };
    } catch (error) {
        console.error('Get contacts error:', error.message);
        return { success: false, error: error.message };
    }
}

// ================================
// GET PENDING APPLICATIONS (Admin)
// ================================
export async function getPendingApplications() {
    try {
        const q = query(collection(db, 'internship_applications'), where('status', '==', 'pending'));
        const querySnapshot = await getDocs(q);
        const applications = [];
        querySnapshot.forEach((doc) => {
            applications.push({ id: doc.id, ...doc.data() });
        });
        return { success: true, data: applications };
    } catch (error) {
        console.error('Get applications error:', error.message);
        return { success: false, error: error.message };
    }
}

console.log('%c Firebase Auth Module Loaded ', 'background: #00FF00; color: #1a1a1a; font-size: 12px; padding: 5px;');
