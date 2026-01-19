// Load and display all resumes
document.addEventListener('DOMContentLoaded', function() {
    loadResumes();
});

function loadResumes() {
    const resumes = JSON.parse(localStorage.getItem('resumes') || '[]');
    const resumesList = document.getElementById('resumesList');
    const emptyState = document.getElementById('emptyState');
    
    if (resumes.length === 0) {
        resumesList.style.display = 'none';
        emptyState.style.display = 'block';
        return;
    }
    
    resumesList.style.display = 'grid';
    emptyState.style.display = 'none';
    resumesList.innerHTML = '';
    
    // Sort by updated date (most recent first)
    resumes.sort((a, b) => new Date(b.updatedAt) - new Date(a.updatedAt));
    
    resumes.forEach(resume => {
        const card = createResumeCard(resume);
        resumesList.appendChild(card);
    });
}

function createResumeCard(resume) {
    const card = document.createElement('div');
    card.className = 'resume-card';
    
    const date = new Date(resume.updatedAt);
    const formattedDate = date.toLocaleDateString('en-US', { 
        year: 'numeric', 
        month: 'short', 
        day: 'numeric' 
    });
    
    const templateNames = {
        classic: 'Classic',
        modern: 'Modern',
        minimal: 'Minimal',
        ats: 'ATS Friendly'
    };
    
    // Determine resume name
    let resumeName = 'Untitled Resume';
    let jobTitle = '';
    
    if (resume.builderType === 'drag-drop') {
        resumeName = resume.title || 'Untitled Resume';
        jobTitle = 'Drag & Drop Builder';
    } else {
        resumeName = resume.data?.fullName || 'Untitled Resume';
        jobTitle = resume.data?.jobTitle || 'Template Builder';
    }
    
    card.innerHTML = `
        <div class="resume-card-header">
            <div>
                <h3>${resumeName}</h3>
                <p style="color: #64748b; font-size: 0.9rem; margin-top: 0.25rem;">
                    ${jobTitle}
                </p>
            </div>
            <span class="resume-template-badge">${templateNames[resume.template] || 'Classic'}</span>
        </div>
        <div style="margin: 0.5rem 0;">
            <span style="background: ${resume.builderType === 'drag-drop' ? '#dbeafe' : '#e0e7ff'}; color: ${resume.builderType === 'drag-drop' ? '#1e40af' : '#4f46e5'}; padding: 0.25rem 0.75rem; border-radius: 20px; font-size: 0.75rem; font-weight: 600;">
                ${resume.builderType === 'drag-drop' ? '🎨 Drag & Drop' : '📄 Template'}
            </span>
        </div>
        <div class="resume-date">Last updated: ${formattedDate}</div>
        <div class="resume-actions">
            <button class="btn-icon" onclick="viewResume('${resume.id}')">👁️ View</button>
            <button class="btn-icon" onclick="editResume('${resume.id}')">✏️ Edit</button>
            <button class="btn-icon" onclick="duplicateResume('${resume.id}')">📋 Copy</button>
            <button class="btn-icon btn-danger" onclick="deleteResume('${resume.id}')">🗑️ Delete</button>
        </div>
    `;
    
    return card;
}

function viewResume(id) {
    const resumes = JSON.parse(localStorage.getItem('resumes') || '[]');
    const resume = resumes.find(r => r.id === id);
    
    if (resume) {
        const modal = document.getElementById('previewModal');
        const preview = document.getElementById('modalResumePreview');
        
        if (resume.builderType === 'drag-drop') {
            preview.innerHTML = `
                <h1 style="text-align: center; margin-bottom: 2rem;">${resume.title || 'My Resume'}</h1>
                ${resume.resumeHTML.replace(/<div class="section-actions">[\s\S]*?<\/div>/g, '')}
            `;
            // Remove contenteditable
            preview.querySelectorAll('[contenteditable]').forEach(el => {
                el.removeAttribute('contenteditable');
            });
        } else {
            preview.innerHTML = generateResume(resume.template, resume.data);
        }
        
        modal.style.display = 'flex';
        
        // Store current resume ID for modal actions
        window.currentModalResumeId = id;
        window.currentModalResume = resume;
    }
}

