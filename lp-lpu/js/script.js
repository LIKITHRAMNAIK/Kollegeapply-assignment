// Pipedream Webhook URL - Replace with your actual Pipedream endpoint
const PIPEDREAM_WEBHOOK_URL = 'YOUR_PIPEDREAM_WEBHOOK_URL_HERE';

// University identifier for LPU
const UNIVERSITY_ID = 'lpu';
const UNIVERSITY_NAME = 'Lovely Professional University';

// Form submission handler
document.getElementById('leadForm').addEventListener('submit', async function(e) {
    e.preventDefault();
    
    const formData = {
        fullName: document.getElementById('fullName').value,
        email: document.getElementById('email').value,
        phone: document.getElementById('phone').value,
        state: document.getElementById('state').value,
        course: document.getElementById('course').value,
        intakeYear: document.getElementById('intakeYear').value,
        consent: document.getElementById('consent').checked,
        university: UNIVERSITY_NAME,
        universityId: UNIVERSITY_ID,
        timestamp: new Date().toISOString()
    };

    const messageDiv = document.getElementById('formMessage');
    messageDiv.className = 'form-message';
    messageDiv.textContent = 'Submitting...';
    messageDiv.style.display = 'block';

    try {
        // Submit to Pipedream
        const response = await fetch(PIPEDREAM_WEBHOOK_URL, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(formData)
        });

        if (response.ok) {
            messageDiv.className = 'form-message success';
            messageDiv.textContent = 'Thank you! Your application has been submitted successfully. We will contact you shortly.';
            document.getElementById('leadForm').reset();
            
            // Scroll to message
            messageDiv.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        } else {
            throw new Error('Submission failed');
        }
    } catch (error) {
        messageDiv.className = 'form-message error';
        messageDiv.textContent = 'Sorry, there was an error submitting your application. Please try again later or contact us directly.';
        console.error('Form submission error:', error);
    }
});

// Phone number validation (only digits, max 10)
document.getElementById('phone').addEventListener('input', function(e) {
    e.target.value = e.target.value.replace(/\D/g, '').slice(0, 10);
});

// Modal functions
function openModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modalId === 'feesModal') {
        loadFeesData();
    }
    modal.style.display = 'block';
    document.body.style.overflow = 'hidden';
}

function closeModal(modalId) {
    const modal = document.getElementById(modalId);
    modal.style.display = 'none';
    document.body.style.overflow = 'auto';
}

// Close modal when clicking outside
window.onclick = function(event) {
    const modals = document.querySelectorAll('.modal');
    modals.forEach(modal => {
        if (event.target === modal) {
            modal.style.display = 'none';
            document.body.style.overflow = 'auto';
        }
    });
}

// Load fees data from API/JSON
async function loadFeesData() {
    const feesContent = document.getElementById('feesContent');
    feesContent.innerHTML = '<p>Loading fees information...</p>';

    try {
        // Try to load from JSON file first, fallback to API
        let response = await fetch('/api/fees-lpu.json');
        if (!response.ok) {
            // Fallback to API endpoint
            response = await fetch(`/api/${UNIVERSITY_ID}/fees`);
        }
        
        const data = await response.json();

        let html = `<h3>${data.university || UNIVERSITY_NAME}</h3>`;
        data.courses.forEach(course => {
            html += `
                <div class="fee-item">
                    <h4>${course.course}</h4>
                    <p><strong>Duration:</strong> ${course.duration}</p>
                    <p><strong>Tuition Fee:</strong> ${course.fees.tuition}</p>
                    <p><strong>Total Fee Range:</strong> ${course.fees.total}</p>
                </div>
            `;
        });

        feesContent.innerHTML = html;
    } catch (error) {
        feesContent.innerHTML = '<p class="error">Error loading fees information. Please try again later.</p>';
        console.error('Error loading fees:', error);
    }
}

// Download brochure function
function downloadBrochure() {
    alert('Brochure download will be available soon. For now, please contact our admissions team for more information.');
}

// Scroll to form function
function scrollToForm() {
    document.getElementById('apply').scrollIntoView({ behavior: 'smooth' });
}

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    });
});

