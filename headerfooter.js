const header = document.querySelector('header');
const footer = document.querySelector('footer');

window.addEventListener('load', function () {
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
            </div>
        <p class="footer-copy">&copy; 2027 Girls Who Walk Preston. All rights reserved.</p>
        <div class="footer-policies">
            <a href="privacy.html">Privacy Policy</a>
            <a href="safety.html">Safety Guidelines</a>
        </div>
    </div>`;
});