function addTask() {
  let input = document.getElementById("taskInput");
  let text = input.value;

  let date = document.getElementById("taskDate").value;
  let category = document.getElementById("category").value;

  if (text === "") return;

  let li = document.createElement("li");

  let checkbox = document.createElement("input");
  checkbox.type = "checkbox";

  let span = document.createElement("span");
  span.textContent =
    category + " - " + text + (date ? " (📅 " + date + ")" : "");

  checkbox.onchange = function () {
    span.style.textDecoration = checkbox.checked ? "line-through" : "none";
    saveTasks();
  };

  let delBtn = document.createElement("button");
  delBtn.textContent = "❌";
  delBtn.onclick = function () {
    li.remove();
    saveTasks();
  };

  li.appendChild(checkbox);
  li.appendChild(span);
  li.appendChild(delBtn);

  document.getElementById("taskList").appendChild(li);

  input.value = "";
  document.getElementById("taskDate").value = "";

  saveTasks();
}

function saveTasks() {
  localStorage.setItem("tasks", document.getElementById("taskList").innerHTML);
}

window.onload = function () {
  document.getElementById("taskList").innerHTML =
    localStorage.getItem("tasks") || "";
};

function toggleDarkMode() {
  document.body.classList.toggle("light-mode");
}S