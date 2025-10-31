const form = document.getElementById("editForm");
const id = new URLSearchParams(window.location.search).get("id");
async function loadTask() {
  const res = await fetch(`/tasks/${id}`);
  const task = await res.json();

  document.getElementById("task").value = task.task;
  document.getElementById("date").value = task.date;
  document.getElementById("priority").value = task.priority;
  document.getElementById("status").value = task.status;
}

form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const updatedTask = {
    task: document.getElementById("task").value,
    date: document.getElementById("date").value,
    priority: document.getElementById("priority").value,
    status: document.getElementById("status").value,
  };

  await fetch(`/tasks/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(updatedTask),
  });

  alert("Task updated successfully!");
  window.location.href = "index.html";
});

loadTask();
