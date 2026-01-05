// Khao Soi Barber Shop JavaScript

document.addEventListener('DOMContentLoaded', function() {
    console.log('Khao Soi Barber Shop website loaded successfully!');

    // Add smooth scrolling to navigation links
    const navLinks = document.querySelectorAll('nav a');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            // For demo purposes, just log the click
            console.log('Navigating to:', this.textContent);
        });
    });

    // Add animation to service cards
    const services = document.querySelectorAll('.service');
    services.forEach((service, index) => {
        service.style.animationDelay = `${index * 0.1}s`;
        service.style.animation = 'fadeInUp 0.6s ease-out forwards';
    });
});

// Add CSS animation keyframes via JavaScript (for demo)
const style = document.createElement('style');
style.textContent = `
    @keyframes fadeInUp {
        from {
            opacity: 0;
            transform: translateY(30px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
`;
document.head.appendChild(style);