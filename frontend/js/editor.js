// Global variables
let selectedTemplate = sessionStorage.getItem('selectedTemplate') || 'classic';
let resumeData = {
    fullName: '',
    jobTitle: '',
    email: '',
    phone: '',
    location: '',
    linkedin: '',
    portfolio: '',
    photo: '',
    summary: '',
    education: [],
    experience: [],
    skills: '',
    projects: [],
    certifications: []
};

let editingResumeId = null;

// Initialize
document.addEventListener('DOMContentLoaded', function() {
    // Check if editing existing resume
    const urlParams = new URLSearchParams(window.location.search);
    const resumeId = urlParams.get('id');
    
    if (resumeId) {
        loadResumeForEditing(resumeId);
    }
    
    // Add event listeners to all form inputs
    addInputListeners();
    
    // Photo upload handler
    const photoUpload = document.getElementById('photoUpload');
    if (photoUpload) {
        photoUpload.addEventListener('change', handlePhotoUpload);
    }
    
    // Initial preview update
    updatePreview();
});

function loadResumeForEditing(id) {
    const resumes = JSON.parse(localStorage.getItem('resumes') || '[]');
    const resume = resumes.find(r => r.id === id);
    
    if (resume) {
        editingResumeId = id;
        resumeData = resume.data;
        selectedTemplate = resume.template;
        
        // Populate form fields
        document.getElementById('fullName').value = resumeData.fullName || '';
        document.getElementById('jobTitle').value = resumeData.jobTitle || '';
        document.getElementById('email').value = resumeData.email || '';
        document.getElementById('phone').value = resumeData.phone || '';
        document.getElementById('location').value = resumeData.location || '';
        document.getElementById('linkedin').value = resumeData.linkedin || '';
        document.getElementById('portfolio').value = resumeData.portfolio || '';
        document.getElementById('summary').value = resumeData.summary || '';
        document.getElementById('skills').value = resumeData.skills || '';
        
        // Load photo if exists
        if (resumeData.photo) {
            displayPhotoPreview(resumeData.photo);
        }
        
        // Populate dynamic sections
        resumeData.education.forEach(edu => addEducation(edu));
        resumeData.experience.forEach(exp => addExperience(exp));
        resumeData.projects.forEach(proj => addProject(proj));
        resumeData.certifications.forEach(cert => addCertification(cert));
        
        updatePreview();
    }
}

function addInputListeners() {
    // Personal info listeners
    ['fullName', 'jobTitle', 'email', 'phone', 'location', 'linkedin', 'portfolio', 'summary', 'skills'].forEach(id => {
        const element = document.getElementById(id);
        if (element) {
            element.addEventListener('input', function() {
                resumeData[id] = this.value;
                updatePreview();
            });
        }
    });
}

// Photo upload handler
function handlePhotoUpload(event) {
    const file = event.target.files[0];
    if (file) {
        const reader = new FileReader();
        reader.onload = function(e) {
            resumeData.photo = e.target.result;
            displayPhotoPreview(e.target.result);
            updatePreview();
        };
        reader.readAsDataURL(file);
    }
}

function displayPhotoPreview(photoData) {
    const preview = document.getElementById('photoPreview');
    if (photoData) {
        preview.innerHTML = `
            <div style="position: relative; display: inline-block;">
                <img src="${photoData}" style="width: 150px; height: 150px; object-fit: cover; border-radius: 50%; border: 3px solid #3b82f6;">
                <button onclick="removePhoto()" style="position: absolute; top: 0; right: 0; background: #ef4444; color: white; border: none; width: 30px; height: 30px; border-radius: 50%; cursor: pointer; font-size: 1.2rem;">×</button>
            </div>
        `;
    } else {
        preview.innerHTML = '';
    }
}

function removePhoto() {
    resumeData.photo = '';
    document.getElementById('photoUpload').value = '';
    document.getElementById('photoPreview').innerHTML = '';
    updatePreview();
}

// Make removePhoto global
window.removePhoto = removePhoto;

