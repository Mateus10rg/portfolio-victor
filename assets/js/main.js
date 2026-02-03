AOS.init({
    duration: 1000, // Duração da animação em milissegundos
    once: true,     // Animar apenas uma vez
    offset: 100     // Começar a animar 100px antes do elemento aparecer
});
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});