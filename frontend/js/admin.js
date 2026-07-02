// ================================
// ADMIN DASHBOARD FUNCTIONALITY
// ================================
import { auth, db } from './firebase-config.js';
import { 
    signOut, 
    onAuthStateChanged 
} from "https://www.gstatic.com/firebasejs/10.7.0/firebase-auth.js";
import { 
    collection, 
    getDocs, 
    doc, 
    updateDoc, 
    query, 
    where, 
    orderBy 
} from "https://www.gstatic.com/firebasejs/10.7.0/firebase-firestore.js";
import { sendEmailNotification } from './email-service.js';

let currentUser = null;
let allData = {
    contacts: [],
    internships: [],
    maintenance: [],
    users: []
};

// ================================
// AUTHENTICATION CHECK
// ================================
onAuthStateChanged(auth, async (user) => {
    if (!user) {
        window.location.href = 'index.html';
        return;
    }
    
    currentUser = user;
    document.getElementById('adminUserName').textContent = user.displayName || user.email;
    
    // Load all data
    await loadAllData();
});

// ================================
// LOGOUT
// ================================
document.getElementById('logoutBtn').addEventListener('click', async () => {
    await signOut(auth);
    window.location.href = 'index.html';
});

// ================================
// LOAD ALL DATA
// ================================
async function loadAllData() {
    await Promise.all([
        loadContacts(),
        loadInternships(),
        loadMaintenance(),
        loadUsers()
    ]);
    updateDashboard();
}

// ================================
// LOAD CONTACTS
// ================================
async function loadContacts() {
    try {
        const q = query(collection(db, 'contacts'), orderBy('submittedAt', 'desc'));
        const querySnapshot = await getDocs(q);
        allData.contacts = [];
        
        querySnapshot.forEach((doc) => {
            allData.contacts.push({ id: doc.id, ...doc.data() });
        });
        
        displayContacts();
        document.getElementById('contactsCount').textContent = allData.contacts.length;
    } catch (error) {
        console.error('Error loading contacts:', error);
        showNotification('Error loading contacts', 'error');
    }
}

// ================================
// DISPLAY CONTACTS
// ================================
function displayContacts() {
    const tbody = document.getElementById('contactsTable');
    
    if (allData.contacts.length === 0) {
        tbody.innerHTML = '<tr><td colspan="7" class="loading">No contact forms yet</td></tr>';
        return;
    }
    
    tbody.innerHTML = allData.contacts.map(contact => {
        const date = contact.submittedAt?.toDate?.() || new Date();
        return `
            <tr>
                <td>${contact.name}</td>
                <td>${contact.email}</td>
                <td>${contact.phone || 'N/A'}</td>
                <td>${contact.service || 'N/A'}</td>
                <td>${date.toLocaleDateString()}</td>
                <td><span class="status-badge status-${contact.status || 'new'}">${contact.status || 'new'}</span></td>
                <td>
                    <button class="btn btn-primary" onclick="viewContactDetail('${contact.id}')">
                        <i class="fas fa-eye"></i> View
                    </button>
                </td>
            </tr>
        `;
    }).join('');
}

// ================================
// LOAD INTERNSHIPS
// ================================
async function loadInternships() {
    try {
        const q = query(collection(db, 'internship_applications'), orderBy('appliedAt', 'desc'));
        const querySnapshot = await getDocs(q);
        allData.internships = [];
        
        querySnapshot.forEach((doc) => {
            allData.internships.push({ id: doc.id, ...doc.data() });
        });
        
        displayInternships();
        document.getElementById('internshipsCount').textContent = allData.internships.filter(app => app.status === 'pending').length;
    } catch (error) {
        console.error('Error loading internships:', error);
    }
}

// ================================
// DISPLAY INTERNSHIPS
// ================================
function displayInternships() {
    const tbody = document.getElementById('internshipsTable');
    
    if (allData.internships.length === 0) {
        tbody.innerHTML = '<tr><td colspan="7" class="loading">No applications yet</td></tr>';
        return;
    }
    
    tbody.innerHTML = allData.internships.map(app => {
        const date = app.appliedAt?.toDate?.() || new Date();
        return `
            <tr>
                <td>${app.fullName}</td>
                <td>${app.email}</td>
                <td>${app.field || 'N/A'}</td>
                <td>${app.internshipType || 'N/A'}</td>
                <td>${date.toLocaleDateString()}</td>
                <td><span class="status-badge status-${app.status || 'pending'}">${app.status || 'pending'}</span></td>
                <td>
                    <button class="btn btn-primary" onclick="viewInternshipDetail('${app.id}')">
                        <i class="fas fa-eye"></i> View
                    </button>
                </td>
            </tr>
        `;
    }).join('');
}

