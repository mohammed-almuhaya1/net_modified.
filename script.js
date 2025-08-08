document.addEventListener('DOMContentLoaded', function() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            document.querySelector(this.getAttribute('href')).scrollIntoView({
                behavior: 'smooth'
            });
        });
    });

    window.addEventListener('load', function() {
        document.body.classList.add('loaded');
    });
});

if (document.querySelector('#g')) {
    const speedSelect = document.querySelector('#g');
    const passwordInput = document.querySelector('#k');
    const loginForm = document.querySelector('form');

    speedSelect.addEventListener('change', function() {
        const selectedSpeed = this.value;
        console.log('Selected speed:', selectedSpeed);
    });

    loginForm.addEventListener('submit', function(e) {
        e.preventDefault();
        const password = passwordInput.value;
        
        if (password.length < 6) {
            alert('كلمة المرور يجب أن تكون 6 أحرف على الأقل');
            return;
        }
        
        console.log('Login attempt with password:', password);
    });
}

if (document.querySelector('.hb')) {
    const subscriptionTable = document.querySelector('.hb');
    const cardsTable = document.querySelector('.hj');

    [subscriptionTable, cardsTable].forEach(table => {
        if (table) {
            const rows = table.querySelectorAll('tbody tr');
            rows.forEach(row => {
                row.addEventListener('mouseover', function() {
                    this.style.backgroundColor = '#f0f0f0';
                });
                row.addEventListener('mouseout', function() {
                    this.style.backgroundColor = '';
                });
            });
        }
    });
}

if (document.querySelector('.v p')) {
    const salesPoints = document.querySelectorAll('.v p h3');
    
    salesPoints.forEach(point => {
        point.addEventListener('click', function() {
            console.log('Selected sales point:', this.textContent);
        });
    });
}

function toggleMenu() {
    const nav = document.querySelector('nav');
    if (nav) {
        nav.classList.toggle('active');
    }
}

document.querySelectorAll('a[href^="tel:"]').forEach(link => {
    link.addEventListener('click', function(e) {
        e.preventDefault();
        const phoneNumber = this.getAttribute('href').replace('tel:', '');
        console.log('Calling:', phoneNumber);
    });
});

document.querySelectorAll('a[href^="https://wa.me"]').forEach(link => {
    link.addEventListener('click', function(e) {
        e.preventDefault();
        const whatsappLink = this.getAttribute('href');
        console.log('Opening WhatsApp:', whatsappLink);
    });
}); 