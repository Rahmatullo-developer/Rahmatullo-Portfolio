// Toggle navbar icon
let menuIcon = document.querySelector('#menu-open-button');
let navbar = document.querySelector('.nav');

menuIcon.onclick = () => {
    menuIcon.classList.toggle('bx-x');
    navbar.classList.toggle('active')
}

// Scroll sections
let sections = document.querySelectorAll('section');
let navLInks = document.querySelectorAll('header nav a');

window.onscroll = () => {
    sections.forEach(sec => {
        let top = window.scrollY;
        let offset = sec.offsetTop - 150;
        let height = sec.offsetHeight;
        let id = sec.getAttribute('id');

        if(top >= offset && top < offset + height) {
            navLInks.forEach(links => {
                links.classList.remove('active');
                document.querySelector('header nav a[href*=' + id + ']').classList.add('active')
            })
        }
    }) 

    // Sticky navbar
    let header = document.querySelector('header');
    header.classList.toggle('sticky', window.scrollY > 100)

    // Remove toogle icon navbar
    menuIcon.classList.remove('bx-x');
    navbar.classList.remove('active')
}

// Scrool reveal
 ScrollReveal({ 
    // reset: true,
    distance: '50px',
    duration: 2000,
    delay: 200
});
ScrollReveal().reveal('.home__content, .heading', { origin: 'top' });
ScrollReveal().reveal('.home__img, .services__container, .portfolio__box, .contact form', { origin: 'bottom' });
ScrollReveal().reveal('.home__content h1, .about__img', { origin: 'left' });
ScrollReveal().reveal('.home__content p, .about__content', { origin: 'right' });


// Typed js
const typed = new Typed('.multiple__text', {
    strings: ['Frontend developer'],
    typeSpeed: 100,
    backSpeed: 100,
    backDelay: 1000,
    loop: true
})