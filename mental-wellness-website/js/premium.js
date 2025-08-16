document.addEventListener('DOMContentLoaded', () => {
    const tierButtons = document.querySelectorAll('.tier-card .cta-btn');
    const paymentFormSection = document.querySelector('.payment-form-section');
    const paymentForm = document.getElementById('payment-form');

    tierButtons.forEach(button => {
        button.addEventListener('click', () => {
            paymentFormSection.style.display = 'block';
            paymentFormSection.scrollIntoView({ behavior: 'smooth' });
        });
    });

    paymentForm.addEventListener('submit', (e) => {
        e.preventDefault();
        alert('Thank you for subscribing! (This is a demo, no payment was processed)');
        paymentForm.reset();
        paymentFormSection.style.display = 'none';
    });
});
