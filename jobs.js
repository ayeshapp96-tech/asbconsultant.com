// Document load
document.addEventListener('DOMContentLoaded', () => {
    // Seed some initial jobs if none exist
    seedInitialJobs();
    loadJobs();
    
    // Add form submit listener
    const form = document.getElementById('jobForm');
    if(form) {
        form.addEventListener('submit', handleJobUpload);
    }
});

function seedInitialJobs() {
    let jobs = JSON.parse(localStorage.getItem('asb_jobs') || '[]');
    if(jobs.length === 0) {
        jobs = [
            {
                id: "1", title: "Construction Manager", company: "BuildRight Canada", location: "Toronto, Canada",
                salary: "CAD 8,000 - 10,000", sponsor: "Yes", desc: "Leading general contractor seeking an experienced construction manager. Full LMIA and visa sponsorship provided."
            },
            {
                id: "2", title: "Registered Nurse", company: "HealthCare UK", location: "London, UK",
                salary: "£3,500 - £4,500", sponsor: "Yes", desc: "Immediate requirement for registered nurses. Tier 2 Visa sponsorship and relocation assistance available."
            },
            {
                id: "3", title: "Software Engineer", company: "TechNova", location: "Sydney, Australia",
                salary: "AUD 9,000 - 12,000", sponsor: "Yes", desc: "Full-stack developer needed for an exciting fintech startup. TSS 482 Visa sponsorship provided."
            }
        ];
        localStorage.setItem('asb_jobs', JSON.stringify(jobs));
    }
}

// Handle Upload Form
function handleJobUpload(e) {
    e.preventDefault();
    
    const title = document.getElementById('jobTitle').value;
    const company = document.getElementById('jobCompany').value;
    const location = document.getElementById('jobLocation').value;
    const salary = document.getElementById('jobSalary').value;
    const sponsor = document.getElementById('jobVisaSponsor').value;
    const desc = document.getElementById('jobDesc').value;
    
    const jobData = {
        id: Date.now().toString(),
        title, company, location, salary, sponsor, desc
    };
    
    let jobs = JSON.parse(localStorage.getItem('asb_jobs') || '[]');
    jobs.unshift(jobData);
    
    localStorage.setItem('asb_jobs', JSON.stringify(jobs));
    
    // Reset Form
    document.getElementById('jobForm').reset();
    showToast("Job vacancy published successfully!");
    
    // Switch to view tab
    switchTab('jobsList');
}

// Load and display Jobs
function loadJobs(searchTerm = '') {
    const container = document.getElementById('jobsContainer');
    if(!container) return;
    
    let jobs = JSON.parse(localStorage.getItem('asb_jobs') || '[]');
    
    if(searchTerm) {
        searchTerm = searchTerm.toLowerCase();
        jobs = jobs.filter(j => 
            j.title.toLowerCase().includes(searchTerm) || 
            j.location.toLowerCase().includes(searchTerm) ||
            j.company.toLowerCase().includes(searchTerm)
        );
    }
    
    container.innerHTML = '';
    
    if(jobs.length === 0) {
        container.innerHTML = `
            <div style="grid-column: 1/-1; text-align: center; padding: 40px; color: var(--text-muted);">
                <i class="fas fa-briefcase" style="font-size: 3rem; margin-bottom: 20px; opacity: 0.5;"></i>
                <h3>No Vacancies Found</h3>
                <p>Try adjusting your search criteria.</p>
            </div>
        `;
        return;
    }
    
    jobs.forEach(job => {
        const card = document.createElement('div');
        card.className = 'data-card glass-panel job-card';
        
        let sponsorBadge = job.sponsor === 'Yes' 
            ? `<span class="status-badge status-approved" style="margin-top:0;"><i class="fas fa-check-circle"></i> Visa Sponsored</span>`
            : `<span class="status-badge status-pending" style="margin-top:0;">No Sponsorship</span>`;
            
        card.innerHTML = `
            <div>
                <div style="display:flex; justify-content:space-between; align-items:flex-start; margin-bottom:10px;">
                    <h3 style="margin-bottom:0;">${job.title}</h3>
                </div>
                <div class="meta">
                    <span><i class="fas fa-building"></i> ${job.company}</span>
                    <span><i class="fas fa-map-marker-alt"></i> ${job.location}</span>
                </div>
                <div class="salary"><i class="fas fa-money-bill-wave"></i> ${job.salary} / month</div>
                <p style="margin-top:15px; font-size: 0.95rem; color: #ccc;">${job.desc}</p>
                <div style="margin-top: 15px;">
                    ${sponsorBadge}
                </div>
            </div>
            <div class="job-actions">
                <span style="color:var(--text-muted); font-size:0.85rem;">Posted recently</span>
                <button class="btn btn-main" style="padding: 8px 20px;" onclick="applyForJob('${job.title}')">Apply Now</button>
            </div>
        `;
        container.appendChild(card);
    });
}

function applyForJob(title) {
    alert(`Thank you for your interest in the "${title}" position. Please contact our support team at asbconsultant@gmail.com with your resume.`);
}

// Search utility
function searchJobs() {
    const term = document.getElementById('jobSearch').value;
    loadJobs(term);
}

// Toast utility
function showToast(msg) {
    const toast = document.getElementById('toast');
    if(!toast) return;
    
    toast.textContent = msg;
    toast.classList.add('show');
    
    setTimeout(() => {
        toast.classList.remove('show');
    }, 3000);
}
