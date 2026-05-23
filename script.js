document.addEventListener('DOMContentLoaded', function() {
    // معالجة نموذج عرض السعر في الصفحة الرئيسية
    const quoteForm = document.getElementById('quoteForm');
    if (quoteForm) {
        const feedback = document.getElementById('formFeedback');
        quoteForm.addEventListener('submit', function(e) {
            e.preventDefault();
            if (feedback) {
                feedback.textContent = 'تم استلام طلبك بنجاح! سنتواصل معك قريباً.';
                feedback.style.color = '#10B981';
                quoteForm.reset();
                setTimeout(() => {
                    feedback.textContent = '';
                }, 5000);
            }
        });
    }

    // معالجة نموذج صفحة التواصل (غير مفعل أيضاً)
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        const feedback = document.getElementById('formFeedback');
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            if (feedback) {
                feedback.textContent = 'تم استلام استفسارك! سنتواصل معك قريباً.';
                feedback.style.color = '#10B981';
                contactForm.reset();
                setTimeout(() => {
                    feedback.textContent = '';
                }, 5000);
            }
        });
    }

    // تأثير ظهور تدريجي مع احترام تفضيلات الحركة
    if ('IntersectionObserver' in window) {
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }
            });
        }, observerOptions);

        const elements = document.querySelectorAll('.service-card, .step, .testimonial-card, .gallery-grid img, .gallery-item, .vision-card, .trust-item, .detail-item, .contact-list li');
        elements.forEach(el => {
            el.style.opacity = '0';
            el.style.transform = 'translateY(20px)';
            el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
            observer.observe(el);
        });
    }
});