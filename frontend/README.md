# Resume Builder - Dual Mode Web Application

A complete resume builder application with **TWO building methods**: Template-based forms and Drag-and-Drop interface. Built with vanilla HTML, CSS, and JavaScript.

## 🌟 Unique Features

### 🎨 TWO Ways to Build Your Resume

#### 1. **Template Builder** (Structured Forms)
- Fill in organized form fields
- Choose from 4 professional templates
- Perfect for beginners
- Live preview as you type

#### 2. **Drag & Drop Builder** (Flexible Design)
- Drag sections from sidebar
- Arrange sections in any order
- Customize freely
- Perfect for advanced users

## ✨ Complete Feature List

### ✅ Template-Based Builder
- **4 Professional Templates**: Classic, Modern, Minimal, and ATS-Friendly
- **Structured Forms**: Easy-to-fill input fields
- **Multiple Sections**:
  - Personal Information
  - Professional Summary
  - Education (multiple entries)
  - Work Experience (multiple positions)
  - Skills
  - Projects
  - Certifications
- **Live Preview**: See changes in real-time
- **Form Validation**: Ensures completeness

### ✅ Drag & Drop Builder
- **12 Draggable Sections**:
  - Personal Info
  - Education
  - Skills
  - Projects
  - Experience
  - Work Experience
  - Achievements
  - Certifications
  - Leadership
  - Extra Curricular Activities
  - Volunteer Experience
  - Internships
- **Flexible Ordering**: Drag sections to rearrange
- **Inline Editing**: Click to edit content directly
- **Section Controls**: Move up/down, delete
- **Template Selection**: Choose visual style
- **Prevent Duplicates**: Each section can only be added once

### ✅ Universal Features (Both Builders)
- 📥 **PDF Download** - Export to professional PDF
- 💾 **Save & Edit** - All resumes saved to localStorage
- 🔗 **Shareable Links** - Generate URLs to share
- 📊 **Profile Dashboard** - Manage all your resumes
- 👁️ **Preview Mode** - View before download
- 📋 **Duplicate Resumes** - Copy and modify existing resumes
- 🗑️ **Delete Resumes** - Remove unwanted versions

## 📁 Project Structure

```
resume-builder/
├── index.html              # Homepage - Choose builder method
├── templates.html          # Template selection page
├── editor.html             # Template-based form editor
├── builder.html            # Drag & drop builder
├── profile.html            # Dashboard to view all resumes
├── view.html               # Public view for template resumes
├── view-builder.html       # Public view for drag-drop resumes
├── demo-data.html          # Load sample data
├── css/
│   ├── styles.css          # Global styles
│   ├── editor.css          # Template editor styles
│   ├── builder.css         # Drag-drop builder styles
│   └── profile.css         # Profile page styles
├── js/
│   ├── main.js             # Homepage functionality
│   ├── editor.js           # Template editor logic
│   ├── builder.js          # Drag-drop builder logic
│   ├── profile.js          # Profile/dashboard (supports both types)
│   └── templates.js        # Resume template generators
├── images/                 # Template preview images
└── README.md               # This file
```

## 🚀 How to Use

### Getting Started

1. Open `index.html` in your browser
2. Choose your preferred building method:
   - **Template Builder** - Structured and easy
   - **Drag & Drop Builder** - Flexible and customizable

### Method 1: Template Builder

1. Click "Choose Templates" on homepage
2. Select one of 4 professional templates
3. Fill in all sections via form fields
4. Add multiple entries for education, experience, etc.
5. See live preview on the right
6. Click "Save Resume"
7. Download as PDF or share link

### Method 2: Drag & Drop Builder

1. Click "Start Building" on homepage
2. Drag sections from left sidebar to center canvas
3. Drop sections in your preferred order
4. Click section titles and content to edit
5. Use ▲ ▼ buttons to reorder sections
6. Use ✖ button to remove sections
7. Select a template style from right panel
8. Enter resume title at top
9. Click "Save Resume"
10. Download as PDF or share link

### Managing Your Resumes

