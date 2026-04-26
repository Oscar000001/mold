document.addEventListener('DOMContentLoaded', () => {
    const leadForm = document.getElementById('leadForm');

    leadForm.addEventListener('submit', (e) => {
        e.preventDefault();

        // Capture data
        const formData = {
            name: document.getElementById('name').value,
            email: document.getElementById('email').value,
            goal: document.getElementById('service').value
        };

        // UI Feedback
        const submitBtn = document.querySelector('.btn-submit');
        submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Processing...';
        submitBtn.disabled = true;

        // Simulate API Call
        setTimeout(() => {
            alert(`Thank you, ${formData.name}! Your strategy session is being prepared. Check your email shortly.`);
            
            // Reset form
            leadForm.reset();
            submitBtn.innerHTML = 'Get My Free Quote';
            submitBtn.disabled = false;
        }, 1500);
    });
});
