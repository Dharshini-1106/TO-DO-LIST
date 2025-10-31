const form = document.getElementById("taskForm");
const list = document.getElementById("taskList");

async function loadTasks() {
  const res = await fetch("/tasks");
  const tasks = await res.json();

  list.innerHTML = "";
  tasks.forEach(t => {
    const li = document.createElement("li");
    li.innerHTML = `
      <b>${t.task}</b> - ${t.date} - ${t.priority} - ${t.status}
      <button onclick="editTask('${t._id}')">Edit</button>
      <button onclick="deleteTask('${t._id}')">Delete</button>
    `;
    list.appendChild(li);
  });
}

// Add task
form.addEventListener("submit", async (e) => {
  e.preventDefault();
  const newTask = {
    task: document.getElementById("task").value,
    date: document.getElementById("date").value,
    priority: document.getElementById("priority").value,
    status: document.getElementById("status").value,
  };

  await fetch("/tasks", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(newTask),
  });

  form.reset();
  loadTasks();
});

// Delete task
async function deleteTask(id) {
  await fetch(`/tasks/${id}`, { method: "DELETE" });
  loadTasks();
}

// Edit task
function editTask(id) {
  window.location.href = `edit.html?id=${id}`;
}

loadTasks();
