// Template selection from homepage
function selectTemplate(templateName) {
    // Save selected template to sessionStorage
    sessionStorage.setItem('selectedTemplate', templateName);
    
    // Redirect to editor
    window.location.href = 'editor.html';
}
