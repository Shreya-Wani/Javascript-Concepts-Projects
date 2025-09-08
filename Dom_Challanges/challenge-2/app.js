const redBtn = document.querySelector('#redButton');
const greenBtn = document.querySelector('#greenButton');
const blueBtn = document.querySelector('#blueButton');
const purpleBtn = document.querySelector('#purpleButton');
const heading = document.querySelector('h1');
const resetBtn = document.querySelector('#resetButton');

redBtn.addEventListener('click', () => {
    heading.style.color = 'red';
});

greenBtn.addEventListener('click', () => {
    heading.style.color = 'green';
});

blueBtn.addEventListener('click', () => {
    heading.style.color = 'blue';
});

purpleBtn.addEventListener('click', () => {
    heading.style.color = 'purple';
});

resetBtn.addEventListener('click', () => {
    heading.style.color = 'black';
});