// ================================
// LOAD MAINTENANCE
// ================================
async function loadMaintenance() {
    try {
        const q = query(collection(db, 'maintenance_requests'), orderBy('requestedAt', 'desc'));
        const querySnapshot = await getDocs(q);
        allData.maintenance = [];
        
        querySnapshot.forEach((doc) => {
            allData.maintenance.push({ id: doc.id, ...doc.data() });
        });
        
        displayMaintenance();
        document.getElementById('maintenanceCount').textContent = allData.maintenance.filter(req => req.status === 'pending').length;
    } catch (error) {
        console.error('Error loading maintenance:', error);
    }
}

// ================================
// DISPLAY MAINTENANCE
// ================================
function displayMaintenance() {
    const tbody = document.getElementById('maintenanceTable');
    
    if (allData.maintenance.length === 0) {
        tbody.innerHTML = '<tr><td colspan="7" class="loading">No maintenance requests yet</td></tr>';
        return;
    }
    
    tbody.innerHTML = allData.maintenance.map(req => {
        const date = req.requestedAt?.toDate?.() || new Date();
        return `
            <tr>
                <td>${req.customerName}</td>
                <td>${req.email}</td>
                <td>${req.tvBrand || 'N/A'}</td>
                <td>${req.issue || 'N/A'}</td>
                <td>${date.toLocaleDateString()}</td>
                <td><span class="status-badge status-${req.status || 'pending'}">${req.status || 'pending'}</span></td>
                <td>
                    <button class="btn btn-primary" onclick="viewMaintenanceDetail('${req.id}')">
                        <i class="fas fa-eye"></i> View
                    </button>
                </td>
            </tr>
        `;
    }).join('');
}

// ================================
// LOAD USERS
// ================================
async function loadUsers() {
    try {
        const q = query(collection(db, 'users'), orderBy('createdAt', 'desc'));
        const querySnapshot = await getDocs(q);
        allData.users = [];
        
        querySnapshot.forEach((doc) => {
            allData.users.push({ id: doc.id, ...doc.data() });
        });
        
        displayUsers();
    } catch (error) {
        console.error('Error loading users:', error);
    }
}

// ================================
// DISPLAY USERS
// ================================
function displayUsers() {
    const tbody = document.getElementById('usersTable');
    
    if (allData.users.length === 0) {
        tbody.innerHTML = '<tr><td colspan="6" class="loading">No users yet</td></tr>';
        return;
    }
    
    tbody.innerHTML = allData.users.map(user => {
        const date = user.createdAt?.toDate?.() || new Date();
        return `
            <tr>
                <td>${user.displayName || 'N/A'}</td>
                <td>${user.email}</td>
                <td><span class="status-badge status-${user.role}">${user.role}</span></td>
                <td>${date.toLocaleDateString()}</td>
                <td><span class="status-badge status-reviewed">Active</span></td>
                <td>
                    <button class="btn btn-warning" onclick="editUser('${user.id}')">
                        <i class="fas fa-edit"></i> Edit
                    </button>
                </td>
            </tr>
        `;
    }).join('');
}

// ================================
// UPDATE DASHBOARD
// ================================
function updateDashboard() {
    document.getElementById('totalContacts').textContent = allData.contacts.length;
    document.getElementById('totalInternships').textContent = allData.internships.length;
    document.getElementById('totalMaintenance').textContent = allData.maintenance.length;
    document.getElementById('totalUsers').textContent = allData.users.length;
    
    // Display recent items
    displayRecentItems();
}

