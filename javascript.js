document.addEventListener('DOMContentLoaded', function () {
    const main = document.getElementById('Food');
    const thumb1 = document.getElementById('Food1');
    const thumb2 = document.getElementById('Food2');

    const img1 = 'Food.jpg.jpg';
    const img2 = 'Food2.jpg.jpg';

    if (!main) {
        console.warn('Main element #Food not found.');
        return;
    }

    if (thumb1) {
        thumb1.addEventListener('click', function () {
            main.style.backgroundImage = `url('${img1}')`;
        });
    } 

    if (thumb2) {
        thumb2.addEventListener('click', function () {
            main.style.backgroundImage = `url('${img2}')`;
        });
    } 

});