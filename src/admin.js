// Admin Panel for Project Management
class AdminPanel {
    constructor() {
        this.isAdmin = false;
        this.adminPassword = 'ibrohim2024';
        this.projects = this.loadProjects();
        this.init();
    }

    init() {
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', () => {
                this.setupAdmin();
            });
        } else {
            this.setupAdmin();
        }
    }

    setupAdmin() {
        const existingModal = document.getElementById('admin-modal');
        if (existingModal) {
            existingModal.remove();
        }
        
        this.createAdminButton();
        this.createAdminModal();
        this.bindEvents();
        console.log('Admin panel yuklandi');
    }

    createAdminButton() {
        const logoLink = document.querySelector('.logo a');
        if (logoLink) {
            let clickCount = 0;
            let clickTimer;
            
            logoLink.addEventListener('click', (e) => {
                e.preventDefault();
                
                clickCount++;
                
                if (clickCount === 1) {
                    clickTimer = setTimeout(() => {
                        clickCount = 0;
                    }, 5000);
                }
                
                if (clickCount === 5) {
                    clearTimeout(clickTimer);
                    clickCount = 0;
                    console.log('IA logo 5 marta bosildi - Admin panel ochildi!');
                    document.getElementById('admin-modal').style.display = 'block';
                }
                
                if (clickCount === 1) {
                    setTimeout(() => {
                        if (clickCount === 1) {
                            document.getElementById('home').scrollIntoView({ behavior: 'smooth' });
                        }
                    }, 300);
                }
            });
            
            console.log('IA logo admin button sifatida sozlandi');
        }
    }

    createAdminModal() {
        const modal = document.createElement('div');
        modal.id = 'admin-modal';
        modal.innerHTML = `
            <div class="admin-modal-content">
                <div class="admin-header">
                    <h2>Admin Panel</h2>
                    <span class="admin-close">&times;</span>
                </div>
                
                <div id="admin-login" class="admin-section">
                    <h3>Kirish</h3>
                    <input type="password" id="admin-password" placeholder="Parolni kiriting">
                    <button id="login-btn">Kirish</button>
                </div>

                <div id="admin-dashboard" class="admin-section" style="display: none;">
                    <div class="admin-tabs">
                        <button class="tab-btn active" data-tab="projects">Loyihalar</button>
                        <button class="tab-btn" data-tab="about">Men haqimda</button>
                        <button class="tab-btn" data-tab="skills">Konikmalar</button>
                        <button class="tab-btn" data-tab="add">Qoshish</button>
                    </div>

                    <div id="projects-tab" class="tab-content active">
                        <div id="admin-projects-list"></div>
                    </div>

                    <div id="about-tab" class="tab-content">
                        <form id="about-form">
                            <div class="form-group">
                                <label>Men haqimda matni:</label>
                                <textarea id="about-text" rows="5"></textarea>
                            </div>
                            <div class="form-buttons">
                                <button type="submit">Saqlash</button>
                            </div>
                        </form>
                    </div>

                    <div id="skills-tab" class="tab-content">
                        <form id="skills-form">
                            <div class="form-group">
                                <label>Konikmalar (vergul bilan ajrating):</label>
                                <textarea id="skills-text" rows="4"></textarea>
                            </div>
                            <div class="form-buttons">
                                <button type="submit">Saqlash</button>
                            </div>
                        </form>
                    </div>

                    <div id="add-tab" class="tab-content">
                        <form id="project-form">
                            <input type="hidden" id="edit-index" value="">
                            <div class="form-group">
                                <label>Loyiha nomi:</label>
                                <input type="text" id="project-name" required>
                            </div>
                            <div class="form-group">
                                <label>Tavsif:</label>
                                <textarea id="project-description" required></textarea>
                            </div>
                            <div class="form-group">
                                <label>Texnologiyalar:</label>
                                <input type="text" id="project-technologies" required>
                            </div>
                            <div class="form-group">
                                <label>Jonli havola:</label>
                                <input type="url" id="project-url" required>
                            </div>
                            <div class="form-buttons">
                                <button type="submit" id="save-btn">Saqlash</button>
                                <button type="button" id="cancel-btn">Bekor qilish</button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        `;

        const style = document.createElement('style');
        style.textContent = `
            #admin-modal {
                display: none;
                position: fixed;
                z-index: 10000;
                left: 0;
                top: 0;
                width: 100%;
                height: 100%;
                background-color: rgba(0,0,0,0.7);
                backdrop-filter: blur(5px);
            }

            .admin-modal-content {
                background: white;
                margin: 2% auto;
                padding: 0;
                border-radius: 16px;
                width: 95%;
                max-width: 900px;
                max-height: 90vh;
                overflow-y: auto;
                box-shadow: 0 25px 50px rgba(0, 0, 0, 0.25);
            }

            .admin-header {
                background: linear-gradient(135deg, #2563eb 0%, #1d4ed8 100%);
                color: white;
                padding: 25px 30px;
                border-radius: 16px 16px 0 0;
                display: flex;
                justify-content: space-between;
                align-items: center;
            }

            .admin-close {
                font-size: 32px;
                cursor: pointer;
                width: 40px;
                height: 40px;
                display: flex;
                align-items: center;
                justify-content: center;
                border-radius: 50%;
                background: rgba(255, 255, 255, 0.1);
            }

            .admin-section {
                padding: 30px;
            }

            .admin-tabs {
                display: flex;
                border-bottom: 2px solid #e5e7eb;
                margin-bottom: 30px;
                gap: 5px;
            }

            .tab-btn {
                padding: 12px 24px;
                border: none;
                background: none;
                cursor: pointer;
                border-radius: 8px 8px 0 0;
                font-weight: 500;
                color: #6b7280;
            }

            .tab-btn.active {
                background: #2563eb;
                color: white;
            }

            .tab-content {
                display: none;
            }

            .tab-content.active {
                display: block;
            }

            .form-group {
                margin-bottom: 20px;
            }

            .form-group label {
                display: block;
                margin-bottom: 8px;
                font-weight: 600;
                color: #374151;
            }

            .form-group input,
            .form-group textarea {
                width: 100%;
                padding: 12px 16px;
                border: 2px solid #e5e7eb;
                border-radius: 10px;
                font-size: 14px;
            }

            .form-buttons {
                display: flex;
                gap: 15px;
                margin-top: 30px;
            }

            .form-buttons button,
            #login-btn {
                padding: 12px 24px;
                border: none;
                border-radius: 10px;
                cursor: pointer;
                font-weight: 600;
                background: #2563eb;
                color: white;
            }

            .project-item {
                border: 2px solid #e5e7eb;
                border-radius: 12px;
                padding: 20px;
                margin-bottom: 15px;
                background: white;
            }

            .project-actions {
                margin-top: 15px;
                display: flex;
                gap: 10px;
            }

            .edit-btn, .delete-btn {
                padding: 8px 16px;
                border: none;
                border-radius: 8px;
                cursor: pointer;
                font-size: 12px;
                font-weight: 600;
            }

            .edit-btn {
                background: #f59e0b;
                color: white;
            }

            .delete-btn {
                background: #ef4444;
                color: white;
            }
        `;

        document.head.appendChild(style);
        document.body.appendChild(modal);
    }

    bindEvents() {
        document.addEventListener('click', (e) => {
            if (e.target && e.target.classList.contains('admin-close')) {
                this.closeModal();
            }
            if (e.target && e.target.id === 'admin-modal') {
                this.closeModal();
            }
            if (e.target && e.target.id === 'login-btn') {
                this.login();
            }
            if (e.target && e.target.classList.contains('tab-btn')) {
                this.switchTab(e.target.dataset.tab);
            }
            if (e.target && e.target.id === 'cancel-btn') {
                this.resetForm();
                this.switchTab('projects');
            }
        });

        document.addEventListener('keypress', (e) => {
            if (e.target && e.target.id === 'admin-password' && e.key === 'Enter') {
                this.login();
            }
        });

        document.addEventListener('submit', (e) => {
            if (e.target && e.target.id === 'project-form') {
                e.preventDefault();
                this.saveProject();
            }
            if (e.target && e.target.id === 'about-form') {
                e.preventDefault();
                this.saveAbout();
            }
            if (e.target && e.target.id === 'skills-form') {
                e.preventDefault();
                this.saveSkills();
            }
        });
    }

    login() {
        const passwordInput = document.getElementById('admin-password');
        if (!passwordInput) return;
        
        const password = passwordInput.value;
        if (password === this.adminPassword) {
            this.isAdmin = true;
            document.getElementById('admin-login').style.display = 'none';
            document.getElementById('admin-dashboard').style.display = 'block';
            this.loadProjectsList();
        } else {
            alert('Notogri parol!');
            passwordInput.value = '';
        }
    }

    switchTab(tabName) {
        document.querySelectorAll('.tab-btn').forEach(btn => {
            btn.classList.remove('active');
        });
        document.querySelector(`[data-tab="${tabName}"]`).classList.add('active');

        document.querySelectorAll('.tab-content').forEach(content => {
            content.classList.remove('active');
        });
        document.getElementById(`${tabName}-tab`).classList.add('active');

        if (tabName === 'projects') {
            this.loadProjectsList();
        } else if (tabName === 'about') {
            this.loadAboutData();
        } else if (tabName === 'skills') {
            this.loadSkillsData();
        }
    }

    loadProjectsList() {
        const container = document.getElementById('admin-projects-list');
        container.innerHTML = '';

        this.projects.forEach((project, index) => {
            const projectDiv = document.createElement('div');
            projectDiv.className = 'project-item';
            
            projectDiv.innerHTML = `
                <div class="project-info">
                    <h4>${project.name}</h4>
                    <p>${project.description.substring(0, 100)}...</p>
                    <small>Texnologiyalar: ${project.technologies.join(', ')}</small>
                </div>
            `;
            
            const actionsDiv = document.createElement('div');
            actionsDiv.className = 'project-actions';
            
            const editBtn = document.createElement('button');
            editBtn.className = 'edit-btn';
            editBtn.textContent = 'Tahrirlash';
            editBtn.onclick = () => this.editProject(index);
            
            const deleteBtn = document.createElement('button');
            deleteBtn.className = 'delete-btn';
            deleteBtn.textContent = 'Ochirish';
            deleteBtn.onclick = () => this.deleteProject(index);
            
            actionsDiv.appendChild(editBtn);
            actionsDiv.appendChild(deleteBtn);
            projectDiv.appendChild(actionsDiv);
            container.appendChild(projectDiv);
        });
    }

    editProject(index) {
        const project = this.projects[index];
        document.getElementById('edit-index').value = index;
        document.getElementById('project-name').value = project.name;
        document.getElementById('project-description').value = project.description;
        document.getElementById('project-technologies').value = project.technologies.join(', ');
        document.getElementById('project-url').value = project.liveUrl;
        
        this.switchTab('add');
        document.getElementById('save-btn').textContent = 'Yangilash';
    }

    deleteProject(index) {
        if (confirm('Loyihani ochirishga ishonchingiz komilmi?')) {
            this.projects.splice(index, 1);
            this.saveProjects();
            this.loadProjectsList();
            if (window.renderProjects) {
                window.renderProjects();
            }
        }
    }

    saveProject() {
        const editIndex = document.getElementById('edit-index').value;
        const project = {
            name: document.getElementById('project-name').value,
            description: document.getElementById('project-description').value,
            technologies: document.getElementById('project-technologies').value.split(',').map(t => t.trim()),
            liveUrl: document.getElementById('project-url').value
        };

        if (editIndex === '') {
            this.projects.push(project);
        } else {
            this.projects[parseInt(editIndex)] = project;
        }

        this.saveProjects();
        this.resetForm();
        this.switchTab('projects');
        
        if (window.renderProjects) {
            window.renderProjects();
        }
    }

    loadAboutData() {
        const aboutText = localStorage.getItem('portfolio-about') || 
            'Men moslashuvchan, foydalanuvchilarga qulay veb ilovalarni yaratish tajribasiga ega bolgan ishtiyoqli frontend dasturchiman.';
        
        const aboutTextarea = document.getElementById('about-text');
        if (aboutTextarea) {
            aboutTextarea.value = aboutText;
        }
    }

    loadSkillsData() {
        const skills = JSON.parse(localStorage.getItem('portfolio-skills') || 
            '["HTML", "CSS", "JavaScript", "React", "Git"]');
        
        const skillsTextarea = document.getElementById('skills-text');
        if (skillsTextarea) {
            skillsTextarea.value = skills.join(', ');
        }
    }

    saveAbout() {
        const aboutText = document.getElementById('about-text').value;
        localStorage.setItem('portfolio-about', aboutText);
        this.updateAboutSection(aboutText);
        alert('Men haqimda malumotlari saqlandi!');
    }

    saveSkills() {
        const skillsText = document.getElementById('skills-text').value;
        const skillsArray = skillsText.split(',').map(skill => skill.trim()).filter(skill => skill);
        localStorage.setItem('portfolio-skills', JSON.stringify(skillsArray));
        this.updateSkillsSection(skillsArray);
        alert('Konikmalar saqlandi!');
    }

    updateAboutSection(text) {
        const aboutP = document.querySelector('#about .about-content p');
        if (aboutP) {
            aboutP.textContent = text;
        }
    }

    updateSkillsSection(skills) {
        const skillsList = document.querySelector('.skills-list');
        if (skillsList) {
            skillsList.innerHTML = skills.map(skill => 
                `<span class="skill">${skill}</span>`
            ).join('');
        }
    }

    resetForm() {
        document.getElementById('project-form').reset();
        document.getElementById('edit-index').value = '';
        document.getElementById('save-btn').textContent = 'Saqlash';
    }

    saveProjects() {
        localStorage.setItem('portfolio-projects', JSON.stringify(this.projects));
    }

    loadProjects() {
        const saved = localStorage.getItem('portfolio-projects');
        if (saved) {
            return JSON.parse(saved);
        }
        return [
            {
                name: "Elektron Tijorat Veb-sayti",
                description: "Savatcha funksiyasi, mahsulotlarni filtrlash va zamonaviy UI dizayni bilan toliq moslashuvchan elektron tijorat platformasi.",
                technologies: ["HTML", "CSS", "JavaScript", "Local Storage"],
                liveUrl: "https://example-ecommerce.vercel.app"
            },
            {
                name: "Vazifalarni Boshqarish Ilovasi",
                description: "Kundalik vazifalarni boshqarish uchun samaradorlik ilovasi - sudrab tashlash funksiyasi, kategoriyalar va jarayon kuzatuvi bilan.",
                technologies: ["HTML", "CSS", "JavaScript", "Drag & Drop API"],
                liveUrl: "https://example-taskmanager.vercel.app"
            }
        ];
    }

    closeModal() {
        document.getElementById('admin-modal').style.display = 'none';
        document.getElementById('admin-login').style.display = 'block';
        document.getElementById('admin-dashboard').style.display = 'none';
        document.getElementById('admin-password').value = '';
        this.isAdmin = false;
    }

    getProjects() {
        return this.projects;
    }

    toggleAdminButton() {
        console.log('IA logo admin button sifatida ishlaydi');
    }
}

export { AdminPanel };