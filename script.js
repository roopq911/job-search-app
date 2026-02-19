// Job Data
const jobsData = [
    {
        id: 1,
        title: "Senior Frontend Developer",
        company: "TechCorp Inc.",
        location: "San Francisco",
        type: "Full-time",
        salary: "$120k - $150k",
        description: "We're looking for an experienced frontend developer to join our team.",
        requirements: ["5+ years React experience", "TypeScript proficiency", "Strong CSS skills", "Team collaboration"],
        posted: new Date('2024-01-15')
    },
    {
        id: 2,
        title: "UX/UI Designer",
        company: "DesignHub",
        location: "New York",
        type: "Full-time",
        salary: "$90k - $110k",
        description: "Create beautiful and intuitive user experiences for our products.",
        requirements: ["Figma expertise", "Portfolio required", "User research experience", "Prototyping skills"],
        posted: new Date('2024-01-18')
    },
    {
        id: 3,
        title: "Backend Developer",
        company: "DataSystems",
        location: "Remote",
        type: "Remote",
        salary: "$100k - $130k",
        description: "Build scalable backend systems and APIs for our platform.",
        requirements: ["Node.js/Python", "Database design", "API development", "Cloud experience (AWS/Azure)"],
        posted: new Date('2024-01-20')
    },
    {
        id: 4,
        title: "Product Manager",
        company: "InnovateLabs",
        location: "London",
        type: "Full-time",
        salary: "$110k - $140k",
        description: "Lead product strategy and development for our flagship products.",
        requirements: ["5+ years PM experience", "Agile methodology", "Stakeholder management", "Data-driven decision making"],
        posted: new Date('2024-01-12')
    },
    {
        id: 5,
        title: "DevOps Engineer",
        company: "CloudTech",
        location: "Berlin",
        type: "Full-time",
        salary: "$95k - $125k",
        description: "Manage infrastructure and deployment pipelines.",
        requirements: ["Docker/Kubernetes", "CI/CD pipelines", "Linux administration", "Monitoring tools"],
        posted: new Date('2024-01-22')
    },
    {
        id: 6,
        title: "Data Scientist",
        company: "AI Solutions",
        location: "San Francisco",
        type: "Full-time",
        salary: "$130k - $160k",
        description: "Analyze data and build machine learning models.",
        requirements: ["Python/R", "Machine learning", "Statistical analysis", "SQL proficiency"],
        posted: new Date('2024-01-10')
    },
    {
        id: 7,
        title: "Mobile Developer",
        company: "AppWorks",
        location: "Toronto",
        type: "Contract",
        salary: "$80k - $100k",
        description: "Develop cross-platform mobile applications.",
        requirements: ["React Native/Flutter", "iOS/Android", "API integration", "App store deployment"],
        posted: new Date('2024-01-25')
    },
    {
        id: 8,
        title: "Marketing Manager",
        company: "GrowthCo",
        location: "New York",
        type: "Full-time",
        salary: "$85k - $105k",
        description: "Drive marketing campaigns and brand awareness.",
        requirements: ["Digital marketing", "SEO/SEM", "Content strategy", "Analytics tools"],
        posted: new Date('2024-01-14')
    },
    {
        id: 9,
        title: "Full Stack Developer",
        company: "WebSolutions",
        location: "Remote",
        type: "Remote",
        salary: "$110k - $140k",
        description: "Work on both frontend and backend of web applications.",
        requirements: ["React/Vue.js", "Node.js/Django", "Database management", "RESTful APIs"],
        posted: new Date('2024-01-19')
    },
    {
        id: 10,
        title: "QA Engineer",
        company: "QualityFirst",
        location: "London",
        type: "Part-time",
        salary: "$60k - $80k",
        description: "Ensure software quality through testing and automation.",
        requirements: ["Test automation", "Selenium/Cypress", "Bug tracking", "Agile testing"],
        posted: new Date('2024-01-16')
    },
    {
        id: 11,
        title: "Cybersecurity Analyst",
        company: "SecureNet",
        location: "San Francisco",
        type: "Full-time",
        salary: "$105k - $135k",
        description: "Protect systems and data from security threats.",
        requirements: ["Security protocols", "Penetration testing", "Risk assessment", "Compliance knowledge"],
        posted: new Date('2024-01-21')
    },
    {
        id: 12,
        title: "Content Writer",
        company: "MediaHub",
        location: "Remote",
        type: "Part-time",
        salary: "$45k - $65k",
        description: "Create engaging content for various platforms.",
        requirements: ["Excellent writing", "SEO knowledge", "Research skills", "Content management"],
        posted: new Date('2024-01-23')
    }
];

