// ===== GET RESUME ID FROM URL =====
const params = new URLSearchParams(window.location.search);
const resumeId = params.get("resumeId");

// ===== TRACK ADDED SECTIONS (ONLY ONCE) =====
const addedSections = new Set();

// ========== SELECT ELEMENTS ==========
const buttons = document.querySelectorAll(".section-btn");
const dropzone = document.getElementById("dropzone");
const titleInput = document.getElementById("titleInput");
const clearBtn = document.getElementById("clear");
const downloadBtn = document.getElementById("download");
const saveResumeBtn = document.getElementById("saveResumeBtn");

// ========== DRAG START ==========
buttons.forEach(btn => {
  btn.addEventListener("dragstart", (e) => {
    e.dataTransfer.setData("text/plain", btn.innerText);
  });
});

// ========== DRAG OVER ==========
dropzone.addEventListener("dragover", (e) => {
  e.preventDefault();
});

// ========== DROP (SMART POSITIONING) ==========
dropzone.addEventListener("drop", (e) => {
  e.preventDefault();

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
});

// ========== CREATE SECTION ==========
function createSection(title) {
  const section = document.createElement("div");
  section.className = "resume-section";

  section.innerHTML = `
    <div class="section-head">
      <h3 contenteditable="true">${title}</h3>
      <div class="section-actions">
        <button class="up">▲</button>
        <button class="down">▼</button>
        <button class="del">✖</button>
      </div>
    </div>
    <div class="section-body" contenteditable="true">
      Click here to edit ${title} details...
    </div>
  `;

  // delete section
  section.querySelector(".del").addEventListener("click", () => {
    section.remove();
    addedSections.delete(title);
    enableButton(title);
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
  document.title = titleInput.value || "Resume Builder";
});

// ========== CLEAR ALL ==========
clearBtn.addEventListener("click", () => {
  dropzone.innerHTML = `<p class="text">Drag sections from the left and drop here</p>`;
  addedSections.clear();
  buttons.forEach(btn => enableButton(btn.innerText));
});

// ========== DOWNLOAD PDF ==========
downloadBtn.addEventListener("click", () => {
  const printWindow = window.open("", "", "width=800,height=600");

  printWindow.document.write(`
    <html>
    <head>
      <title>${titleInput.value || "My Resume"}</title>
      <style>
        body { font-family: Arial; padding: 20px; }
        h3 { border-bottom: 1px solid #ddd; }
        .resume-section { margin-bottom: 15px; }
      </style>
    </head>
    <body>
      ${dropzone.innerHTML}
    </body>
    </html>
  `);

  printWindow.document.close();
  printWindow.focus();
  printWindow.print();
});

// ========== SAVE / UPDATE RESUME ==========
saveResumeBtn.addEventListener("click", async () => {
  const title = titleInput.value;
  const resumeHTML = dropzone.innerHTML;

  if (!title) {
    alert("Please enter resume title");
    return;
  }

  const url = resumeId
    ? `http://localhost:5000/resume/update/${resumeId}`
    : "http://localhost:5000/save-resume";

  const response = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ title, resume: resumeHTML })
  });

  const result = await response.json();

  if (result.success) {
    alert("Resume saved!");
    if (result.link) alert("Link: " + result.link);
  } else {
    alert("Error saving resume");
  }
});
function selectTemplate(templateName, element) {
  const resume = document.getElementById("resume-preview");

  // change resume style
  resume.className = "preview " + templateName;

  // remove active state
  document.querySelectorAll(".template-card").forEach(card => {
    card.classList.remove("active");
  });

  // add active state
  element.classList.add("active");
}

