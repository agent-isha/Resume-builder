// Resume Template Generators
const templates = {
    classic: function(data) {
        return `
            <div class="resume-classic" style="font-family: Georgia, serif; max-width: 850px; margin: 0 auto; padding: 40px; background: white;">
                <div style="text-align: center; margin-bottom: 30px;">
                    <h1 style="font-size: 2.5rem; margin-bottom: 5px; color: #2c3e50;">${data.fullName || 'Your Name'}</h1>
                    <p style="font-size: 1.2rem; color: #7f8c8d; margin-bottom: 10px;">${data.jobTitle || 'Job Title'}</p>
                    <div style="font-size: 0.9rem; color: #555;">
                        ${data.phone ? data.phone + ' | ' : ''}
                        ${data.location ? data.location + ' | ' : ''}
                        ${data.email ? data.email + ' | ' : ''}
                        ${data.linkedin ? data.linkedin + ' | ' : ''}
                        ${data.portfolio || ''}
                    </div>
                </div>
                <hr style="border: none; border-top: 2px solid #ddd; margin: 20px 0;">

                ${data.summary ? `
                <div style="margin-bottom: 30px;">
                    <h2 style="font-size: 1.3rem; color: #2c3e50; border-bottom: 2px solid #3498db; padding-bottom: 5px; margin-bottom: 15px;">PROFESSIONAL SUMMARY</h2>
                    <p style="line-height: 1.8; color: #555;">${data.summary}</p>
                </div>
                ` : ''}

                ${data.education && data.education.length > 0 ? `
                <div style="margin-bottom: 30px;">
                    <h2 style="font-size: 1.3rem; color: #2c3e50; border-bottom: 2px solid #3498db; padding-bottom: 5px; margin-bottom: 15px;">EDUCATION</h2>
                    ${data.education.map(edu => `
                        <div style="margin-bottom: 15px;">
                            <div style="display: flex; justify-content: space-between;">
                                <strong style="font-size: 1.1rem;">${edu.degree || ''} ${edu.major ? '| ' + edu.major : ''}</strong>
                                <span style="color: #7f8c8d;">${edu.year || ''}</span>
                            </div>
                            <div style="color: #7f8c8d;">${edu.university || ''}</div>
                            ${edu.gpa ? `<div style="color: #555;">GPA: ${edu.gpa}</div>` : ''}
                        </div>
                    `).join('')}
                </div>
                ` : ''}

                ${data.experience && data.experience.length > 0 ? `
                <div style="margin-bottom: 30px;">
                    <h2 style="font-size: 1.3rem; color: #2c3e50; border-bottom: 2px solid #3498db; padding-bottom: 5px; margin-bottom: 15px;">EXPERIENCE</h2>
                    ${data.experience.map(exp => `
                        <div style="margin-bottom: 20px;">
                            <div style="display: flex; justify-content: space-between;">
                                <strong style="font-size: 1.1rem;">${exp.title || ''}</strong>
                                <span style="color: #7f8c8d;">${exp.startDate || ''} – ${exp.endDate || ''}</span>
                            </div>
                            <div style="color: #7f8c8d; margin-bottom: 8px;">${exp.company || ''} | ${exp.location || ''}</div>
                            ${exp.description ? `<p style="line-height: 1.6; color: #555; white-space: pre-line;">${exp.description}</p>` : ''}
                        </div>
                    `).join('')}
                </div>
                ` : ''}

                ${data.skills ? `
                <div style="margin-bottom: 30px;">
                    <h2 style="font-size: 1.3rem; color: #2c3e50; border-bottom: 2px solid #3498db; padding-bottom: 5px; margin-bottom: 15px;">SKILLS</h2>
                    <p style="line-height: 1.8; color: #555;">${data.skills}</p>
                </div>
                ` : ''}

                ${data.projects && data.projects.length > 0 ? `
                <div style="margin-bottom: 30px;">
                    <h2 style="font-size: 1.3rem; color: #2c3e50; border-bottom: 2px solid #3498db; padding-bottom: 5px; margin-bottom: 15px;">PROJECTS</h2>
                    ${data.projects.map(proj => `
                        <div style="margin-bottom: 15px;">
                            <strong style="font-size: 1.1rem;">${proj.name || ''}</strong> ${proj.technologies ? `<span style="color: #7f8c8d;">| ${proj.technologies}</span>` : ''}
                            ${proj.description ? `<p style="line-height: 1.6; color: #555; margin-top: 5px;">${proj.description}</p>` : ''}
                        </div>
                    `).join('')}
                </div>
                ` : ''}

                ${data.certifications && data.certifications.length > 0 ? `
                <div style="margin-bottom: 30px;">
                    <h2 style="font-size: 1.3rem; color: #2c3e50; border-bottom: 2px solid #3498db; padding-bottom: 5px; margin-bottom: 15px;">CERTIFICATIONS</h2>
                    ${data.certifications.map(cert => `
                        <div style="margin-bottom: 10px;">
                            <strong>${cert.name || ''}</strong> ${cert.issuer ? `<span style="color: #7f8c8d;">| ${cert.issuer}</span>` : ''} ${cert.year ? `<span style="color: #7f8c8d;">| ${cert.year}</span>` : ''}
                        </div>
                    `).join('')}
                </div>
                ` : ''}
            </div>
        `;
    },

    modern: function(data) {
        return `
            <div class="resume-modern" style="font-family: 'Segoe UI', Tahoma, sans-serif; max-width: 850px; margin: 0 auto; background: white;">
                <div style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; padding: 40px; text-align: center; position: relative;">
                    ${data.photo ? `
                    <div style="margin-bottom: 20px;">
                        <img src="${data.photo}" style="width: 120px; height: 120px; border-radius: 50%; border: 4px solid white; object-fit: cover; box-shadow: 0 4px 15px rgba(0,0,0,0.3);">
                    </div>
                    ` : ''}
                    <h1 style="font-size: 2.5rem; margin-bottom: 10px; font-weight: 700;">${data.fullName || 'Your Name'}</h1>
                    <p style="font-size: 1.3rem; margin-bottom: 15px; opacity: 0.9;">${data.jobTitle || 'Job Title'}</p>
                    <div style="font-size: 0.95rem; opacity: 0.9;">
                        ${data.phone ? data.phone + ' • ' : ''}
                        ${data.email ? data.email + ' • ' : ''}
                        ${data.location || ''}
                    </div>
                    ${data.linkedin || data.portfolio ? `
                    <div style="margin-top: 10px; font-size: 0.9rem;">
                        ${data.linkedin ? data.linkedin + ' • ' : ''}
                        ${data.portfolio || ''}
                    </div>
                    ` : ''}
                </div>

                <div style="padding: 40px;">
                    ${data.summary ? `
                    <div style="margin-bottom: 30px;">
                        <h2 style="font-size: 1.4rem; color: #667eea; margin-bottom: 15px; font-weight: 600;">SUMMARY</h2>
                        <p style="line-height: 1.8; color: #444;">${data.summary}</p>
                    </div>
                    ` : ''}

                    ${data.experience && data.experience.length > 0 ? `
                    <div style="margin-bottom: 30px;">
                        <h2 style="font-size: 1.4rem; color: #667eea; margin-bottom: 15px; font-weight: 600;">WORK EXPERIENCE</h2>
                        ${data.experience.map(exp => `
                            <div style="margin-bottom: 25px; padding-left: 15px; border-left: 3px solid #667eea;">
                                <div style="display: flex; justify-content: space-between; margin-bottom: 5px;">
                                    <strong style="font-size: 1.15rem; color: #333;">${exp.title || ''}</strong>
                                    <span style="color: #888; font-size: 0.9rem;">${exp.startDate || ''} – ${exp.endDate || ''}</span>
                                </div>
                                <div style="color: #667eea; font-weight: 600; margin-bottom: 10px;">${exp.company || ''} • ${exp.location || ''}</div>
                                ${exp.description ? `<p style="line-height: 1.7; color: #555; white-space: pre-line;">${exp.description}</p>` : ''}
                            </div>
                        `).join('')}
                    </div>
                    ` : ''}

                    ${data.education && data.education.length > 0 ? `
                    <div style="margin-bottom: 30px;">
                        <h2 style="font-size: 1.4rem; color: #667eea; margin-bottom: 15px; font-weight: 600;">EDUCATION</h2>
                        ${data.education.map(edu => `
                            <div style="margin-bottom: 15px; padding-left: 15px; border-left: 3px solid #667eea;">
                                <div style="display: flex; justify-content: space-between;">
                                    <strong style="font-size: 1.1rem; color: #333;">${edu.degree || ''} ${edu.major ? 'in ' + edu.major : ''}</strong>
                                    <span style="color: #888;">${edu.year || ''}</span>
                                </div>
                                <div style="color: #667eea;">${edu.university || ''}</div>
                                ${edu.gpa ? `<div style="color: #666; margin-top: 5px;">GPA: ${edu.gpa}</div>` : ''}
                            </div>
                        `).join('')}
                    </div>
                    ` : ''}

                    ${data.skills ? `
                    <div style="margin-bottom: 30px;">
                        <h2 style="font-size: 1.4rem; color: #667eea; margin-bottom: 15px; font-weight: 600;">SKILLS</h2>
                        <div style="display: flex; flex-wrap: wrap; gap: 10px;">
                            ${data.skills.split(',').map(skill => `
                                <span style="background: #f0f4ff; color: #667eea; padding: 8px 16px; border-radius: 20px; font-size: 0.9rem; font-weight: 500;">${skill.trim()}</span>
                            `).join('')}
                        </div>
                    </div>
                    ` : ''}

                    ${data.projects && data.projects.length > 0 ? `
                    <div style="margin-bottom: 30px;">
                        <h2 style="font-size: 1.4rem; color: #667eea; margin-bottom: 15px; font-weight: 600;">PROJECTS</h2>
                        ${data.projects.map(proj => `
                            <div style="margin-bottom: 20px; padding-left: 15px; border-left: 3px solid #667eea;">
                                <strong style="font-size: 1.1rem; color: #333;">${proj.name || ''}</strong>
                                ${proj.technologies ? `<span style="color: #888; font-size: 0.9rem;"> • ${proj.technologies}</span>` : ''}
                                ${proj.description ? `<p style="line-height: 1.7; color: #555; margin-top: 8px;">${proj.description}</p>` : ''}
                            </div>
                        `).join('')}
                    </div>
                    ` : ''}

                    ${data.certifications && data.certifications.length > 0 ? `
                    <div style="margin-bottom: 30px;">
                        <h2 style="font-size: 1.4rem; color: #667eea; margin-bottom: 15px; font-weight: 600;">CERTIFICATIONS</h2>
                        ${data.certifications.map(cert => `
                            <div style="margin-bottom: 12px;">
                                <strong style="color: #333;">${cert.name || ''}</strong>
                                ${cert.issuer ? `<span style="color: #888;"> • ${cert.issuer}</span>` : ''}
                                ${cert.year ? `<span style="color: #888;"> • ${cert.year}</span>` : ''}
                            </div>
                        `).join('')}
                    </div>
                    ` : ''}
                </div>
            </div>
        `;
    },

    minimal: function(data) {
        return `
            <div class="resume-minimal" style="font-family: 'Helvetica Neue', Arial, sans-serif; max-width: 850px; margin: 0 auto; padding: 50px; background: white; color: #2c3e50;">
                <div style="margin-bottom: 40px;">
                    <h1 style="font-size: 3rem; font-weight: 300; margin-bottom: 5px; letter-spacing: -1px;">${data.fullName || 'Your Name'}</h1>
                    <p style="font-size: 1.1rem; color: #7f8c8d; font-weight: 300;">${data.jobTitle || 'Job Title'}</p>
                </div>

                <div style="display: grid; grid-template-columns: 1fr 2fr; gap: 40px; font-size: 0.95rem;">
                    <!-- Left Column -->
                    <div>
                        ${data.photo ? `
                        <div style="margin-bottom: 30px; text-align: center;">
                            <img src="${data.photo}" style="width: 150px; height: 150px; border-radius: 8px; object-fit: cover; border: 2px solid #e0e0e0;">
                        </div>
                        ` : ''}
                        <div style="margin-bottom: 30px;">
                            <h3 style="font-size: 0.85rem; text-transform: uppercase; letter-spacing: 2px; margin-bottom: 15px; font-weight: 600;">CONTACT</h3>
                            ${data.phone ? `<div style="margin-bottom: 8px; line-height: 1.6;">${data.phone}</div>` : ''}
                            ${data.email ? `<div style="margin-bottom: 8px; line-height: 1.6;">${data.email}</div>` : ''}
                            ${data.location ? `<div style="margin-bottom: 8px; line-height: 1.6;">${data.location}</div>` : ''}
                            ${data.linkedin ? `<div style="margin-bottom: 8px; line-height: 1.6; word-break: break-all;">${data.linkedin}</div>` : ''}
                            ${data.portfolio ? `<div style="line-height: 1.6; word-break: break-all;">${data.portfolio}</div>` : ''}
                        </div>

                        ${data.skills ? `
                        <div style="margin-bottom: 30px;">
                            <h3 style="font-size: 0.85rem; text-transform: uppercase; letter-spacing: 2px; margin-bottom: 15px; font-weight: 600;">SKILLS</h3>
                            ${data.skills.split(',').map(skill => `
                                <div style="margin-bottom: 8px; line-height: 1.6;">${skill.trim()}</div>
                            `).join('')}
                        </div>
                        ` : ''}

                        ${data.certifications && data.certifications.length > 0 ? `
                        <div style="margin-bottom: 30px;">
                            <h3 style="font-size: 0.85rem; text-transform: uppercase; letter-spacing: 2px; margin-bottom: 15px; font-weight: 600;">CERTIFICATIONS</h3>
                            ${data.certifications.map(cert => `
                                <div style="margin-bottom: 12px; line-height: 1.6;">
                                    <strong>${cert.name || ''}</strong><br>
                                    <span style="color: #7f8c8d; font-size: 0.9rem;">${cert.issuer || ''} ${cert.year ? '(' + cert.year + ')' : ''}</span>
                                </div>
                            `).join('')}
                        </div>
                        ` : ''}
                    </div>

                    <!-- Right Column -->
                    <div>
                        ${data.summary ? `
                        <div style="margin-bottom: 30px;">
                            <h3 style="font-size: 0.85rem; text-transform: uppercase; letter-spacing: 2px; margin-bottom: 15px; font-weight: 600;">PROFILE</h3>
                            <p style="line-height: 1.8; color: #555;">${data.summary}</p>
                        </div>
                        ` : ''}

                        ${data.experience && data.experience.length > 0 ? `
                        <div style="margin-bottom: 30px;">
                            <h3 style="font-size: 0.85rem; text-transform: uppercase; letter-spacing: 2px; margin-bottom: 15px; font-weight: 600;">EXPERIENCE</h3>
                            ${data.experience.map(exp => `
                                <div style="margin-bottom: 25px;">
                                    <div style="display: flex; justify-content: space-between; margin-bottom: 5px;">
                                        <strong style="font-size: 1.05rem;">${exp.title || ''}</strong>
                                        <span style="color: #7f8c8d; font-size: 0.9rem;">${exp.startDate || ''} – ${exp.endDate || ''}</span>
                                    </div>
                                    <div style="color: #7f8c8d; margin-bottom: 10px; font-size: 0.95rem;">${exp.company || ''} • ${exp.location || ''}</div>
                                    ${exp.description ? `<p style="line-height: 1.7; color: #555; white-space: pre-line;">${exp.description}</p>` : ''}
                                </div>
                            `).join('')}
                        </div>
                        ` : ''}

                        ${data.education && data.education.length > 0 ? `
                        <div style="margin-bottom: 30px;">
                            <h3 style="font-size: 0.85rem; text-transform: uppercase; letter-spacing: 2px; margin-bottom: 15px; font-weight: 600;">EDUCATION</h3>
                            ${data.education.map(edu => `
                                <div style="margin-bottom: 15px;">
                                    <div style="display: flex; justify-content: space-between;">
                                        <strong style="font-size: 1.05rem;">${edu.degree || ''} ${edu.major ? '| ' + edu.major : ''}</strong>
                                        <span style="color: #7f8c8d;">${edu.year || ''}</span>
                                    </div>
                                    <div style="color: #7f8c8d; font-size: 0.95rem;">${edu.university || ''}</div>
                                    ${edu.gpa ? `<div style="color: #666; margin-top: 3px; font-size: 0.9rem;">GPA: ${edu.gpa}</div>` : ''}
                                </div>
                            `).join('')}
                        </div>
                        ` : ''}

                        ${data.projects && data.projects.length > 0 ? `
                        <div style="margin-bottom: 30px;">
                            <h3 style="font-size: 0.85rem; text-transform: uppercase; letter-spacing: 2px; margin-bottom: 15px; font-weight: 600;">PROJECTS</h3>
                            ${data.projects.map(proj => `
                                <div style="margin-bottom: 20px;">
                                    <strong style="font-size: 1.05rem;">${proj.name || ''}</strong>
                                    ${proj.technologies ? `<span style="color: #7f8c8d; font-size: 0.9rem;"> • ${proj.technologies}</span>` : ''}
                                    ${proj.description ? `<p style="line-height: 1.7; color: #555; margin-top: 8px;">${proj.description}</p>` : ''}
                                </div>
                            `).join('')}
                        </div>
                        ` : ''}
                    </div>
                </div>
            </div>
        `;
    },

    ats: function(data) {
        return `
            <div class="resume-ats" style="font-family: Arial, sans-serif; max-width: 850px; margin: 0 auto; padding: 40px; background: white; color: #333; line-height: 1.6;">
                <div style="text-align: center; margin-bottom: 25px;">
                    <h1 style="font-size: 2rem; margin-bottom: 5px; text-transform: uppercase; letter-spacing: 1px;">${data.fullName || 'FULL NAME'}</h1>
                    <p style="font-size: 1rem; margin-bottom: 10px; text-transform: uppercase; color: #666;">${data.jobTitle || 'TARGET JOB TITLE'}</p>
                </div>

                <div style="text-align: center; font-size: 0.9rem; margin-bottom: 25px; padding-bottom: 15px; border-bottom: 2px solid #333;">
                    ${data.phone ? data.phone + ' | ' : ''}
                    ${data.location ? data.location + ' | ' : ''}
                    ${data.email ? data.email + ' | ' : ''}
                    ${data.linkedin ? data.linkedin + ' | ' : ''}
                    ${data.portfolio || ''}
                </div>

                ${data.summary ? `
                <div style="margin-bottom: 25px;">
                    <h2 style="font-size: 1.1rem; margin-bottom: 10px; text-transform: uppercase; border-bottom: 2px solid #333; padding-bottom: 5px;">PROFESSIONAL SUMMARY</h2>
                    <p style="line-height: 1.6;">${data.summary}</p>
                </div>
                ` : ''}

                ${data.education && data.education.length > 0 ? `
                <div style="margin-bottom: 25px;">
                    <h2 style="font-size: 1.1rem; margin-bottom: 10px; text-transform: uppercase; border-bottom: 2px solid #333; padding-bottom: 5px;">EDUCATION</h2>
                    ${data.education.map(edu => `
                        <div style="margin-bottom: 12px;">
                            <strong>${edu.degree || ''} ${edu.major ? '| ' + edu.major : ''}, ${edu.university || ''} | ${edu.year || ''}</strong>
                            ${edu.gpa ? `<div>GPA: ${edu.gpa}</div>` : ''}
                        </div>
                    `).join('')}
                </div>
                ` : ''}

                ${data.experience && data.experience.length > 0 ? `
                <div style="margin-bottom: 25px;">
                    <h2 style="font-size: 1.1rem; margin-bottom: 10px; text-transform: uppercase; border-bottom: 2px solid #333; padding-bottom: 5px;">EXPERIENCE</h2>
                    ${data.experience.map(exp => `
                        <div style="margin-bottom: 20px;">
                            <div><strong>${exp.title || ''}</strong></div>
                            <div>${exp.company || ''} | ${exp.location || ''} | ${exp.startDate || ''} – ${exp.endDate || ''}</div>
                            ${exp.description ? `<div style="margin-top: 8px; white-space: pre-line;">${exp.description}</div>` : ''}
                        </div>
                    `).join('')}
                </div>
                ` : ''}

                ${data.skills ? `
                <div style="margin-bottom: 25px;">
                    <h2 style="font-size: 1.1rem; margin-bottom: 10px; text-transform: uppercase; border-bottom: 2px solid #333; padding-bottom: 5px;">SKILLS</h2>
                    <p>${data.skills}</p>
                </div>
                ` : ''}

                ${data.certifications && data.certifications.length > 0 ? `
                <div style="margin-bottom: 25px;">
                    <h2 style="font-size: 1.1rem; margin-bottom: 10px; text-transform: uppercase; border-bottom: 2px solid #333; padding-bottom: 5px;">CERTIFICATIONS</h2>
                    ${data.certifications.map(cert => `
                        <div style="margin-bottom: 8px;">
                            ${cert.name || ''} | ${cert.issuer || ''} | ${cert.year || ''}
                        </div>
                    `).join('')}
                </div>
                ` : ''}

                ${data.projects && data.projects.length > 0 ? `
                <div style="margin-bottom: 25px;">
                    <h2 style="font-size: 1.1rem; margin-bottom: 10px; text-transform: uppercase; border-bottom: 2px solid #333; padding-bottom: 5px;">PROJECTS</h2>
                    ${data.projects.map(proj => `
                        <div style="margin-bottom: 15px;">
                            <strong>${proj.name || ''}</strong> ${proj.technologies ? '| ' + proj.technologies : ''}
                            ${proj.description ? `<div style="margin-top: 5px;">${proj.description}</div>` : ''}
                        </div>
                    `).join('')}
                </div>
                ` : ''}
            </div>
        `;
    }
};

// Generate resume HTML based on template and data
function generateResume(templateName, data) {
    const template = templates[templateName] || templates.classic;
    return template(data);
}