// ================================
// DISPLAY RECENT ITEMS
// ================================
function displayRecentItems() {
    const container = document.getElementById('recentItems');
    const recent = [];
    
    allData.contacts.slice(0, 3).forEach(contact => {
        recent.push({
            type: 'Contact',
            title: contact.name,
            subtitle: contact.email,
            date: contact.submittedAt?.toDate?.() || new Date()
        });
    });
    
    allData.internships.slice(0, 2).forEach(app => {
        recent.push({
            type: 'Application',
            title: app.fullName,
            subtitle: app.email,
            date: app.appliedAt?.toDate?.() || new Date()
        });
    });
    
    recent.sort((a, b) => b.date - a.date);
    
    if (recent.length === 0) {
        container.innerHTML = '<p class="loading">No recent submissions</p>';
        return;
    }
    
    container.innerHTML = recent.slice(0, 5).map(item => `
        <div class="recent-item">
            <div class="recent-item-info">
                <h4>${item.type}: ${item.title}</h4>
                <p>${item.subtitle}</p>
            </div>
            <div class="recent-item-time">${item.date.toLocaleDateString()}</div>
        </div>
    `).join('');
}

// ================================
// DETAIL VIEWERS
// ================================
window.viewContactDetail = async function(id) {
    const contact = allData.contacts.find(c => c.id === id);
    if (!contact) return;
    
    const date = contact.submittedAt?.toDate?.() || new Date();
    
    document.getElementById('modalTitle').textContent = 'Contact Details';
    document.getElementById('modalBody').innerHTML = `
        <p><strong>Name:</strong> ${contact.name}</p>
        <p><strong>Email:</strong> ${contact.email}</p>
        <p><strong>Phone:</strong> ${contact.phone || 'N/A'}</p>
        <p><strong>Service:</strong> ${contact.service || 'N/A'}</p>
        <p><strong>Message:</strong><br>${contact.message}</p>
        <p><strong>Submitted:</strong> ${date.toLocaleString()}</p>
        <p><strong>Status:</strong> <span class="status-badge status-${contact.status || 'new'}">${contact.status || 'new'}</span></p>
    `;
    
    showModal();
    setupContactResponse(id);
};

window.viewInternshipDetail = async function(id) {
    const app = allData.internships.find(a => a.id === id);
    if (!app) return;
    
    const date = app.appliedAt?.toDate?.() || new Date();
    
    document.getElementById('modalTitle').textContent = 'Internship Application Details';
    document.getElementById('modalBody').innerHTML = `
        <p><strong>Name:</strong> ${app.fullName}</p>
        <p><strong>Email:</strong> ${app.email}</p>
        <p><strong>Phone:</strong> ${app.phone || 'N/A'}</p>
        <p><strong>Education:</strong> ${app.educationLevel || 'N/A'}</p>
        <p><strong>Field:</strong> ${app.field || 'N/A'}</p>
        <p><strong>Type:</strong> ${app.internshipType || 'N/A'}</p>
        <p><strong>Cover Letter:</strong><br>${app.coverLetter || 'N/A'}</p>
        <p><strong>Applied:</strong> ${date.toLocaleString()}</p>
        <p><strong>Status:</strong> <span class="status-badge status-${app.status || 'pending'}">${app.status || 'pending'}</span></p>
    `;
    
    showModal();
    setupApplicationResponse(id);
};

window.viewMaintenanceDetail = async function(id) {
    const req = allData.maintenance.find(r => r.id === id);
    if (!req) return;
    
    const date = req.requestedAt?.toDate?.() || new Date();
    const prefDate = req.preferredDate?.toDate?.() || new Date();
    
    document.getElementById('modalTitle').textContent = 'Maintenance Request Details';
    document.getElementById('modalBody').innerHTML = `
        <p><strong>Customer:</strong> ${req.customerName}</p>
        <p><strong>Email:</strong> ${req.email}</p>
        <p><strong>Phone:</strong> ${req.phone || 'N/A'}</p>
        <p><strong>TV Brand:</strong> ${req.tvBrand || 'N/A'}</p>
        <p><strong>Model:</strong> ${req.tvModel || 'N/A'}</p>
        <p><strong>Issue:</strong><br>${req.issue || 'N/A'}</p>
        <p><strong>Preferred Date:</strong> ${prefDate.toLocaleDateString()}</p>
        <p><strong>Requested:</strong> ${date.toLocaleString()}</p>
        <p><strong>Status:</strong> <span class="status-badge status-${req.status || 'pending'}">${req.status || 'pending'}</span></p>
    `;
    
    showModal();
};