function closeModal() {
    document.getElementById('previewModal').style.display = 'none';
}

function editResume(id) {
    const resumes = JSON.parse(localStorage.getItem('resumes') || '[]');
    const resume = resumes.find(r => r.id === id);
    
    if (resume) {
        if (resume.builderType === 'drag-drop') {
            window.location.href = `builder.html?id=${id}`;
        } else {
            window.location.href = `editor.html?id=${id}`;
        }
    }
}

function duplicateResume(id) {
    const resumes = JSON.parse(localStorage.getItem('resumes') || '[]');
    const resume = resumes.find(r => r.id === id);
    
    if (resume) {
        const newResume = {
            ...resume,
            id: Date.now().toString(),
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString()
        };
        
        if (resume.builderType === 'drag-drop') {
            newResume.title = (resume.title || 'Resume') + ' (Copy)';
        } else {
            newResume.data = {
                ...resume.data,
                fullName: (resume.data.fullName || 'Resume') + ' (Copy)'
            };
        }
        
        resumes.push(newResume);
        localStorage.setItem('resumes', JSON.stringify(resumes));
        
        loadResumes();
        alert('Resume duplicated successfully!');
    }
}

function deleteResume(id) {
    if (confirm('Are you sure you want to delete this resume? This action cannot be undone.')) {
        let resumes = JSON.parse(localStorage.getItem('resumes') || '[]');
        resumes = resumes.filter(r => r.id !== id);
        localStorage.setItem('resumes', JSON.stringify(resumes));
        
        loadResumes();
        alert('Resume deleted successfully!');
    }
}

function downloadModalResume() {
    const resume = window.currentModalResume;
    if (!resume) return;
    
    const element = document.getElementById('modalResumePreview');
    
    if (resume.builderType === 'drag-drop') {
        // Simple print for drag-drop
        const printWindow = window.open("", "", "width=900,height=700");
        const title = resume.title || 'My Resume';

        printWindow.document.write(`
            <html>
            <head>
            <title>${title}</title>
            <style>
                body { 
                font-family: 'Arial', sans-serif; 
                padding: 40px;
                max-width: 850px;
                margin: 0 auto;
                color: #333;
                }
                .resume-section {
                margin-bottom: 25px;
                }
                h1 {
                text-align: center;
                margin-bottom: 30px;
                color: #1e293b;
                }
                h3 { 
                border-bottom: 2px solid #3b82f6;
                padding-bottom: 8px;
                margin-bottom: 12px;
                color: #1e293b;
                font-size: 1.3rem;
                }
                .section-body {
                line-height: 1.8;
                color: #475569;
                }
                @media print {
                body { padding: 20px; }
                }
            </style>
            </head>
            <body>
            ${element.innerHTML}
            </body>
            </html>
        `);

        printWindow.document.close();
        printWindow.focus();
        
        setTimeout(() => {
            printWindow.print();
        }, 250);
    } else {
        // PDF for template-based
        const opt = {
            margin: 0.5,
            filename: `${resume.data.fullName || 'resume'}_${Date.now()}.pdf`,
            image: { type: 'jpeg', quality: 0.98 },
            html2canvas: { scale: 2 },
            jsPDF: { unit: 'in', format: 'letter', orientation: 'portrait' }
        };
        
        html2pdf().set(opt).from(element).save();
    }
}

function shareModalResume() {
    const resume = window.currentModalResume;
    if (!resume) return;
    
    const viewPage = resume.builderType === 'drag-drop' ? 'view-builder.html' : 'view.html';
    const shareUrl = `${window.location.origin}${window.location.pathname.replace('profile.html', viewPage)}?id=${resume.id}`;
    
    navigator.clipboard.writeText(shareUrl).then(() => {
        alert('Shareable link copied to clipboard!\n\n' + shareUrl);
    }).catch(() => {
        prompt('Copy this link to share your resume:', shareUrl);
    });
}

// Close modal when clicking outside
window.onclick = function(event) {
    const modal = document.getElementById('previewModal');
    if (event.target === modal) {
        closeModal();
    }
}
