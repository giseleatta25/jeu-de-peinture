const boxes = document.querySelectorAll('.box');
let color = 'green';

const reset_boxes = document.querySelector('#reset-boxes-color');
reset_boxes.addEventListener('click', () => {
    for (const box of boxes) {
        box.style.backgroundColor = 'rgb(23, 65, 65)';
    }
    color = 'green';
});

const colorButtons = document.querySelectorAll('.boxes-color');
for (const btn of colorButtons) {
    btn.addEventListener('click', (e) => {
        color = e.target.getAttribute('data-color');
    });
}

for (const box of boxes) {
    box.addEventListener('click', (e) => {
        e.target.style.backgroundColor = color;
    });
}