// ================================
// SETUP RESPONSE HANDLERS
// ================================
function setupContactResponse(id) {
    const respondBtn = document.getElementById('respondBtn');
    respondBtn.style.display = 'inline-block';
    respondBtn.onclick = async () => {
        const message = prompt('Enter your response message:');
        if (message) {
            await updateContactStatus(id, 'responded');
            await sendEmailNotification({
                to: allData.contacts.find(c => c.id === id).email,
                subject: 'Re: Your Contact Form - Eshuli Technology',
                message: message
            });
            closeModal();
            await loadContacts();
        }
    };
}

function setupApplicationResponse(id) {
    const respondBtn = document.getElementById('respondBtn');
    respondBtn.style.display = 'inline-block';
    respondBtn.onclick = async () => {
        const status = prompt('Enter new status (pending, reviewing, accepted, rejected):');
        if (status && ['pending', 'reviewing', 'accepted', 'rejected'].includes(status)) {
            const app = allData.internships.find(a => a.id === id);
            await updateApplicationStatus(id, status);
            
            let message = `Your application status has been updated to: ${status}`;
            if (status === 'accepted') {
                message = 'Congratulations! Your internship application has been accepted. Please contact us for next steps.';
            } else if (status === 'rejected') {
                message = 'Thank you for your application. Unfortunately, we are unable to proceed at this time.';
            }
            
            await sendEmailNotification({
                to: app.email,
                subject: `Application Status Update - Eshuli Technology`,
                message: message
            });
            closeModal();
            await loadInternships();
        }
    };
}

// ================================
// UPDATE FUNCTIONS
// ================================
async function updateContactStatus(id, status) {
    try {
        await updateDoc(doc(db, 'contacts', id), { status });
        showNotification('Contact updated successfully');
    } catch (error) {
        showNotification('Error updating contact', 'error');
    }
}

async function updateApplicationStatus(id, status) {
    try {
        await updateDoc(doc(db, 'internship_applications', id), { status });
        showNotification('Application updated successfully');
    } catch (error) {
        showNotification('Error updating application', 'error');
    }
}

// ================================
// MODAL FUNCTIONS
// ================================
function showModal() {
    document.getElementById('detailModal').classList.add('active');
}

function closeModal() {
    document.getElementById('detailModal').classList.remove('active');
    document.getElementById('respondBtn').style.display = 'none';
}

document.querySelector('.modal-close').addEventListener('click', closeModal);
document.getElementById('closeModalBtn').addEventListener('click', closeModal);
document.getElementById('detailModal').addEventListener('click', (e) => {
    if (e.target.id === 'detailModal') closeModal();
});

// ================================
// REFRESH BUTTONS
// ================================
document.getElementById('refreshContacts').addEventListener('click', loadContacts);
document.getElementById('refreshInternships').addEventListener('click', loadInternships);
document.getElementById('refreshMaintenance').addEventListener('click', loadMaintenance);
document.getElementById('refreshUsers').addEventListener('click', loadUsers);

// ================================
// SECTION NAVIGATION
// ================================
document.querySelectorAll('[data-section]').forEach(item => {
    item.addEventListener('click', (e) => {
        e.preventDefault();
        
        // Hide all sections
        document.querySelectorAll('.admin-section').forEach(section => {
            section.classList.remove('active');
        });
        
        // Remove active class from menu items
        document.querySelectorAll('[data-section]').forEach(link => {
            link.classList.remove('active');
        });
        
        // Show selected section
        const sectionId = item.dataset.section;
        document.getElementById(sectionId).classList.add('active');
        item.classList.add('active');
    });
});

// ================================
// NOTIFICATION
// ================================
function showNotification(message, type = 'success') {
    const notification = document.createElement('div');
    const bgColor = type === 'error' ? '#ff6b6b' : '#28a745';
    
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background-color: ${bgColor};
        color: white;
        padding: 15px 25px;
        border-radius: 10px;
        box-shadow: 0 4px 15px rgba(0, 0, 0, 0.2);
        z-index: 10000;
        animation: slideIn 0.3s ease;
        font-weight: 500;
    `;
    notification.textContent = message;
    document.body.appendChild(notification);

    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

console.log('%c Admin Dashboard Loaded ', 'background: #00FF00; color: #1a1a1a; font-size: 12px; padding: 5px;');
