const allItems = document.querySelectorAll('.item');
const todoBoard = document.getElementById('to-do-board');
const task = document.getElementById('todo-task');
const addTaskBtn = document.getElementById('add-task-btn');
let allBoards = document.querySelectorAll('.board');
const newboard = document.getElementById('new-board');
let deleteTask = document.querySelectorAll('.delete-task-btn');


function draggables(goals) {
    goals.addEventListener('dragstart', () => {
        goals.classList.add('dragging');
    })
    goals.addEventListener('dragend', () => {
        goals.classList.remove('dragging');
    })
}

addTaskBtn.addEventListener('click', () => {
    const taskInput = prompt("Enter task...");
    if (!taskInput) return;

    const newTask = document.createElement('p');
    newTask.classList.add('item');
    newTask.setAttribute('draggable', true);
    newTask.innerHTML = `${taskInput} <button class="delete-task-btn"><i class="fa-solid fa-trash"></i></button>`;


    draggables(newTask);
    task.appendChild(newTask);
    attachDeleteEvent(newTask.querySelector('.delete-task-btn')); 
});

allItems.forEach(draggables);

function attachDragOverEvent() {
    allBoards.forEach((board) => {
        board.addEventListener('dragover', (event) => {
            event.preventDefault(); 
            const draggingElement = document.querySelector('.dragging');
            board.appendChild(draggingElement);
        });
    });
}

function attachDeleteEvent(deleteButton) {
    deleteButton.addEventListener('click', () => {
        deleteButton.parentElement.remove();
    });
}

deleteTask.forEach(attachDeleteEvent); 

attachDragOverEvent();

newboard.addEventListener('click', () => {
    const boardName = prompt("Enter board name...");
    if (!boardName) return;
    const newBoard = document.createElement('div');
    const boardTitle = document.createElement('h4');
    boardTitle.classList.add('heading');
    boardTitle.innerText = boardName;
    newBoard.appendChild(boardTitle);
    newBoard.classList.add('board');
    newBoard.id = 'new-added-board';
    document.querySelector('.container').appendChild(newBoard);

    allBoards = document.querySelectorAll('.board');
    attachDragOverEvent();
});


