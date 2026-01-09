document.addEventListener('DOMContentLoaded', () => {
    // Mobile Menu Toggle
    const mobileToggle = document.querySelector('.mobile-toggle');
    const navMenu = document.querySelector('.nav-menu');

    if (mobileToggle) {
        mobileToggle.addEventListener('click', () => {
            navMenu.classList.toggle('active');
        });
    }

    // Determine which page we are on and load relevant data
    const path = window.location.pathname;
    
    // Load Projects
    const projectsContainer = document.getElementById('projects-container');
    const projectsPreviewContainer = document.getElementById('projects-preview-container');

    if (projectsContainer || projectsPreviewContainer) {
        loadProjects(projectsContainer, projectsPreviewContainer);
    }

    // Load Services
    const servicesContainer = document.getElementById('services-container');
    const servicesPreviewContainer = document.getElementById('services-preview-container');

    if (servicesContainer || servicesPreviewContainer) {
        loadServices(servicesContainer, servicesPreviewContainer);
    }

    // Load Team (About page)
    const teamContainer = document.getElementById('team-container');
    if (teamContainer) {
        loadTeam(teamContainer);
    }
});

async function loadProjects(container, previewContainer) {
    try {
        const response = await fetch('data/projects.json');
        if (!response.ok) throw new Error('Failed to load projects');
        const projects = await response.json();

        // If preview container exists (Home Page), only show first 3
        if (previewContainer) {
            projects.slice(0, 3).forEach(project => {
                const html = createProjectCard(project);
                previewContainer.innerHTML += html;
            });
        }

        // If main container exists (Projects Page), show all
        if (container) {
            projects.forEach(project => {
                const html = createProjectCard(project, true); // true for verbose mode if needed
                container.innerHTML += html;
            });
        }

    } catch (error) {
        console.error('Error loading projects:', error);
    }
}

async function loadServices(container, previewContainer) {
    try {
        const response = await fetch('data/services.json');
        if (!response.ok) throw new Error('Failed to load services');
        const services = await response.json();

        if (previewContainer) {
            services.slice(0, 4).forEach(service => {
                const html = createServiceCard(service);
                previewContainer.innerHTML += html;
            });
        }

        if (container) {
            services.forEach(service => {
                const html = createDetailedServiceCard(service);
                container.innerHTML += html;
            });
        }

    } catch (error) {
        console.error('Error loading services:', error);
    }
}

async function loadTeam(container) {
    try {
        const response = await fetch('data/team.json');
        if (!response.ok) throw new Error('Failed to load team');
        const team = await response.json();

        team.forEach(member => {
            const html = `
                <div class="team-card">
                    <img src="images/${member.image}" alt="${member.name}" onerror="this.src='https://via.placeholder.com/150'">
                    <h3>${member.name}</h3>
                    <p class="role">${member.role}</p>
                    <p class="bio">${member.bio}</p>
                </div>
            `;
            container.innerHTML += html;
        });

    } catch (error) {
        console.error('Error loading team:', error);
    }
}

function createProjectCard(project, isDetailed = false) {
    return `
        <div class="project-card">
            <div class="project-image">
                <img src="images/${project.image}" alt="${project.title}" onerror="this.src='https://via.placeholder.com/400x300'">
            </div>
            <div class="project-content">
                <h3>${project.title}</h3>
                <div class="project-meta">
                    <span><strong>Client:</strong> ${project.client}</span>
                    <span><strong>Duration:</strong> ${project.duration}</span>
                </div>
                <p class="project-desc">${project.description}</p>
                <div class="project-outcomes">
                    <strong>Outcome:</strong> ${project.outcomes}
                </div>
            </div>
        </div>
    `;
}

function createServiceCard(service) {
    return `
        <div class="service-card">
            <div class="service-icon">
                <i class="${service.icon}"></i>
            </div>
            <h3>${service.title}</h3>
            <p>${service.shortDescription}</p>
        </div>
    `;
}

function createDetailedServiceCard(service) {
    return `
        <div class="service-row" id="${service.id}">
            <div class="service-info">
                <h3>${service.title}</h3>
                <p>${service.fullDescription}</p>
            </div>
        </div>
    `;
}