// State
let filteredJobs = [...jobsData];
let savedJobs = [];

// DOM Elements
const searchInput = document.getElementById('searchInput');
const locationFilter = document.getElementById('locationFilter');
const typeFilter = document.getElementById('typeFilter');
const sortFilter = document.getElementById('sortFilter');
const clearFilters = document.getElementById('clearFilters');
const jobsContainer = document.getElementById('jobsContainer');
const resultsCount = document.getElementById('resultsCount');
const jobModal = document.getElementById('jobModal');
const modalBody = document.getElementById('modalBody');
const closeModal = document.getElementById('closeModal');
const savedToggle = document.getElementById('savedToggle');
const savedJobsSection = document.getElementById('savedJobsSection');
const closeSaved = document.getElementById('closeSaved');
const savedJobsList = document.getElementById('savedJobsList');
const savedCount = document.getElementById('savedCount');
const themeToggle = document.getElementById('themeToggle');
const loading = document.getElementById('loading');

// Initialize
init();

function init() {
    loadSavedJobs();
    showLoading();
    setTimeout(() => {
        hideLoading();
        renderJobs();
        setupEventListeners();
    }, 500);
}

// Event Listeners
function setupEventListeners() {
    searchInput.addEventListener('input', filterJobs);
    locationFilter.addEventListener('change', filterJobs);
    typeFilter.addEventListener('change', filterJobs);
    sortFilter.addEventListener('change', filterJobs);
    clearFilters.addEventListener('click', resetFilters);
    closeModal.addEventListener('click', () => jobModal.classList.remove('active'));
    savedToggle.addEventListener('click', () => savedJobsSection.classList.add('active'));
    closeSaved.addEventListener('click', () => savedJobsSection.classList.remove('active'));
    themeToggle.addEventListener('click', toggleTheme);
    
    jobModal.addEventListener('click', (e) => {
        if (e.target === jobModal) jobModal.classList.remove('active');
    });
}

// Filter Jobs
function filterJobs() {
    const searchTerm = searchInput.value.toLowerCase();
    const location = locationFilter.value;
    const type = typeFilter.value;
    const sort = sortFilter.value;

    filteredJobs = jobsData.filter(job => {
        const matchesSearch = job.title.toLowerCase().includes(searchTerm) || 
                            job.company.toLowerCase().includes(searchTerm);
        const matchesLocation = !location || job.location === location;
        const matchesType = !type || job.type === type;
        
        return matchesSearch && matchesLocation && matchesType;
    });

    // Sort
    if (sort === 'salary-high') {
        filteredJobs.sort((a, b) => extractSalary(b.salary) - extractSalary(a.salary));
    } else if (sort === 'salary-low') {
        filteredJobs.sort((a, b) => extractSalary(a.salary) - extractSalary(b.salary));
    } else {
        filteredJobs.sort((a, b) => b.posted - a.posted);
    }

    renderJobs();
}

function extractSalary(salaryStr) {
    const match = salaryStr.match(/\$(\d+)k/);
    return match ? parseInt(match[1]) : 0;
}

function resetFilters() {
    searchInput.value = '';
    locationFilter.value = '';
    typeFilter.value = '';
    sortFilter.value = 'newest';
    filterJobs();
}

// Render Jobs
function renderJobs() {
    resultsCount.textContent = `Showing ${filteredJobs.length} job${filteredJobs.length !== 1 ? 's' : ''}`;
    
    if (filteredJobs.length === 0) {
        jobsContainer.innerHTML = `
            <div class="no-jobs">
                <h3>😔 No jobs found</h3>
                <p>Try adjusting your search or filters</p>
            </div>
        `;
        return;
    }

    jobsContainer.innerHTML = filteredJobs.map(job => `
        <div class="job-card" data-id="${job.id}">
            <div class="job-header">
                <div>
                    <h3 class="job-title">${job.title}</h3>
                    <p class="company-name">${job.company}</p>
                </div>
                <button class="bookmark-btn ${isJobSaved(job.id) ? 'saved' : ''}" onclick="toggleBookmark(${job.id})">
                    ${isJobSaved(job.id) ? '❤️' : '🤍'}
                </button>
            </div>
            <div class="job-meta">
                <span class="meta-tag location-tag">📍 ${job.location}</span>
                <span class="meta-tag type-tag">💼 ${job.type}</span>
                <span class="meta-tag salary-tag">💰 ${job.salary}</span>
            </div>
            <p class="job-description">${job.description}</p>
            <div class="job-actions">
                <button class="btn btn-primary" onclick="showJobDetails(${job.id})">View Details</button>
                <button class="btn btn-secondary" onclick="applyJob(${job.id})">Quick Apply</button>
            </div>
        </div>
    `).join('');
}

