// Animasi scroll untuk artikel
document.addEventListener('DOMContentLoaded', function() {
    const articles = document.querySelectorAll('.article');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, {
        threshold: 0.1 // Muncul saat 10% artikel terlihat
    });

    articles.forEach(article => {
        observer.observe(article);
    });
});