// Education functions
function addEducation(data = null) {
    const list = document.getElementById('educationList');
    const index = resumeData.education.length;
    
    const entry = document.createElement('div');
    entry.className = 'entry-item';
    entry.innerHTML = `
        <button class="btn-remove" onclick="removeEducation(${index})">×</button>
        <input type="text" placeholder="Degree (e.g., Bachelor of Science)" data-field="degree" data-index="${index}">
        <input type="text" placeholder="Major/Field of Study" data-field="major" data-index="${index}">
        <input type="text" placeholder="University/College" data-field="university" data-index="${index}">
        <input type="text" placeholder="Graduation Year" data-field="year" data-index="${index}">
        <input type="text" placeholder="GPA (optional)" data-field="gpa" data-index="${index}">
    `;
    
    list.appendChild(entry);
    
    const educationData = data || { degree: '', major: '', university: '', year: '', gpa: '' };
    resumeData.education.push(educationData);
    
    if (data) {
        entry.querySelectorAll('input').forEach(input => {
            input.value = data[input.dataset.field] || '';
        });
    }
    
    entry.querySelectorAll('input').forEach(input => {
        input.addEventListener('input', function() {
            const idx = parseInt(this.dataset.index);
            const field = this.dataset.field;
            resumeData.education[idx][field] = this.value;
            updatePreview();
        });
    });
    
    updatePreview();
}

function removeEducation(index) {
    resumeData.education.splice(index, 1);
    rebuildEducationList();
    updatePreview();
}

function rebuildEducationList() {
    document.getElementById('educationList').innerHTML = '';
    const educations = [...resumeData.education];
    resumeData.education = [];
    educations.forEach(edu => addEducation(edu));
}

// Experience functions
function addExperience(data = null) {
    const list = document.getElementById('experienceList');
    const index = resumeData.experience.length;
    
    const entry = document.createElement('div');
    entry.className = 'entry-item';
    entry.innerHTML = `
        <button class="btn-remove" onclick="removeExperience(${index})">×</button>
        <input type="text" placeholder="Job Title" data-field="title" data-index="${index}">
        <input type="text" placeholder="Company Name" data-field="company" data-index="${index}">
        <input type="text" placeholder="Location" data-field="location" data-index="${index}">
        <input type="text" placeholder="Start Date (e.g., Jan 2020)" data-field="startDate" data-index="${index}">
        <input type="text" placeholder="End Date (or 'Present')" data-field="endDate" data-index="${index}">
        <textarea placeholder="Job responsibilities and achievements (one per line)" rows="4" data-field="description" data-index="${index}"></textarea>
    `;
    
    list.appendChild(entry);
    
    const experienceData = data || { title: '', company: '', location: '', startDate: '', endDate: '', description: '' };
    resumeData.experience.push(experienceData);
    
    if (data) {
        entry.querySelectorAll('input, textarea').forEach(input => {
            input.value = data[input.dataset.field] || '';
        });
    }
    
    entry.querySelectorAll('input, textarea').forEach(input => {
        input.addEventListener('input', function() {
            const idx = parseInt(this.dataset.index);
            const field = this.dataset.field;
            resumeData.experience[idx][field] = this.value;
            updatePreview();
        });
    });
    
    updatePreview();
}

function removeExperience(index) {
    resumeData.experience.splice(index, 1);
    rebuildExperienceList();
    updatePreview();
}

function rebuildExperienceList() {
    document.getElementById('experienceList').innerHTML = '';
    const experiences = [...resumeData.experience];
    resumeData.experience = [];
    experiences.forEach(exp => addExperience(exp));
}

// Projects functions
function addProject(data = null) {
    const list = document.getElementById('projectsList');
    const index = resumeData.projects.length;
    
    const entry = document.createElement('div');
    entry.className = 'entry-item';
    entry.innerHTML = `
        <button class="btn-remove" onclick="removeProject(${index})">×</button>
        <input type="text" placeholder="Project Name" data-field="name" data-index="${index}">
        <input type="text" placeholder="Technologies Used" data-field="technologies" data-index="${index}">
        <textarea placeholder="Project description" rows="3" data-field="description" data-index="${index}"></textarea>
    `;
    
    list.appendChild(entry);
    
    const projectData = data || { name: '', technologies: '', description: '' };
    resumeData.projects.push(projectData);
    
    if (data) {
        entry.querySelectorAll('input, textarea').forEach(input => {
            input.value = data[input.dataset.field] || '';
        });
    }
    
    entry.querySelectorAll('input, textarea').forEach(input => {
        input.addEventListener('input', function() {
            const idx = parseInt(this.dataset.index);
            const field = this.dataset.field;
            resumeData.projects[idx][field] = this.value;
            updatePreview();
        });
    });
    
    updatePreview();
}

