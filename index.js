const tasks = [];

const input = document.getElementById('input');
const submitButton = document.getElementById('submit');
const displayAllButton = document.getElementById('displayAll');
const result = document.getElementById('result');

submitButton.addEventListener('click', (e) => {
    e.preventDefault();
    if (input.value.trim() === '') {
        alert('Vui long nhap cong viec!');
        return;
    }
    tasks.push(input.value);
    input.value = '';
    
});

displayAllButton.addEventListener('click', () => {
    result.innerHTML = '';

    tasks.forEach(task => {
        const div = document.createElement('div');
        div.className = 'task';
        div.textContent = task;

        result.appendChild(div);
    });
});