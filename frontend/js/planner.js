function addTask() {
  const task = document.getElementById("task").value;
  const date = document.getElementById("date").value;

  if (!task || !date) {
    alert("Please fill all fields");
    return;
  }

  const li = document.createElement("li");
  li.innerText = `${task} - ${date}`;
  document.getElementById("taskList").appendChild(li);

  document.getElementById("task").value = "";
  document.getElementById("date").value = "";
}