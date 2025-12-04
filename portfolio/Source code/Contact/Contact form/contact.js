    <script>
        // Declare mainContent
        const mainContent = document.getElementById('main-content');

        // Hamburger Menu Toggle
        const hamburger = document.getElementById('hamburger');
        const mobileNav = document.getElementById('mobileNav');

        hamburger.addEventListener('click', () => {
            hamburger.classList.toggle('active');
            mobileNav.classList.toggle('active');
            // No blur for hamburger, only for notification if needed, but user said no blur
        });

        // Close mobile nav when a link is clicked
        document.querySelectorAll('.mobile-nav a').forEach(link => {
            link.addEventListener('click', () => {
                hamburger.classList.remove('active');
                mobileNav.classList.remove('active');
            });
        });

        // Form Submission Handler
        const contactForm = document.getElementById('contactForm');
        const notification = document.getElementById('notification');
        const okBtn = document.getElementById('okBtn');

        contactForm.addEventListener('submit', (e) => {
            e.preventDefault(); // Prevent default form submission

            // Simple validation
            const name = document.getElementById('name').value.trim();
            const email = document.getElementById('email').value.trim();
            const message = document.getElementById('message').value.trim();

            if (name && email && message) {
                // Show notification without blurring background
                notification.classList.add('show');

                // Reset form
                contactForm.reset();

                // Note: In a real scenario, send data to server here.
            } else {
                alert('Please fill in all fields.');
            }
        });

        // OK Button Handler
        okBtn.addEventListener('click', () => {
            // Hide notification
            notification.classList.remove('show');
        });
    </script>

    <!-- Font Awesome for Icons -->
    <script src="https://kit.fontawesome.com/a076d05399.js"></script>
