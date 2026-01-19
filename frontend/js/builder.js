// ===== GET RESUME ID FROM URL =====
const params = new URLSearchParams(window.location.search);
const resumeId = params.get("id");

// ===== TRACK ADDED SECTIONS (ONLY ONCE) =====
const addedSections = new Set();

// ===== STORE SECTION LINKS =====
const sectionLinks = {};

// ===== PROFILE LINKS =====
const profileLinks = {
  linkedin: '',
  github: '',
  leetcode: '',
  gmail: '',
  portfolio: ''
};

// ========== SELECT ELEMENTS ==========
const buttons = document.querySelectorAll(".section-btn");
const dropzone = document.getElementById("dropzone");
const titleInput = document.getElementById("titleInput");
const clearBtn = document.getElementById("clear");
const downloadBtn = document.getElementById("download");
const saveResumeBtn = document.getElementById("saveResumeBtn");
const shareBtn = document.getElementById("shareBtn");
const dragHint = document.getElementById("dragHint");

// Profile link inputs
const linkedinInput = document.getElementById("linkedinLink");
const githubInput = document.getElementById("githubLink");
const leetcodeInput = document.getElementById("leetcodeLink");
const gmailInput = document.getElementById("gmailLink");
const portfolioInput = document.getElementById("portfolioLink");

// ===== PROFILE LINKS EVENT LISTENERS =====
linkedinInput.addEventListener('input', updateQuickLinks);
githubInput.addEventListener('input', updateQuickLinks);
leetcodeInput.addEventListener('input', updateQuickLinks);
gmailInput.addEventListener('input', updateQuickLinks);
portfolioInput.addEventListener('input', updateQuickLinks);

function updateQuickLinks() {
  profileLinks.linkedin = linkedinInput.value;
  profileLinks.github = githubInput.value;
  profileLinks.leetcode = leetcodeInput.value;
  profileLinks.gmail = gmailInput.value;
  profileLinks.portfolio = portfolioInput.value;
  
  displayQuickLinks();
}

function displayQuickLinks() {
  const quickLinksDiv = document.getElementById('quickLinks');
  let linksHTML = '';
  
  if (profileLinks.linkedin) {
    linksHTML += `<a href="${profileLinks.linkedin}" target="_blank">🔗 LinkedIn</a>`;
  }
  if (profileLinks.github) {
    linksHTML += `<a href="${profileLinks.github}" target="_blank">💻 GitHub</a>`;
  }
  if (profileLinks.leetcode) {
    linksHTML += `<a href="${profileLinks.leetcode}" target="_blank">🏆 LeetCode</a>`;
  }
  if (profileLinks.gmail) {
    linksHTML += `<a href="mailto:${profileLinks.gmail}">📧 Gmail</a>`;
  }
  if (profileLinks.portfolio) {
    linksHTML += `<a href="${profileLinks.portfolio}" target="_blank">🌐 Portfolio</a>`;
  }
  
  quickLinksDiv.innerHTML = linksHTML;
  quickLinksDiv.style.display = linksHTML ? 'flex' : 'none';
}

// ===== LOAD EXISTING RESUME IF EDITING =====
if (resumeId) {
  loadResumeForEditing(resumeId);
}

// ========== DRAG START ==========
buttons.forEach(btn => {
  btn.addEventListener("dragstart", (e) => {
    e.dataTransfer.setData("text/plain", btn.innerText);
  });
});

// ========== DRAG OVER ==========
dropzone.addEventListener("dragover", (e) => {
  e.preventDefault();
  dropzone.classList.add("drag-over");
});

dropzone.addEventListener("dragleave", (e) => {
  if (e.target === dropzone) {
    dropzone.classList.remove("drag-over");
  }
});

