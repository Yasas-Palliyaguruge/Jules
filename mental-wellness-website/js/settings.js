document.addEventListener('DOMContentLoaded', () => {
    const connectButtons = document.querySelectorAll('.connect-btn');

    connectButtons.forEach(button => {
        button.addEventListener('click', () => {
            if (button.classList.contains('connected')) {
                return;
            }

            const deviceName = button.dataset.device;
            alert(`Connecting to ${deviceName}... (This is a demo)`);

            button.textContent = 'Connected';
            button.classList.add('connected');
        });
    });
});