// Job Details Modal
function showJobDetails(jobId) {
    const job = jobsData.find(j => j.id === jobId);
    if (!job) return;

    modalBody.innerHTML = `
        <h2>${job.title}</h2>
        <p class="company-name" style="font-size: 1.2rem; margin-bottom: 20px;">${job.company}</p>
        
        <div class="job-meta" style="margin-bottom: 25px;">
            <span class="meta-tag location-tag">📍 ${job.location}</span>
            <span class="meta-tag type-tag">💼 ${job.type}</span>
            <span class="meta-tag salary-tag">💰 ${job.salary}</span>
        </div>

        <h3>About the Role</h3>
        <p style="line-height: 1.8; margin-bottom: 20px;">${job.description}</p>

        <h3>Requirements</h3>
        <ul>
            ${job.requirements.map(req => `<li>${req}</li>`).join('')}
        </ul>

        <button class="apply-btn" onclick="applyJob(${job.id})">
            Apply Now →
        </button>
    `;

    jobModal.classList.add('active');
}

function applyJob(jobId) {
    const job = jobsData.find(j => j.id === jobId);
    alert(`✅ Application submitted for ${job.title} at ${job.company}!\n\nYou will be redirected to the company's application page.`);
    jobModal.classList.remove('active');
}

// Bookmark Feature
function toggleBookmark(jobId) {
    const index = savedJobs.findIndex(id => id === jobId);
    
    if (index > -1) {
        savedJobs.splice(index, 1);
    } else {
        savedJobs.push(jobId);
    }
    
    saveSavedJobs();
    renderJobs();
    renderSavedJobs();
    updateSavedCount();
}

function isJobSaved(jobId) {
    return savedJobs.includes(jobId);
}

function renderSavedJobs() {
    if (savedJobs.length === 0) {
        savedJobsList.innerHTML = `
            <div class="no-jobs">
                <h3>📌 No saved jobs</h3>
                <p>Bookmark jobs to save them here</p>
            </div>
        `;
        return;
    }

    const saved = savedJobs.map(id => jobsData.find(j => j.id === id)).filter(Boolean);
    
    savedJobsList.innerHTML = saved.map(job => `
        <div class="job-card" style="margin-bottom: 15px;">
            <div class="job-header">
                <div>
                    <h3 class="job-title" style="font-size: 1.1rem;">${job.title}</h3>
                    <p class="company-name">${job.company}</p>
                </div>
                <button class="bookmark-btn saved" onclick="toggleBookmark(${job.id})">❤️</button>
            </div>
            <div class="job-meta">
                <span class="meta-tag location-tag">📍 ${job.location}</span>
                <span class="meta-tag type-tag">💼 ${job.type}</span>
            </div>
            <button class="btn btn-primary" style="width: 100%; margin-top: 15px;" onclick="showJobDetails(${job.id})">
                View Details
            </button>
        </div>
    `).join('');
}

function updateSavedCount() {
    savedCount.textContent = savedJobs.length;
}

// LocalStorage
function saveSavedJobs() {
    localStorage.setItem('savedJobs', JSON.stringify(savedJobs));
}

function loadSavedJobs() {
    const saved = localStorage.getItem('savedJobs');
    if (saved) {
        savedJobs = JSON.parse(saved);
        updateSavedCount();
        renderSavedJobs();
    }
}

// Theme Toggle
function toggleTheme() {
    document.body.classList.toggle('dark-theme');
    themeToggle.textContent = document.body.classList.contains('dark-theme') ? '☀️' : '🌙';
    localStorage.setItem('theme', document.body.classList.contains('dark-theme') ? 'dark' : 'light');
}

// Load theme
const savedTheme = localStorage.getItem('theme');
if (savedTheme === 'dark') {
    document.body.classList.add('dark-theme');
    themeToggle.textContent = '☀️';
}

// Loading
function showLoading() {
    loading.classList.add('active');
    jobsContainer.style.display = 'none';
}

function hideLoading() {
    loading.classList.remove('active');
    jobsContainer.style.display = 'grid';
}