// ========== DROP (SMART POSITIONING) ==========
dropzone.addEventListener("drop", (e) => {
  e.preventDefault();
  dropzone.classList.remove("drag-over");

  const sectionName = e.dataTransfer.getData("text/plain");

  // prevent duplicate section
  if (addedSections.has(sectionName)) {
    alert(sectionName + " already added!");
    return;
  }

  const newSection = createSection(sectionName);
  const target = e.target.closest(".resume-section");

  if (target) {
    const box = target.getBoundingClientRect();
    const isAbove = e.clientY < box.top + box.height / 2;

    if (isAbove) {
      dropzone.insertBefore(newSection, target);
    } else {
      dropzone.insertBefore(newSection, target.nextSibling);
    }
  } else {
    dropzone.appendChild(newSection);
  }

  addedSections.add(sectionName);
  disableButton(sectionName);
  
  // Hide drag hint if sections added
  if (addedSections.size > 0) {
    dropzone.classList.add("filled");
  }
});

// ========== CREATE SECTION ==========
function createSection(title) {
  const section = document.createElement("div");
  section.className = "resume-section";
  section.dataset.sectionName = title;

  section.innerHTML = `
    <div class="section-head">
      <div class="section-head-wrapper">
        <h3 contenteditable="true">${title}</h3>
        <span class="link-icon" title="Add link to heading">🔗</span>
      </div>
      <div class="section-actions">
        <button class="link-btn" title="Add Link">🔗</button>
        <button class="up" title="Move Up">▲</button>
        <button class="down" title="Move Down">▼</button>
        <button class="del" title="Delete">✖</button>
      </div>
    </div>
    <div class="section-body" contenteditable="true">
      Click here to edit ${title} details...
    </div>
  `;

  // Add link to heading
  section.querySelector(".link-btn").addEventListener("click", () => {
    const link = prompt("Enter URL for this section heading (leave empty to remove):");
    if (link !== null) {
      sectionLinks[title] = link;
      updateSectionHeadingLink(section, title, link);
    }
  });

  section.querySelector(".link-icon").addEventListener("click", () => {
    const link = prompt("Enter URL for this section heading (leave empty to remove):");
    if (link !== null) {
      sectionLinks[title] = link;
      updateSectionHeadingLink(section, title, link);
    }
  });

  // delete section
  section.querySelector(".del").addEventListener("click", () => {
    section.remove();
    addedSections.delete(title);
    delete sectionLinks[title];
    enableButton(title);
    
    // Show hint again if empty
    if (addedSections.size === 0) {
      dropzone.classList.remove("filled");
    }
  });

  // move up
  section.querySelector(".up").addEventListener("click", () => {
    if (section.previousElementSibling) {
      dropzone.insertBefore(section, section.previousElementSibling);
    }
  });

  // move down
  section.querySelector(".down").addEventListener("click", () => {
    if (section.nextElementSibling) {
      dropzone.insertBefore(section.nextElementSibling, section);
    }
  });

  return section;
}

function updateSectionHeadingLink(section, title, link) {
  const h3 = section.querySelector("h3");
  const currentText = h3.textContent;
  
  if (link && link.trim()) {
    // Make heading clickable
    h3.innerHTML = `<a href="${link}" target="_blank" style="color: inherit; text-decoration: none; cursor: pointer;">${currentText}</a>`;
    h3.style.cursor = 'pointer';
  } else {
    // Remove link
    h3.innerHTML = currentText;
    h3.style.cursor = 'text';
  }
}

// ========== DISABLE SIDEBAR BUTTON ==========
function disableButton(name) {
  buttons.forEach(btn => {
    if (btn.innerText === name) {
      btn.disabled = true;
      btn.style.opacity = "0.5";
      btn.style.cursor = "not-allowed";
    }
  });
}

// ========== ENABLE SIDEBAR BUTTON ==========
function enableButton(name) {
  buttons.forEach(btn => {
    if (btn.innerText === name) {
      btn.disabled = false;
      btn.style.opacity = "1";
      btn.style.cursor = "grab";
    }
  });
}

// ========== UPDATE PAGE TITLE ==========
titleInput.addEventListener("input", () => {
  document.title = titleInput.value || "Drag & Drop Resume Builder";
});