function removeProject(index) {
    resumeData.projects.splice(index, 1);
    rebuildProjectsList();
    updatePreview();
}

function rebuildProjectsList() {
    document.getElementById('projectsList').innerHTML = '';
    const projects = [...resumeData.projects];
    resumeData.projects = [];
    projects.forEach(proj => addProject(proj));
}

// Certifications functions
function addCertification(data = null) {
    const list = document.getElementById('certificationsList');
    const index = resumeData.certifications.length;
    
    const entry = document.createElement('div');
    entry.className = 'entry-item';
    entry.innerHTML = `
        <button class="btn-remove" onclick="removeCertification(${index})">×</button>
        <input type="text" placeholder="Certification Name" data-field="name" data-index="${index}">
        <input type="text" placeholder="Issuing Organization" data-field="issuer" data-index="${index}">
        <input type="text" placeholder="Year Obtained" data-field="year" data-index="${index}">
    `;
    
    list.appendChild(entry);
    
    const certData = data || { name: '', issuer: '', year: '' };
    resumeData.certifications.push(certData);
    
    if (data) {
        entry.querySelectorAll('input').forEach(input => {
            input.value = data[input.dataset.field] || '';
        });
    }
    
    entry.querySelectorAll('input').forEach(input => {
        input.addEventListener('input', function() {
            const idx = parseInt(this.dataset.index);
            const field = this.dataset.field;
            resumeData.certifications[idx][field] = this.value;
            updatePreview();
        });
    });
    
    updatePreview();
}

function removeCertification(index) {
    resumeData.certifications.splice(index, 1);
    rebuildCertificationsList();
    updatePreview();
}

function rebuildCertificationsList() {
    document.getElementById('certificationsList').innerHTML = '';
    const certifications = [...resumeData.certifications];
    resumeData.certifications = [];
    certifications.forEach(cert => addCertification(cert));
}

// Update preview
function updatePreview() {
    const preview = document.getElementById('resumePreview');
    preview.innerHTML = generateResume(selectedTemplate, resumeData);
}

// Save resume
function saveResume() {
    if (!resumeData.fullName) {
        alert('Please enter your name before saving');
        return;
    }
    
    const resumes = JSON.parse(localStorage.getItem('resumes') || '[]');
    
    const resume = {
        id: editingResumeId || Date.now().toString(),
        template: selectedTemplate,
        data: resumeData,
        createdAt: editingResumeId ? resumes.find(r => r.id === editingResumeId).createdAt : new Date().toISOString(),
        updatedAt: new Date().toISOString()
    };
    
    if (editingResumeId) {
        const index = resumes.findIndex(r => r.id === editingResumeId);
        resumes[index] = resume;
    } else {
        resumes.push(resume);
        editingResumeId = resume.id;
    }
    
    localStorage.setItem('resumes', JSON.stringify(resumes));
    
    alert('Resume saved successfully!');
}

// Download PDF
function downloadPDF() {
    const element = document.getElementById('resumePreview');
    
    const opt = {
        margin: 0.5,
        filename: `${resumeData.fullName || 'resume'}_${Date.now()}.pdf`,
        image: { type: 'jpeg', quality: 0.98 },
        html2canvas: { scale: 2 },
        jsPDF: { unit: 'in', format: 'letter', orientation: 'portrait' }
    };
    
    html2pdf().set(opt).from(element).save();
}

// Share resume
function shareResume() {
    if (!editingResumeId) {
        alert('Please save the resume first before sharing');
        return;
    }
    
    const shareUrl = `${window.location.origin}${window.location.pathname.replace('editor.html', 'view.html')}?id=${editingResumeId}`;
    
    // Copy to clipboard
    navigator.clipboard.writeText(shareUrl).then(() => {
        alert('Shareable link copied to clipboard!\n\n' + shareUrl);
    }).catch(() => {
        prompt('Copy this link to share your resume:', shareUrl);
    });
}
