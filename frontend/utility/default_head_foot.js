// This file maintains the design theme across all pages and avoids duplication of code.

// Header
document.addEventListener("DOMContentLoaded", function() {
    document.querySelector("header").innerHTML = `
        <div class="page-head bold">Pluto</div>
        <div class="hamburger">
            <div class="line"></div>
            <div class="line"></div>
            <div class="line"></div>
        </div>
        <nav class="nav-bar">
            <ul>
                <li><a href="" class="active">Home</a></li>
                <li><a href="">Signup</a></li>
                <li><a href="">Book a Ride</a></li>
                <li><a href="">How It Works</a></li>
                <li><a href="">Contact</a></li>
                <li><a href="">About Us</a></li>
            </ul>
        </nav>
    `;
});

// Hamburger for NavBar
document.addEventListener("DOMContentLoaded", function() 
{
    const hamburger = document.querySelector(".hamburger");
    const navBar = document.querySelector(".nav-bar");
    const navLinks = document.querySelectorAll(".nav-bar ul li a");

    hamburger.onclick = function() 
    {
        navBar.classList.toggle("active");
    };

    navLinks.forEach(link => 
        {
        link.onclick = function() 
        {
            navBar.classList.remove("active");
        };
    });
});



// Footer
document.addEventListener("DOMContentLoaded", function() {
    document.querySelector("footer").innerHTML = `
        <div class="footer-container">
            <div class="footer-grid">
                <!-- About & Contact Section -->
                <div class="footer-section">
                    <h4>About & Contact</h4>
                    <p>Let's Ride.</p>
                    <p style="margin-top: 1rem;">
                        <a href="mailto:jackarsh.srivastava@gmail.com">customercare@pluto.com</a>
                    </p>
                    <p>Phone: +91 1234-567-890</p>
                    <div class="social-links">
                         <a href="https://github.com/Jackarsh" target="_blank" aria-label="GitHub Profile">
                            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                                <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.809 1.309 3.494.997.107-.775.418-1.309.762-1.605-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.468-2.396 1.236-3.23.124-.302.535-1.524-.117-3.176 0 0 1.008-.323 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.046.138 3.006.404 2.291-1.553 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.835 1.233 1.919 1.233 3.229 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                            </svg>
                        </a>
                        <a href="https://leetcode.com/u/Jackarsh25" target="_blank" aria-label="LeetCode Profile">
                            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                                <path d="M12 0c-6.626 0-12 5.373-12 12s5.373 12 12 12 12-5.373 12-12-5.373-12-12-12zm-3.647 16.591l-1.378-.853.642-1.036 1.378.853-.642 1.036zm2.342 1.409l-1.378-.853.642-1.036 1.378.853-.642 1.036zm3.504-2.818l-1.378-.853.642-1.036 1.378.853-.642 1.036zm2.342 1.409l-1.378-.853.642-1.036 1.378.853-.642 1.036z"/>
                            </svg>
                        </a>
                    </div>
                </div>

                <!-- Support Section -->
                <div class="footer-section">
                    <h4>Support</h4>
                    <ul>
                        <li><a href="#">FAQs</a></li>
                        <li><a href="#">Safety Guidelines</a></li>
                        <li><a href="#">Help Centre</a></li>
                        <li><a href="#">Customer Support</a></li>
                    </ul>
                </div>

                <!-- Company Section -->
                <div class="footer-section">
                    <h4>Company</h4>
                    <ul>
                        <li><a href="#">About Us</a></li>
                        <li><a href="#">Careers</a></li>
                        <li><a href="#">Contact Us</a></li>
                        <li><a href="#">Legal Notices</a></li>
                    </ul>
                </div>

                <!-- Services Section -->
                <div class="footer-section">
                    <h4>Services</h4>
                    <ul>
                        <li><a href="#">My Account</a></li>
                        <li><a href="#">Book a Ride</a></li>
                        <li><a href="#">Fare Estimator</a></li>
                        <li><a href="#">Available Cities</a></li>
                    </ul>
                </div>
            </div>

            <!-- Copyright and bottom border -->
            <div class="footer-bottom">
                <p>&copy; 2025 Pluto. All rights reserved.</p>
            </div>
        </div>
    `;
});
