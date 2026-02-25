// FADE-IN ON SCROLL
const faders = document.querySelectorAll('.fade-in');
const appearOptions = { threshold: 0.2, rootMargin: "0px 0px -50px 0px" };
const appearOnScroll = new IntersectionObserver(function (entries, observer) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('show');
            observer.unobserve(entry.target);
        }
    });
}, appearOptions);
faders.forEach(fader => appearOnScroll.observe(fader));

// TYPING EFFECT
const roles = ["Full Stack Developer", "React Enthusiast", "Problem Solver"];
let currentRole = 0, charIndex = 0;
const typedText = document.getElementById('typed-text');

function type() {
    if (charIndex < roles[currentRole].length) {
        typedText.textContent += roles[currentRole].charAt(charIndex);
        charIndex++;
        setTimeout(type, 120);
    } else { setTimeout(erase, 2000); }
}

function erase() {
    if (charIndex > 0) {
        typedText.textContent = roles[currentRole].substring(0, charIndex - 1);
        charIndex--;
        setTimeout(erase, 80);
    } else {
        currentRole++;
        if (currentRole >= roles.length) currentRole = 0;
        setTimeout(type, 500);
    }
}

document.addEventListener("DOMContentLoaded", () => { type(); });

// SCROLL SPY NAVBAR
const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll("nav a");
window.addEventListener("scroll", () => {
    let current = "";
    sections.forEach(section => {
        const sectionTop = section.offsetTop - 80;
        if (pageYOffset >= sectionTop) current = section.getAttribute("id");
    });
    navLinks.forEach(link => {
        link.classList.remove("active");
        if (link.getAttribute("href") === "#" + current) link.classList.add("active");
    });
});
const skills = {
    html: { color: '#E34F26', logo: 'https://cdn.jsdelivr.net/npm/simple-icons@v9/icons/html5.svg' },
    css: { color: '#1572B6', logo: 'https://cdn.jsdelivr.net/npm/simple-icons@v9/icons/css3.svg' },
    javascript: { color: '#F7DF1E', logo: 'https://cdn.jsdelivr.net/npm/simple-icons@v9/icons/javascript.svg' },
    react: { color: '#61DAFB', logo: 'https://cdn.jsdelivr.net/npm/simple-icons@v9/icons/react.svg' },
    nodejs: { color: '#339933', logo: 'https://cdn.jsdelivr.net/npm/simple-icons@v9/icons/node-dot-js.svg' },
    python: { color: '#3776AB', logo: 'https://cdn.jsdelivr.net/npm/simple-icons@v9/icons/python.svg' }
};

document.querySelectorAll('.skill-card').forEach(card => {
    const skill = card.getAttribute('data-skill');
    if (skills[skill]) {
        card.style.backgroundColor = skills[skill].color;
        card.querySelector('.skill-icon').style.backgroundImage = `url(${skills[skill].logo})`;
        // Optional: if logo is too bright on light backgrounds
        if (skill === 'javascript' || skill === 'react') card.querySelector('.skill-name').style.color = '#000';
    }
});