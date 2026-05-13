document.addEventListener('DOMContentLoaded', () => {
    // --- Initialize AOS ---
    AOS.init({
        duration: 800,
        easing: 'ease-in-out',
        once: true,
        mirror: false
    });

    // --- Typed.js Initialization ---
    const typed = new Typed('.typed-text', {
        strings: ['Web Applications', 'Interactive UIs', 'RESTful APIs', 'Modern Experiences'],
        typeSpeed: 60,
        backSpeed: 40,
        backDelay: 1500,
        loop: true,
        showCursor: false // using custom cursor in css
    });



    // --- Sticky Navbar & Active Link ---
    const navbar = document.querySelector('.navbar');
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-links a, .mobile-menu a');

    window.addEventListener('scroll', () => {
        // Sticky Navbar
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }

        // Active Link Highlighting
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (scrollY >= (sectionTop - 200)) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href').includes(current)) {
                link.classList.add('active');
            }
        });
    });

    // --- Mobile Menu Toggle ---
    const hamburger = document.querySelector('.hamburger');
    const mobileMenu = document.querySelector('.mobile-menu');
    const mobileLinks = document.querySelectorAll('.mobile-menu a');

    hamburger.addEventListener('click', () => {
        mobileMenu.classList.toggle('active');
        hamburger.classList.toggle('toggle');
    });

    mobileLinks.forEach(link => {
        link.addEventListener('click', () => {
            mobileMenu.classList.remove('active');
            hamburger.classList.remove('toggle');
        });
    });

    // --- Dark/Light Theme Toggle ---
    const themeToggle = document.getElementById('theme-toggle');
    const icon = themeToggle.querySelector('i');
    
    // Check local storage
    const currentTheme = localStorage.getItem('theme');
    if (currentTheme) {
        document.documentElement.setAttribute('data-theme', currentTheme);
        if (currentTheme === 'light') {
            icon.classList.replace('fa-moon', 'fa-sun');
        }
    }

    themeToggle.addEventListener('click', () => {
        let theme = document.documentElement.getAttribute('data-theme');
        if (theme === 'light') {
            document.documentElement.removeAttribute('data-theme');
            localStorage.setItem('theme', 'dark');
            icon.classList.replace('fa-sun', 'fa-moon');
        } else {
            document.documentElement.setAttribute('data-theme', 'light');
            localStorage.setItem('theme', 'light');
            icon.classList.replace('fa-moon', 'fa-sun');
        }
    });

    // --- Number Counter Animation ---
    const counters = document.querySelectorAll('.counter');
    const speed = 200; // lower = faster

    const startCounters = () => {
        counters.forEach(counter => {
            const updateCount = () => {
                const target = +counter.getAttribute('data-target');
                const count = +counter.innerText;
                const inc = target / speed;

                if (count < target) {
                    counter.innerText = Math.ceil(count + inc);
                    setTimeout(updateCount, 15);
                } else {
                    counter.innerText = target;
                }
            };
            updateCount();
        });
    };

    // Intersection Observer for Counters
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if(entry.isIntersecting) {
                startCounters();
                observer.disconnect(); // Run once
            }
        });
    }, { threshold: 0.5 });

    const statsSection = document.querySelector('.about-stats');
    if(statsSection) {
        observer.observe(statsSection);
    }

    // --- Fetch GitHub Projects ---
    const githubGrid = document.getElementById('github-projects-grid');
    if (githubGrid) {
        fetch('https://api.github.com/users/singirthivishal-web/repos?sort=updated&per_page=6')
            .then(res => res.json())
            .then(repos => {
                githubGrid.innerHTML = ''; // clear loading state
                repos.forEach((repo, index) => {
                    // Generate a cool gradient for the placeholder
                    const hue1 = Math.floor(Math.random() * 360);
                    const hue2 = (hue1 + 60) % 360;
                    
                    const card = document.createElement('div');
                    card.className = 'project-card glass-panel';
                    card.setAttribute('data-aos', 'fade-up');
                    card.setAttribute('data-aos-delay', (index % 3 + 1) * 100);
                    
                    card.innerHTML = `
                        <div class="project-img" style="background: linear-gradient(135deg, hsl(${hue1}, 80%, 20%), hsl(${hue2}, 80%, 40%)); display: flex; align-items: center; justify-content: center;">
                            <i class="fab fa-github" style="font-size: 5rem; color: rgba(255,255,255,0.2);"></i>
                            <div class="project-overlay">
                                ${repo.homepage ? `<a href="${repo.homepage}" target="_blank" class="icon-link"><i class="fas fa-external-link-alt"></i></a>` : ''}
                                <a href="${repo.html_url}" target="_blank" class="icon-link"><i class="fab fa-github"></i></a>
                            </div>
                        </div>
                        <div class="project-info">
                            <span class="project-category">Repository</span>
                            <h3>${repo.name}</h3>
                            <p>${repo.description || 'No description available for this repository.'}</p>
                            <div class="project-tech">
                                ${repo.language ? `<span>${repo.language}</span>` : '<span>Code</span>'}
                            </div>
                        </div>
                    `;
                    githubGrid.appendChild(card);
                });
            })
            .catch(err => {
                githubGrid.innerHTML = '<p style="text-align: center; width: 100%; grid-column: 1 / -1; color: #ff4d4f;">Failed to load repositories. Please check your network.</p>';
                console.error('Error fetching repos:', err);
            });
    }

    // --- Set Current Year in Footer ---
    document.getElementById('year').innerText = new Date().getFullYear();

    // --- Form Submission Handling ---
    const contactForm = document.getElementById('contact-form');
    if(contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            // Simulate form submission
            const btn = contactForm.querySelector('button');
            const originalText = btn.innerHTML;
            btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
            btn.disabled = true;
            
            setTimeout(() => {
                contactForm.reset();
                btn.innerHTML = '<i class="fas fa-check"></i> Sent Successfully!';
                btn.style.background = '#10b981'; // Green color
                
                setTimeout(() => {
                    btn.innerHTML = originalText;
                    btn.disabled = false;
                    btn.style.background = '';
                }, 3000);
            }, 1500);
        });
    }
});
