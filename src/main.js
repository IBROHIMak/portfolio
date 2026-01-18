import './style.css'
import { AdminPanel } from './admin.js'

// Admin panel yaratish
let adminPanel;

// Loyihalar ma'lumotlari - endi admin panel orqali boshqariladi
let projects = [];

// Loading screen management
function hideLoadingScreen() {
    const loadingScreen = document.getElementById('loading-screen');
    if (loadingScreen) {
        setTimeout(() => {
            loadingScreen.classList.add('hidden');
            setTimeout(() => {
                loadingScreen.remove();
            }, 500);
        }, 1500); // Show loading for 1.5 seconds minimum
    }
}

// PWA Service Worker Registration
function registerServiceWorker() {
    if ('serviceWorker' in navigator) {
        window.addEventListener('load', () => {
            navigator.serviceWorker.register('/sw.js')
                .then((registration) => {
                    console.log('SW registered: ', registration);
                })
                .catch((registrationError) => {
                    console.log('SW registration failed: ', registrationError);
                });
        });
    }
}

// Analytics tracking
function trackPageView() {
    if (typeof gtag !== 'undefined') {
        gtag('config', 'GA_MEASUREMENT_ID', {
            page_title: document.title,
            page_location: window.location.href
        });
    }
}

function trackEvent(action, category, label) {
    if (typeof gtag !== 'undefined') {
        gtag('event', action, {
            event_category: category,
            event_label: label
        });
    }
}

// Loyihalar ma'lumotlari - endi admin panel orqali boshqariladi
function loadProjectsFromAdmin() {
    if (adminPanel) {
        projects = adminPanel.getProjects();
    }
}

// DOM Elements
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');
const projectsGrid = document.getElementById('projects-grid');

// Mobile Navigation Toggle
function toggleMobileNav() {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
}

// Close mobile nav when clicking on a link
function closeMobileNav() {
    hamburger.classList.remove('active');
    navMenu.classList.remove('active');
}

// Create project card HTML
function createProjectCard(project) {
    return `
        <div class="project-card" onclick="openProject('${project.liveUrl}')">
            <h3>${project.name}</h3>
            <p>${project.description}</p>
            <div class="project-technologies">
                ${project.technologies.map(tech => `<span class="tech-tag">${tech}</span>`).join('')}
            </div>
            <a href="${project.liveUrl}" target="_blank" class="project-link" onclick="event.stopPropagation()">
                Jonli Loyihani Ko'rish →
            </a>
        </div>
    `;
}

// Open project in new tab
function openProject(url) {
    // Track project click
    trackEvent('click', 'project', url);
    window.open(url, '_blank');
}

// Render projects
function renderProjects() {
    loadProjectsFromAdmin();
    if (projectsGrid) {
        projectsGrid.innerHTML = projects.map(project => createProjectCard(project)).join('');
    }
}

// Global renderProjects funksiyasi admin panel uchun
window.renderProjects = renderProjects;

// Saqlangan kontentni yuklash
function loadSavedContent() {
    // About ma'lumotini yuklash
    const savedAbout = localStorage.getItem('portfolio-about');
    if (savedAbout) {
        const aboutP = document.querySelector('#about .about-content p');
        if (aboutP) {
            aboutP.textContent = savedAbout;
        }
    }
    
    // Skills ma'lumotini yuklash
    const savedSkills = localStorage.getItem('portfolio-skills');
    if (savedSkills) {
        const skills = JSON.parse(savedSkills);
        const skillsList = document.querySelector('.skills-list');
        if (skillsList) {
            skillsList.innerHTML = skills.map(skill => 
                `<span class="skill">${skill}</span>`
            ).join('');
        }
    }
}

// Smooth scrolling for navigation links
function initSmoothScrolling() {
    const navLinks = document.querySelectorAll('nav a[href^="#"]');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            closeMobileNav();
            
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                const offsetTop = targetSection.offsetTop - 70; // Account for fixed header
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// Initialize the application
function init() {
    // Hide loading screen
    hideLoadingScreen();
    
    // Register service worker for PWA
    registerServiceWorker();
    
    // Track page view
    trackPageView();
    
    // Load saved content
    loadSavedContent();
    
    // Render projects
    renderProjects();
    
    // Initialize smooth scrolling
    initSmoothScrolling();
    
    // Admin panel yaratish - faqat bir marta
    if (!window.adminPanel) {
        setTimeout(() => {
            adminPanel = new AdminPanel();
            window.adminPanel = adminPanel;
            console.log('Admin panel ishga tushdi');
        }, 500);
    }
    
    // Mobile navigation event listeners
    if (hamburger) {
        hamburger.addEventListener('click', () => {
            toggleMobileNav();
            trackEvent('click', 'navigation', 'mobile_menu');
        });
    }
    
    // Track contact link clicks
    const contactLinks = document.querySelectorAll('.contact-link');
    contactLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            const linkType = e.currentTarget.textContent.trim();
            trackEvent('click', 'contact', linkType);
        });
    });
    
    // Close mobile nav when clicking outside
    document.addEventListener('click', function(e) {
        if (!hamburger.contains(e.target) && !navMenu.contains(e.target)) {
            closeMobileNav();
        }
    });
    
    // Close mobile nav on window resize
    window.addEventListener('resize', function() {
        if (window.innerWidth > 768) {
            closeMobileNav();
        }
    });
}

// Make openProject function globally available
window.openProject = openProject;

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    if (document.readyState !== 'loading') {
        init();
    }
});

// Also initialize immediately in case DOMContentLoaded has already fired
if (document.readyState !== 'loading') {
    init();
}