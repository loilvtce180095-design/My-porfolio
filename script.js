// Hiệu ứng xuất hiện khi cuộn

const cards = document.querySelectorAll(
'.card, .project-card, .about-container'
);

window.addEventListener('scroll', () => {

    cards.forEach(item => {

        const position = item.getBoundingClientRect().top;
        const screen = window.innerHeight;

        if(position < screen - 100){
            item.classList.add('show');
        }

    });

});