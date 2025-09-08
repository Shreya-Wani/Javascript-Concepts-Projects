const toggleBtn = document.querySelector('#toggleButton');
const switchText = document.querySelector('#status');
const bulbToggle = document.querySelector('#bulb');


toggleBtn.addEventListener('click', () => {
    if (toggleBtn.innerText === 'Turn On'){
        toggleBtn.innerText = 'Turn Off';
        switchText.innerText = 'Status: On';
        bulbToggle.classList.remove('off');
        document.body.classList.add('dark-mode');
    }
    else {
        toggleBtn.innerText = 'Turn On';
        switchText.innerText = 'Status: Off';
        bulbToggle.classList.add('off');
        document.body.classList.remove('dark-mode');

    }
}
);




