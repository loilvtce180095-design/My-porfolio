const menuBtn = document.querySelector('.menu-btn');
const nav = document.querySelector('nav');

menuBtn.addEventListener('click', () => {
    nav.classList.toggle('active');
});

window.addEventListener('scroll', () => {

    const header = document.querySelector('header');

    if(window.scrollY > 50){
        header.style.background = "rgba(2,6,23,.95)";
    }
    else{
        header.style.background = "rgba(15,23,42,.8)";
    }

});