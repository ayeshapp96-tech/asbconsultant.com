// Document load
document.addEventListener('DOMContentLoaded', () => {
    loadVisas();
    
    // Add form submit listener
    const form = document.getElementById('visaForm');
    if(form) {
        form.addEventListener('submit', handleVisaUpload);
    }
});

let currentImageData = null;
let currentClientData = null;

// Handle Visa Document preview
function previewImage(event) {
    const file = event.target.files[0];
    if (file) {
        const reader = new FileReader();
        reader.onload = function(e) {
            const preview = document.getElementById('imagePreview');
            preview.src = e.target.result;
            preview.style.display = 'block';
            currentImageData = e.target.result; // Store base64 for document
        };
        reader.readAsDataURL(file);
    }
}

// Handle Client Photo preview
function previewClient(event) {
    const file = event.target.files[0];
    if (file) {
        const reader = new FileReader();
        reader.onload = function(e) {
            const preview = document.getElementById('clientPreview');
            preview.src = e.target.result;
            preview.style.display = 'inline-block';
            currentClientData = e.target.result; // Store base64 for client photo
        };
        reader.readAsDataURL(file);
    }
}

// Handle Upload Form
function handleVisaUpload(e) {
    e.preventDefault();
    
    if(!currentImageData) {
        showToast("Please select a visa document image to upload.");
        return;
    }
    
    const clientName = document.getElementById('clientName').value;
    const passportNum = document.getElementById('passportNum').value.toUpperCase();
    const country = document.getElementById('country').value;
    const status = document.getElementById('visaStatus').value;
    const issueDate = document.getElementById('issueDate').value;
    
    const visaData = {
        id: Date.now().toString(),
        clientName,
        passportNum,
        country,
        status,
        issueDate,
        image: currentImageData,
        clientImage: currentClientData
    };
    
    let visas = JSON.parse(localStorage.getItem('asb_visas') || '[]');
    // Check if passport already exists
    const existingIndex = visas.findIndex(v => v.passportNum === passportNum);
    
    if(existingIndex >= 0) {
        visas[existingIndex] = visaData;
        showToast("Visa details updated successfully!");
    } else {
        visas.unshift(visaData); // Add to beginning
        showToast("Visa uploaded successfully to the portal!");
    }
    
    localStorage.setItem('asb_visas', JSON.stringify(visas));
    
    // Reset Form
    document.getElementById('visaForm').reset();
    document.getElementById('imagePreview').style.display = 'none';
    const cPreview = document.getElementById('clientPreview');
    if(cPreview) cPreview.style.display = 'none';
    currentImageData = null;
    currentClientData = null;
    
    // Switch to view tab to see the result
    switchTab('view');
}

// Load and display Visas
function loadVisas(searchTerm = '') {
    const container = document.getElementById('visasContainer');
    if(!container) return;
    
    let visas = JSON.parse(localStorage.getItem('asb_visas') || '[]');
    
    if(searchTerm) {
        visas = visas.filter(v => v.passportNum.includes(searchTerm.toUpperCase()));
    }
    
    container.innerHTML = '';
    
    if(visas.length === 0) {
        container.innerHTML = `
            <div style="grid-column: 1/-1; text-align: center; padding: 40px; color: var(--text-muted);">
                <i class="fas fa-search" style="font-size: 3rem; margin-bottom: 20px; opacity: 0.5;"></i>
                <h3>No Visas Found</h3>
                <p>Try searching with a valid Passport Number or upload a new visa from the admin portal.</p>
            </div>
        `;
        return;
    }
    
    visas.forEach(visa => {
        const card = document.createElement('div');
        card.className = 'data-card glass-panel visa-card';
        
        let statusClass = visa.status === 'Approved' ? 'status-approved' : 'status-pending';
        
        // Client Photo logic
        let clientPhotoHTML = '';
        if (visa.clientImage) {
            clientPhotoHTML = `<img src="${visa.clientImage}" alt="Client Photo" style="width:50px; height:50px; border-radius:50%; object-fit:cover; border:2px solid var(--gold-primary); position:absolute; top: 15px; left: 15px; z-index: 5; box-shadow: 0 4px 10px rgba(0,0,0,0.5);">`;
        }
        
        card.innerHTML = `
            <div style="position:relative;">
                ${clientPhotoHTML}
                <img src="${visa.image}" alt="Visa Document" style="display:block; width:100%;">
            </div>
            <div class="visa-details">
                <span class="${statusClass}" style="float: right; margin-top:0;">${visa.status}</span>
                <h3 style="margin-bottom:15px;">${visa.clientName}</h3>
                <div style="background: rgba(255,255,255,0.05); padding: 15px; border-radius: 8px; border: 1px dashed rgba(197, 160, 89, 0.2);">
                    <p><span>Passport:</span> ${visa.passportNum}</p>
                    <p><span>Destination:</span> ${visa.country}</p>
                    <p><span>Issue Date:</span> ${visa.issueDate}</p>
                </div>
            </div>
        `;
        container.appendChild(card);
    });
}

// Search utility
function searchVisas() {
    const term = document.getElementById('searchInput').value;
    loadVisas(term);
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
