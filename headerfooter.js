const header = document.querySelector('header');
const footer = document.querySelector('footer');

window.addEventListener('DOMContentLoaded', function () {
    header.innerHTML= `
    <div class="nav-container">
        <a href="index.html" class="nav-brand">
            <img src="assets/logo.png" alt="Girls Who Walk Preston" class="nav-logo" />
            <span class="nav-title">Girls Who Walk Preston</span>
        </a>
        <button class="hamburger" id="hamburger" aria-label="Open menu" aria-expanded="false">&#9776;</button>
        <nav id="nav-menu" aria-label="Main navigation">
            <a href="index.html">Home</a>
            <a href="team.html">Our Team</a>
            <a href="events.html">Events</a>
            <a href="faq.html">FAQs</a>
            <a href="contact.html">Contact Us</a>
        </nav>
    </div>`;

    footer.innerHTML= `
    <div class="footer-inner">
        <div class="footer-links">
            <a href="index.html">Home</a>
            <a href="about.html">About Us</a>
            <a href="team.html">Our Team</a>
            <a href="events.html">Events</a>
            <a href="faq.html">FAQs</a>
            <a href="contact.html">Contact Us</a>
        </div>
        <div class="footer-social">
            <a href="https://instagram.com/girlswhowalkpreston" target="_blank" rel="noopener" aria-label="Instagram"><i class="fab fa-instagram"></i></a>
            <a href="https://tiktok.com/@girlswhowalkpreston" target="_blank" rel="noopener" aria-label="TikTok"><i class="fab fa-tiktok"></i></a>
            <a href="https://www.facebook.com/girlswhowalkpreston/" target="_blank" rel="noopener" aria-label="Facebook"><i class="fab fa-facebook"></i></a>
            <a href="https://www.linkedin.com/company/girlswhowalkpreston/" target="_blank" rel="noopener" aria-label="LinkedIn"><i class="fab fa-linkedin"></i></a>
            </div>
        <p class="footer-copy">&copy; 2027 Girls Who Walk Preston. All rights reserved.</p>
        <div class="footer-policies">
            <a href="privacy.html">Privacy Policy</a>
            <a href="safety.html">Safety Guidelines</a>
        </div>
    </div>`;

    // Hamburger menu toggle
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('nav-menu');

    if (hamburger && navMenu) {
        hamburger.addEventListener('click', () => {
        const isOpen = navMenu.classList.toggle('open');
        hamburger.setAttribute('aria-expanded', isOpen);
        });

        document.addEventListener('click', (e) => {
        if (!hamburger.contains(e.target) && !navMenu.contains(e.target)) {
            navMenu.classList.remove('open');
            hamburger.setAttribute('aria-expanded', 'false');
        }
        });
    }

    // Active nav link
    const path = window.location.pathname.split('/').pop() || 'index.html';
    document.querySelectorAll('nav a').forEach(link => {
        const href = link.getAttribute('href');
        if (href === path || (href === 'index.html' && path === '')) {
        link.classList.add('active');
        }
    });
});