// ========== CLEAR ALL ==========
clearBtn.addEventListener("click", () => {
  if (confirm("Are you sure you want to clear all sections?")) {
    dropzone.innerHTML = '';
    dropzone.classList.remove("filled");
    addedSections.clear();
    Object.keys(sectionLinks).forEach(key => delete sectionLinks[key]);
    buttons.forEach(btn => enableButton(btn.innerText));
    
    // Recreate drag hint
    const hint = document.createElement('p');
    hint.className = 'drag-hint';
    hint.id = 'dragHint';
    hint.textContent = 'Drag sections from the left sidebar and drop here to build your resume';
    dropzone.appendChild(hint);
  }
});

// ========== DOWNLOAD PDF ==========
downloadBtn.addEventListener("click", () => {
  const printWindow = window.open("", "", "width=900,height=700");
  const title = titleInput.value || "My Resume";

  // Prepare links section for print
  let linksHTML = '';
  if (profileLinks.linkedin || profileLinks.github || profileLinks.leetcode || profileLinks.gmail || profileLinks.portfolio) {
    linksHTML = '<div style="text-align: center; margin-bottom: 20px; padding: 15px; background: #f8fafc; border-radius: 8px;">';
    if (profileLinks.linkedin) linksHTML += `<a href="${profileLinks.linkedin}" style="margin: 0 10px; color: #3b82f6; text-decoration: none;">LinkedIn</a>`;
    if (profileLinks.github) linksHTML += `<a href="${profileLinks.github}" style="margin: 0 10px; color: #3b82f6; text-decoration: none;">GitHub</a>`;
    if (profileLinks.leetcode) linksHTML += `<a href="${profileLinks.leetcode}" style="margin: 0 10px; color: #3b82f6; text-decoration: none;">LeetCode</a>`;
    if (profileLinks.gmail) linksHTML += `<a href="mailto:${profileLinks.gmail}" style="margin: 0 10px; color: #3b82f6; text-decoration: none;">${profileLinks.gmail}</a>`;
    if (profileLinks.portfolio) linksHTML += `<a href="${profileLinks.portfolio}" style="margin: 0 10px; color: #3b82f6; text-decoration: none;">Portfolio</a>`;
    linksHTML += '</div>';
  }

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
        h3 { 
          border-bottom: 2px solid #3b82f6;
          padding-bottom: 8px;
          margin-bottom: 12px;
          color: #1e293b;
          font-size: 1.3rem;
        }
        h3 a {
          color: inherit;
          text-decoration: none;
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
      <h1 style="text-align: center; margin-bottom: 30px; color: #1e293b;">${title}</h1>
      ${linksHTML}
      ${dropzone.innerHTML.replace(/<div class="section-actions">[\s\S]*?<\/div>/g, '').replace(/<span class="link-icon"[\s\S]*?<\/span>/g, '').replace(/class="section-head-wrapper"/g, '')}
    </body>
    </html>
  `);

  printWindow.document.close();
  printWindow.focus();
  
  setTimeout(() => {
    printWindow.print();
  }, 250);
});

// ========== SAVE RESUME ==========
saveResumeBtn.addEventListener("click", () => {
  const title = titleInput.value;
  const resumeHTML = dropzone.innerHTML;

  if (!title) {
    alert("Please enter a resume title before saving");
    return;
  }

  if (addedSections.size === 0) {
    alert("Please add at least one section to your resume");
    return;
  }

  const resumes = JSON.parse(localStorage.getItem('resumes') || '[]');
  
  const resume = {
    id: resumeId || Date.now().toString(),
    builderType: 'drag-drop',
    title: title,
    resumeHTML: resumeHTML,
    addedSections: Array.from(addedSections),
    sectionLinks: {...sectionLinks},
    profileLinks: {...profileLinks},
    createdAt: resumeId ? resumes.find(r => r.id === resumeId)?.createdAt : new Date().toISOString(),
    updatedAt: new Date().toISOString()
  };

  if (resumeId) {
    const index = resumes.findIndex(r => r.id === resumeId);
    if (index !== -1) {
      resumes[index] = resume;
    } else {
      resumes.push(resume);
    }
  } else {
    resumes.push(resume);
  }

  localStorage.setItem('resumes', JSON.stringify(resumes));
  
  alert("Resume saved successfully!");
  
  // Update URL without reload
  if (!resumeId) {
    const newUrl = `${window.location.pathname}?id=${resume.id}`;
    window.history.pushState({}, '', newUrl);
  }
});

// ========== SHARE RESUME ==========
shareBtn.addEventListener("click", () => {
  if (!resumeId && !titleInput.value) {
    alert("Please save the resume first before sharing");
    return;
  }

  // Check if resume is saved
  const resumes = JSON.parse(localStorage.getItem('resumes') || '[]');
  const currentId = resumeId || resumes[resumes.length - 1]?.id;
  
  if (!currentId) {
    alert("Please save the resume first");
    return;
  }

  const shareUrl = `${window.location.origin}${window.location.pathname.replace('builder.html', 'view-builder.html')}?id=${currentId}`;
  
  // Copy to clipboard
  navigator.clipboard.writeText(shareUrl).then(() => {
    alert('Shareable link copied to clipboard!\n\n' + shareUrl);
  }).catch(() => {
    prompt('Copy this link to share your resume:', shareUrl);
  });
});

// ========== LOAD EXISTING RESUME ==========
function loadResumeForEditing(id) {
  const resumes = JSON.parse(localStorage.getItem('resumes') || '[]');
  const resume = resumes.find(r => r.id === id);
  
  if (resume && resume.builderType === 'drag-drop') {
    titleInput.value = resume.title || '';
    dropzone.innerHTML = resume.resumeHTML || '';
    
    if (resume.addedSections) {
      resume.addedSections.forEach(section => {
        addedSections.add(section);
        disableButton(section);
      });
    }
    
    if (resume.sectionLinks) {
      Object.assign(sectionLinks, resume.sectionLinks);
    }
    
    if (resume.profileLinks) {
      Object.assign(profileLinks, resume.profileLinks);
      linkedinInput.value = profileLinks.linkedin || '';
      githubInput.value = profileLinks.github || '';
      leetcodeInput.value = profileLinks.leetcode || '';
      gmailInput.value = profileLinks.gmail || '';
      portfolioInput.value = profileLinks.portfolio || '';
      displayQuickLinks();
    }
    
    if (addedSections.size > 0) {
      dropzone.classList.add("filled");
    }
    
    // Re-attach event listeners to loaded sections
    document.querySelectorAll(".resume-section").forEach(section => {
      const title = section.dataset.sectionName || section.querySelector("h3")?.innerText;
      
      section.querySelector(".link-btn")?.addEventListener("click", () => {
        const link = prompt("Enter URL for this section heading (leave empty to remove):");
        if (link !== null) {
          sectionLinks[title] = link;
          updateSectionHeadingLink(section, title, link);
        }
      });

      section.querySelector(".link-icon")?.addEventListener("click", () => {
        const link = prompt("Enter URL for this section heading (leave empty to remove):");
        if (link !== null) {
          sectionLinks[title] = link;
          updateSectionHeadingLink(section, title, link);
        }
      });

      section.querySelector(".del")?.addEventListener("click", () => {
        section.remove();
        addedSections.delete(title);
        delete sectionLinks[title];
        enableButton(title);
        if (addedSections.size === 0) {
          dropzone.classList.remove("filled");
        }
      });

      section.querySelector(".up")?.addEventListener("click", () => {
        if (section.previousElementSibling) {
          dropzone.insertBefore(section, section.previousElementSibling);
        }
      });

      section.querySelector(".down")?.addEventListener("click", () => {
        if (section.nextElementSibling) {
          dropzone.insertBefore(section.nextElementSibling, section);
        }
      });
    });
  }
}
