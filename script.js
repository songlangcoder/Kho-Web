document.addEventListener('DOMContentLoaded', function() {
    // Create scroll progress bar
    const scrollProgress = document.createElement('div');
    scrollProgress.className = 'scroll-progress';
    document.body.appendChild(scrollProgress);
    
    // Update scroll progress
    function updateScrollProgress() {
        const windowHeight = window.innerHeight;
        const documentHeight = document.documentElement.scrollHeight;
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        const scrollPercentage = (scrollTop / (documentHeight - windowHeight)) * 100;
        scrollProgress.style.width = scrollPercentage + '%';
    }
    
    window.addEventListener('scroll', updateScrollProgress);
    updateScrollProgress();
    
    const carousel = document.getElementById('templatesCarousel');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    
    if (carousel && prevBtn && nextBtn) {
        // Scroll carousel
        let scrollAmount = 0;
        const cardWidth = 380 + 24; // card width + gap
        
        nextBtn.addEventListener('click', function() {
            scrollAmount += cardWidth;
            if (scrollAmount > carousel.scrollWidth - carousel.clientWidth) {
                scrollAmount = carousel.scrollWidth - carousel.clientWidth;
            }
            carousel.scrollTo({
                left: scrollAmount,
                behavior: 'smooth'
            });
        });
        
        prevBtn.addEventListener('click', function() {
            scrollAmount -= cardWidth;
            if (scrollAmount < 0) {
                scrollAmount = 0;
            }
            carousel.scrollTo({
                left: scrollAmount,
                behavior: 'smooth'
            });
        });
        
        // Update button visibility based on scroll position
        function updateButtons() {
            const maxScroll = carousel.scrollWidth - carousel.clientWidth;
            prevBtn.style.opacity = carousel.scrollLeft > 0 ? '1' : '0.5';
            nextBtn.style.opacity = carousel.scrollLeft < maxScroll - 10 ? '1' : '0.5';
        }
        
        carousel.addEventListener('scroll', updateButtons);
        updateButtons();
        
        // Touch/swipe support for mobile
        let startX = 0;
        let scrollLeft = 0;
        let isDown = false;
        
        carousel.addEventListener('mousedown', (e) => {
            isDown = true;
            startX = e.pageX - carousel.offsetLeft;
            scrollLeft = carousel.scrollLeft;
        });
        
        carousel.addEventListener('mouseleave', () => {
            isDown = false;
        });
        
        carousel.addEventListener('mouseup', () => {
            isDown = false;
        });
        
        carousel.addEventListener('mousemove', (e) => {
            if (!isDown) return;
            e.preventDefault();
            const x = e.pageX - carousel.offsetLeft;
            const walk = (x - startX) * 2;
            carousel.scrollLeft = scrollLeft - walk;
        });
    }
    
    // Template card interactions
    const templateCards = document.querySelectorAll('.template-card');
    templateCards.forEach(card => {
        card.addEventListener('click', function(e) {
            // Don't trigger if clicking on overlay buttons
            if (!e.target.closest('.template-overlay')) {
                const templateName = this.querySelector('.template-name').textContent;
                console.log('Selected template:', templateName);
                // You can add navigation logic here
            }
        });
    });
    
    // Preview button functionality - Zoom image
    const previewButtons = document.querySelectorAll('.btn-preview');
    const imageModal = document.getElementById('imageModal');
    const modalImage = document.getElementById('modalImage');
    const modalCaption = document.getElementById('modalCaption');
    const modalClose = document.querySelector('.modal-close');
    
    previewButtons.forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.stopPropagation();
            const card = this.closest('.template-card');
            const image = card.querySelector('.template-image img');
            const templateName = card.querySelector('.template-name').textContent;
            
            if (image && imageModal) {
                modalImage.src = image.src;
                modalImage.alt = image.alt;
                modalCaption.textContent = templateName;
                imageModal.style.display = 'block';
                document.body.style.overflow = 'hidden';
                
                // Reset zoom
                modalImage.classList.remove('zoomed');
            }
        });
    });
    
    // Close modal
    if (modalClose) {
        modalClose.addEventListener('click', function() {
            imageModal.style.display = 'none';
            document.body.style.overflow = 'auto';
            modalImage.classList.remove('zoomed');
        });
    }
    
    // Close modal when clicking outside
    window.addEventListener('click', function(event) {
        if (event.target === imageModal) {
            imageModal.style.display = 'none';
            document.body.style.overflow = 'auto';
            modalImage.classList.remove('zoomed');
        }
    });
    
    // Close modal with Escape key
    document.addEventListener('keydown', function(event) {
        if (event.key === 'Escape' && imageModal.style.display === 'block') {
            imageModal.style.display = 'none';
            document.body.style.overflow = 'auto';
            modalImage.classList.remove('zoomed');
        }
    });
    
    // Zoom in/out on image click
    if (modalImage) {
        modalImage.addEventListener('click', function() {
            this.classList.toggle('zoomed');
        });
    }
    
    // Details button functionality with custom links
    const detailsButtons = document.querySelectorAll('.btn-details');
    detailsButtons.forEach((btn, index) => {
        btn.addEventListener('click', function(e) {
            e.preventDefault();
            e.stopPropagation();
            
            // Get link from href or data-link
            const link = this.getAttribute('href') || this.getAttribute('data-link');
            const originalUrl = window.location.href;
            
            if (link && link.trim() !== '' && link !== '#') {
                // Create URL with parameter to know the original page
                const separator = link.includes('?') ? '&' : '?';
                const urlWithReturn = link + separator + 'return=' + encodeURIComponent(originalUrl);
                
                // Open link in new tab
                window.open(urlWithReturn, '_blank');
            } else {
                // If no link exists, show prompt to enter link
                const card = this.closest('.template-card');
                const templateName = card.querySelector('.template-name').textContent;
                const userLink = prompt(`Enter link for template: ${templateName}\n\n(Please enter full URL, example: https://example.com/template-${index + 1})`);
                
                if (userLink && userLink.trim() !== '') {
                    // Update href
                    this.setAttribute('href', userLink);
                    // Open link in new tab
                    const separator = userLink.includes('?') ? '&' : '?';
                    const urlWithReturn = userLink + separator + 'return=' + encodeURIComponent(originalUrl);
                    window.open(urlWithReturn, '_blank');
                }
            }
        });
    });
    
    // Browse more button
    const browseMoreBtn = document.querySelector('.btn-browse-more');
    if (browseMoreBtn) {
        browseMoreBtn.addEventListener('click', function() {
            alert('Redirecting to all templates page...');
            // window.location.href = '/templates';
        });
    }
    
    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
    
    // Enhanced Scroll Reveal Animation
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                    entry.target.classList.add('revealed');
                }, index * 100);
            }
        });
    }, observerOptions);
    
    // Observe all scroll reveal elements
    const scrollRevealElements = document.querySelectorAll('.scroll-reveal, .scroll-reveal-left, .scroll-reveal-right');
    scrollRevealElements.forEach(el => observer.observe(el));
    
    // Enhanced template cards animation
    templateCards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        card.style.transition = 'opacity 0.8s cubic-bezier(0.4, 0, 0.2, 1), transform 0.8s cubic-bezier(0.4, 0, 0.2, 1)';
        
        // Add stagger delay
        setTimeout(() => {
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
        }, 300 + (index * 150));
        
        observer.observe(card);
        
        // Add tilt effect on mouse move
        card.addEventListener('mousemove', function(e) {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            const rotateX = (y - centerY) / 20;
            const rotateY = (centerX - x) / 20;
            
            card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-12px)`;
        });
        
        card.addEventListener('mouseleave', function() {
            card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateY(0)';
        });
    });
    
    // Parallax effect for hero section
    const heroSection = document.querySelector('.hero-section');
    if (heroSection) {
        window.addEventListener('scroll', function() {
            const scrolled = window.pageYOffset;
            const rate = scrolled * 0.3;
            heroSection.style.transform = `translateY(${rate}px)`;
        });
    }
    
    // Social share functionality
    const socialIcons = document.querySelectorAll('.social-icon');
    socialIcons.forEach(icon => {
        icon.addEventListener('click', function(e) {
            e.preventDefault();
            const platform = this.getAttribute('aria-label');
            const url = window.location.href;
            const title = document.querySelector('.hero-title').textContent;
            
            let shareUrl = '';
            switch(platform) {
                case 'Facebook':
                    shareUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`;
                    break;
                case 'Twitter':
                    shareUrl = `https://twitter.com/intent/tweet?url=${encodeURIComponent(url)}&text=${encodeURIComponent(title)}`;
                    break;
                case 'LinkedIn':
                    shareUrl = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`;
                    break;
            }
            
            if (shareUrl) {
                window.open(shareUrl, '_blank', 'width=600,height=400');
            }
        });
    });
    
    // Get Started button
    const getStartedBtn = document.querySelector('.btn-get-started');
    if (getStartedBtn) {
        getStartedBtn.addEventListener('click', function(e) {
            e.preventDefault();
            alert('Redirecting to registration page...');
            // window.location.href = '/signup';
        });
    }
    
    // Add particles effect to hero section
    function createParticles() {
        const heroSection = document.querySelector('.hero-section');
        if (!heroSection) return;
        
        const particlesContainer = document.createElement('div');
        particlesContainer.className = 'particles';
        
        for (let i = 0; i < 20; i++) {
            const particle = document.createElement('div');
            particle.className = 'particle';
            const size = Math.random() * 4 + 2;
            particle.style.width = size + 'px';
            particle.style.height = size + 'px';
            particle.style.left = Math.random() * 100 + '%';
            particle.style.top = Math.random() * 100 + '%';
            particle.style.animationDelay = Math.random() * 15 + 's';
            particle.style.animationDuration = (Math.random() * 10 + 10) + 's';
            particlesContainer.appendChild(particle);
        }
        
        heroSection.appendChild(particlesContainer);
    }
    createParticles();
    
    // Add mouse cursor effect
    const cursor = document.createElement('div');
    cursor.style.cssText = `
        width: 20px;
        height: 20px;
        border: 2px solid rgba(139, 0, 0, 0.5);
        border-radius: 50%;
        position: fixed;
        pointer-events: none;
        z-index: 9999;
        transition: transform 0.1s ease, opacity 0.3s ease;
        opacity: 0;
    `;
    document.body.appendChild(cursor);
    
    document.addEventListener('mousemove', (e) => {
        cursor.style.left = e.clientX - 10 + 'px';
        cursor.style.top = e.clientY - 10 + 'px';
        cursor.style.opacity = '1';
    });
    
    document.addEventListener('mouseleave', () => {
        cursor.style.opacity = '0';
    });
    
    // Enhance interactive elements with cursor effect
    const interactiveElements = document.querySelectorAll('a, button, .template-card, .carousel-btn');
    interactiveElements.forEach(el => {
        el.addEventListener('mouseenter', () => {
            cursor.style.transform = 'scale(2)';
            cursor.style.borderColor = 'rgba(139, 0, 0, 0.8)';
        });
        el.addEventListener('mouseleave', () => {
            cursor.style.transform = 'scale(1)';
            cursor.style.borderColor = 'rgba(139, 0, 0, 0.5)';
        });
    });
    
    // Add number counter animation for stats
    function animateValue(element, start, end, duration, suffix = '') {
        let startTimestamp = null;
        const step = (timestamp) => {
            if (!startTimestamp) startTimestamp = timestamp;
            const progress = Math.min((timestamp - startTimestamp) / duration, 1);
            const value = Math.floor(progress * (end - start) + start);
            element.textContent = value.toLocaleString('en-US') + suffix;
            if (progress < 1) {
                window.requestAnimationFrame(step);
            }
        };
        window.requestAnimationFrame(step);
    }
    
    // Randomize view counts and ratings for each template
    function randomizeStats() {
        const templateCards = document.querySelectorAll('.template-card');
        templateCards.forEach(card => {
            const statItems = card.querySelectorAll('.stat-item');
            statItems.forEach(item => {
                const icon = item.querySelector('i');
                const statValue = item.querySelector('.stat-value');
                
                if (icon && statValue) {
                    // Random views
                    if (icon.classList.contains('fa-eye')) {
                        // Random number of views from 500 to 3500
                        const randomViews = Math.floor(Math.random() * 3000) + 500;
                        
                        // Format: if >= 1000 then display as K, otherwise display number
                        if (randomViews >= 1000) {
                            const viewsInK = (randomViews / 1000).toFixed(1);
                            // Remove trailing zeros after decimal (1.0K -> 1K, 2.5K stays the same)
                            statValue.textContent = viewsInK.replace(/\.0$/, '') + 'K';
                        } else {
                            statValue.textContent = randomViews.toLocaleString('en-US');
                        }
                    }
                    
                    // Random rating (stars)
                    if (icon.classList.contains('fa-star')) {
                        // Random from 4.0 to 5.0 with 1 decimal place
                        const randomRating = (Math.random() * 1.0 + 4.0).toFixed(1);
                        statValue.textContent = randomRating;
                    }
                }
            });
        });
    }
    
    // Call randomize function when page loads
    randomizeStats();
    
    // Animate stats on scroll
    const statValues = document.querySelectorAll('.stat-value');
    const statObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !entry.target.classList.contains('animated')) {
                entry.target.classList.add('animated');
                const statText = entry.target.textContent;
                
                // Check if it's a K value (views)
                if (statText.includes('K') && !statText.includes('.')) {
                    // Views in K format (like 1.2K, 3K)
                    const value = parseFloat(statText.replace('K', '').replace(',', '.')) * 1000;
                    animateValue(entry.target, 0, value, 1500, '');
                    setTimeout(() => {
                        const finalValue = value / 1000;
                        entry.target.textContent = finalValue.toFixed(1).replace(/\.0$/, '') + 'K';
                    }, 1500);
                } else if (statText.includes('K') && statText.includes('.')) {
                    // Views in K format with decimal
                    const value = parseFloat(statText.replace('K', '').replace(',', '.')) * 1000;
                    animateValue(entry.target, 0, value, 1500, '');
                    setTimeout(() => {
                        const finalValue = value / 1000;
                        entry.target.textContent = finalValue.toFixed(1).replace(/\.0$/, '') + 'K';
                    }, 1500);
                } else if (statText.includes('.')) {
                    // Rating value (like 4.8)
                    const value = parseFloat(statText);
                    animateValue(entry.target, 0, value * 10, 1500, '');
                    setTimeout(() => {
                        entry.target.textContent = value.toFixed(1);
                    }, 1500);
                } else if (!isNaN(parseInt(statText.replace(/[^\d]/g, '')))) {
                    // Regular number (views < 1000)
                    const value = parseInt(statText.replace(/[^\d]/g, '')) || 0;
                    animateValue(entry.target, 0, value, 1500, '');
                }
            }
        });
    }, { threshold: 0.5 });
    
    statValues.forEach(stat => statObserver.observe(stat));
    
    // Add smooth reveal for navigation items on hover
    const navItems = document.querySelectorAll('.nav-item a');
    navItems.forEach(item => {
        item.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-2px)';
        });
        item.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });
    
    // Add scroll-triggered animations for footer
    const footer = document.querySelector('.main-footer');
    if (footer) {
        const footerObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const socialIcons = entry.target.querySelectorAll('.social-icon');
                    socialIcons.forEach((icon, index) => {
                        setTimeout(() => {
                            icon.style.opacity = '1';
                            icon.style.transform = 'translateY(0) scale(1)';
                        }, index * 100);
                        icon.style.opacity = '0';
                        icon.style.transform = 'translateY(20px) scale(0.8)';
                        icon.style.transition = 'all 0.5s cubic-bezier(0.4, 0, 0.2, 1)';
                    });
                }
            });
        }, { threshold: 0.3 });
        
        footerObserver.observe(footer);
    }
    
    // Add loading animation for images
    const images = document.querySelectorAll('img');
    images.forEach(img => {
        img.addEventListener('load', function() {
            this.style.opacity = '0';
            this.style.transition = 'opacity 0.5s ease';
            setTimeout(() => {
                this.style.opacity = '1';
            }, 100);
        });
    });
    
    // Add pulse effect to CTA buttons
    const ctaButtons = document.querySelectorAll('.btn-get-started, .btn-browse-more');
    ctaButtons.forEach(btn => {
        setInterval(() => {
            btn.style.animation = 'pulse 2s ease-in-out';
            setTimeout(() => {
                btn.style.animation = '';
            }, 2000);
        }, 5000);
    });
    
    // Randomize reviews for each template
    function randomizeReviews() {
        const templateCards = document.querySelectorAll('.template-card');
        const templateKeys = ['template1', 'template2', 'template3', 'template4', 'template5'];
        
        templateCards.forEach((card, index) => {
            const templateKey = templateKeys[index];
            if (!templateKey || !reviewsData[templateKey]) return;
            
            const reviewsContainer = card.querySelector('.reviews-list');
            if (!reviewsContainer) return;
            
            // Clear existing reviews
            reviewsContainer.innerHTML = '';
            
            // Get random 9-15 reviews from the data
            const allReviews = reviewsData[templateKey];
            const numReviews = Math.floor(Math.random() * 7) + 9; // Random from 9 to 15
            const selectedReviews = [];
            const usedIndices = new Set();
            
            // Randomly select reviews without duplicates
            while (selectedReviews.length < numReviews && selectedReviews.length < allReviews.length) {
                const randomIndex = Math.floor(Math.random() * allReviews.length);
                if (!usedIndices.has(randomIndex)) {
                    usedIndices.add(randomIndex);
                    selectedReviews.push(allReviews[randomIndex]);
                }
            }
            
            // Shuffle the selected reviews
            selectedReviews.sort(() => Math.random() - 0.5);
            
            // Update review count
            const reviewCount = card.querySelector('.reviews-count');
            if (reviewCount) {
                reviewCount.textContent = `${numReviews} reviews`;
            }
            
            // Create review items
            selectedReviews.forEach(review => {
                const reviewItem = document.createElement('div');
                reviewItem.className = 'review-item';
                
                const starsHtml = '★'.repeat(review.stars) + '☆'.repeat(5 - review.stars);
                
                reviewItem.innerHTML = `
                    <div class="review-avatar">${review.avatar}</div>
                    <div class="review-content">
                        <div class="review-header">
                            <span class="review-name">${review.name}</span>
                            <div class="review-stars">${starsHtml}</div>
                        </div>
                        <p class="review-text">${review.text}</p>
                        <span class="review-date">${review.date}</span>
                    </div>
                `;
                
                reviewsContainer.appendChild(reviewItem);
            });
        });
    }
    
    // Call randomize reviews after page load
    setTimeout(() => {
        if (typeof reviewsData !== 'undefined') {
            randomizeReviews();
        }
    }, 100);
    
    console.log('✨ All animations and effects loaded successfully!');
});
