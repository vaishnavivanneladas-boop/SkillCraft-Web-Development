function addTask(){

    const taskInput =
    document.getElementById("taskInput");

    const taskDate =
    document.getElementById("taskDate");

    const taskTime =
    document.getElementById("taskTime");

    if(taskInput.value.trim() === ""){
        alert("Enter a task");
        return;
    }

    const li = document.createElement("li");

    li.innerHTML = `
        <div>
            <strong>${taskInput.value}</strong><br>
            <small>
                ${taskDate.value}
                ${taskTime.value}
            </small>
        </div>

        <div class="actions">
            <button class="complete"
            onclick="completeTask(this)">
            Complete
            </button>

            <button class="edit"
            onclick="editTask(this)">
            Edit
            </button>

            <button class="delete"
            onclick="deleteTask(this)">
            Delete
            </button>
        </div>
    `;

    document
    .getElementById("taskList")
    .appendChild(li);

    taskInput.value = "";
    taskDate.value = "";
    taskTime.value = "";
}

function completeTask(button){
    button.parentElement.parentElement
    .classList.toggle("completed");
}

function deleteTask(button){
    button.parentElement.parentElement.remove();
}

function editTask(button){

    const task =
    button.parentElement.previousElementSibling;

    const newTask =
    prompt(
        "Edit Task",
        task.querySelector("strong").innerText
    );

    if(newTask){
        task.querySelector("strong")
        .innerText = newTask;
    }
}