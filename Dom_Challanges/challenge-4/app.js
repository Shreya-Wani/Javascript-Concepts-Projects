const addTaskButton = document.getElementById('addButton')
const taskList  = document.getElementById('taskList')
const taskInput = document.getElementById('taskInput')
const emptyList = document.querySelector('.empty-list')

function addTask(){
    const task = taskInput.value.trim()
    if(!task){
        alert('Please enter a task!')
        return
    }
    if(emptyList){
        emptyList.style.display = 'none'
    }
    createTaskElement(task)
    taskInput.value = ''
    taskInput.focus()
}

function createTaskElement(task){
    const taskElement = document.createElement('li')
    taskElement.className = 'task-item'
    taskElement.innerHTML = `
    <input type="checkbox" class="complete-checkbox">
    <span class="task-text">${task}</span>
    <button class="delete-button">Delete</button>
    `
    const completeCheckbox = taskElement.querySelector('.complete-checkbox')
    const deleteButton = taskElement.querySelector('.delete-button')

    taskList.appendChild(taskElement)

    setupDeleteTask(deleteButton, taskElement)
    checkTask(completeCheckbox, taskElement)
    totalTasks()

    return taskElement
}

function setupDeleteTask(deleteButton, taskElement){
    deleteButton.addEventListener('click', function(){
        deleteTask(taskElement)
    })
}

function deleteTask(taskElement){
    taskList.removeChild(taskElement)
    totalTasks()
    completedTasks()
    if (taskList.children.length === 1) {
        emptyList.style.display = 'block'
    }
}

function checkTask(completeCheckbox, taskElement){
    completeCheckbox.addEventListener('change', function(){
        completeTask(taskElement)
    })
}

function completeTask(taskElement){
    // if(taskElement.classList.contains('completed')){
    //     taskElement.classList.remove('completed')
    // } else {
    //     taskElement.classList.add('completed')
    // }
    taskElement.classList.toggle('completed');
    completedTasks()
}

function totalTasks(){
    document.getElementById('totalTasks').innerText = Total tasks: ${taskList.children.length-1}
}

function completedTasks(){
    const completed = document.querySelectorAll('.completed')
    document.getElementById('completedTasks').innerText = Completed: ${completed.length}
}

addTaskButton.addEventListener('click', addTask)
taskInput.addEventListener('keypress', function(e) {
    if(e.key === 'Enter') {
        addTask()
    }
})
