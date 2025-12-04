<script>
        // Hamburger Menu Toggle
        const hamburger = document.getElementById('hamburger');
        const mobileNav = document.getElementById('mobileNav');
        const content = document.getElementById('content');

        hamburger.addEventListener('click', () => {
            hamburger.classList.toggle('active');
            mobileNav.classList.toggle('active');
            content.classList.toggle('blur'); // Blur only the content, not header
        });

        // Typewriter Effect for Profession
        const professions = ['Web Developer.-', 'Ethical Hacker.-'];
        let professionIndex = 0;
        let charIndex = 0;
        let isDeleting = false;
        const professionElement = document.getElementById('profession-text');
        const typingSpeed = 150; // Speed of typing
        const deletingSpeed = 100; // Speed of deleting
        const pauseTime = 2000; // Pause before deleting

        function typeWriter() {
            const currentProfession = professions[professionIndex];
            if (isDeleting) {
                professionElement.textContent = currentProfession.substring(0, charIndex--);
                if (charIndex < 0) {
                    isDeleting = false;
                    professionIndex = (professionIndex + 1) % professions.length;
                    setTimeout(typeWriter, 500); // Pause before typing next
                } else {
                    setTimeout(typeWriter, deletingSpeed);
                }
            } else {
                professionElement.textContent = currentProfession.substring(0, charIndex++);
                if (charIndex === currentProfession.length) {
                    isDeleting = true;
                    setTimeout(typeWriter, pauseTime); // Pause before deleting
                } else {
                    setTimeout(typeWriter, typingSpeed);
                }
            }
        }

        // Start the typewriter effect
       typeWriter();
                <!-- JavaScript to hide loading after 3 seconds and continue animations -->
        setTimeout(() => {
            document.querySelector('.loading').style.display = 'none';
        }, 3000);
    </script>

    <!-- Font Awesome for Icons -->
    <script src="https://kit.fontawesome.com/a076d05399.js"></script>