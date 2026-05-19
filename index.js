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
    renderTasks();
    
});


function renderTasks() {
    result.innerHTML = '';

    tasks.forEach((task, index) => {
        const li = document.createElement('li');
        li.className = 'task';

        const span = document.createElement('span');
        span.textContent = task;

        const deleteBtn = document.createElement('button');
        deleteBtn.textContent = 'X';
        deleteBtn.style.backgroundColor = 'red';

        deleteBtn.addEventListener('click', () => {
            tasks.splice(index, 1);
            renderTasks();
        });

        li.appendChild(span);
        li.appendChild(deleteBtn);

        result.appendChild(li);
    });
}