function addTask() {
  let taskInput = document.getElementById("taskInput");
  let taskDate = document.getElementById("taskDate");

  let taskText = taskInput.value.trim();
  let taskTime = taskDate.value;

  if (taskText === "") {
    alert("Please enter a task!");
    return;
  }

  let li = document.createElement("li");

  let taskInfo = document.createElement("div");
  taskInfo.className = "task-info";

  let taskTitle = document.createElement("p");
  taskTitle.innerText = taskText;

  let dateText = document.createElement("small");
  dateText.innerText = taskTime
    ? "📅 " + new Date(taskTime).toLocaleString()
    : "No Date & Time";

  taskInfo.appendChild(taskTitle);
  taskInfo.appendChild(dateText);

  let buttonDiv = document.createElement("div");
  buttonDiv.className = "task-buttons";

  // Complete Button
  let completeBtn = document.createElement("button");
  completeBtn.innerText = "✔";
  completeBtn.className = "complete-btn";

  completeBtn.onclick = function () {
    taskTitle.classList.toggle("completed");
  };

  // Edit Button
  let editBtn = document.createElement("button");
  editBtn.innerText = "✏";
  editBtn.className = "edit-btn";

  editBtn.onclick = function () {
    let updatedTask = prompt("Edit your task", taskTitle.innerText);

    if (updatedTask !== null && updatedTask.trim() !== "") {
      taskTitle.innerText = updatedTask;
    }
  };

  // Delete Button
  let deleteBtn = document.createElement("button");
  deleteBtn.innerText = "🗑";
  deleteBtn.className = "delete-btn";

  deleteBtn.onclick = function () {
    li.remove();
  };

  buttonDiv.appendChild(completeBtn);
  buttonDiv.appendChild(editBtn);
  buttonDiv.appendChild(deleteBtn);

  li.appendChild(taskInfo);
  li.appendChild(buttonDiv);

  document.getElementById("taskList").appendChild(li);

  // Clear Inputs
  taskInput.value = "";
  taskDate.value = "";
}