- Go to **"My Resumes"** to see all saved resumes
- Both builder types appear together
- Badges show which builder was used
- **View** - Preview in modal
- **Edit** - Opens in appropriate builder
- **Copy** - Duplicate to create variations
- **Delete** - Remove permanently

## 🎨 Available Templates

All 4 templates work with BOTH builders:

### 1. Classic Template
Traditional and professional design with clean sections.
**Best for**: Corporate jobs, traditional industries

### 2. Modern Template
Contemporary design with gradient header and modern styling.
**Best for**: Tech jobs, creative industries, startups

### 3. Minimal Template
Clean two-column layout with emphasis on content.
**Best for**: Design roles, minimalist approach

### 4. ATS Friendly Template
Optimized for Applicant Tracking Systems with simple formatting.
**Best for**: Online job applications, large corporations

## 🔄 Complete Workflow

### Template Builder Workflow:
```
Homepage → Choose Template → Fill Forms → Live Preview → Save → Download/Share
```

### Drag & Drop Workflow:
```
Homepage → Drag Sections → Drop & Arrange → Edit Content → Choose Style → Save → Download/Share
```

### Profile Management:
```
Profile Page → View All Resumes → Edit/Copy/Delete → Download → Share
```

## 💾 Data Storage

- **Local Storage**: All resumes stored in browser localStorage
- **No Backend**: Works completely offline
- **No Account**: No login or signup required
- **Privacy First**: Data never leaves your device
- **Cross-Builder**: Both builder types save to same storage
- **Unified Dashboard**: Manage all resumes in one place

## 🛠️ Technologies Used

- **HTML5**: Structure and semantic markup
- **CSS3**: Modern styling (Grid, Flexbox, animations)
- **JavaScript (ES6+)**: All functionality and interactivity
- **html2pdf.js**: PDF generation (loaded via CDN)
- **localStorage API**: Client-side data persistence
- **Drag and Drop API**: Native HTML5 drag-drop

**No frameworks. No build process. Pure vanilla web technologies!**

## 🌐 Browser Compatibility

Works on all modern browsers:
- ✅ Chrome/Edge (Recommended)
- ✅ Firefox
- ✅ Safari
- ✅ Opera

## 📝 Pro Tips

### Choosing the Right Builder

**Use Template Builder if you:**
- Want structured guidance
- Prefer filling in forms
- Are new to resume writing
- Want a standard layout

**Use Drag & Drop Builder if you:**
- Want complete control
- Like to customize freely
- Have a specific section order in mind
- Enjoy hands-on editing

### Best Practices

1. **Create Multiple Versions**: Use different builders for different jobs
2. **Use Copy Feature**: Duplicate and modify for variations
3. **Template Selection**: ATS for online applications, Modern/Classic for emails
4. **Be Concise**: Keep descriptions clear and impactful
5. **Proofread**: Check for errors before downloading
6. **Save Often**: Click save button periodically
7. **Test Both Builders**: Try each to see which you prefer

## 🎯 Key Differences

| Feature | Template Builder | Drag & Drop Builder |
|---------|-----------------|---------------------|
| Interface | Forms | Visual Canvas |
| Learning Curve | Easy | Moderate |
| Customization | Structured | Flexible |
| Section Order | Pre-defined | Fully customizable |
| Best For | Beginners | Advanced users |
| Preview | Split-screen | Same view |

## 🐛 Troubleshooting

**Resume not saving?**
- Enter required fields (name/title)
- Check browser localStorage is enabled
- Try a different browser

**Drag & drop not working?**
- Make sure you're dragging from left sidebar
- Drop inside the white canvas area
- Each section can only be added once

**PDF not downloading?**
- Check browser download settings
- Disable pop-up blockers
- Ensure sufficient disk space

**Shared link not working?**
- Link only works if resume is in sender's browser
- For permanent sharing, use PDF download instead

## 📄 License

Free to use for personal and commercial projects.

## 🙏 Credits

- Template designs inspired by professional resume best practices
- Drag-and-drop interface for maximum flexibility
- Built with ❤️ using vanilla JavaScript

---

**Version**: 2.0 (Dual Builder Edition)  
**Last Updated**: 2026

Enjoy building your perfect resume! 🎉
