let allTodos = [];

async function loadTodos() {
  setLoader(true);
  hideError();
  try {
    allTodos = await fetchData("/todos");
    updateTodoCounters(allTodos);
    renderTodos(allTodos);
  } catch (err) {
    showError("Failed to load tasks.");
  } finally {
    setLoader(false);
  }
}


function updateTodoCounters(todos) {
  const total = todos.length;
  const completed = todos.filter(function (t) {
    return t.completed === true;
  }).length;
  const pending = total - completed;

  document.getElementById("total-count").textContent = total;
  document.getElementById("done-count").textContent = completed;
  document.getElementById("pending-count").textContent = pending;
}


function renderTodos(todosList) {
  const listContainer = document.getElementById("todos-list");
  listContainer.innerHTML = "";

  todosList.forEach(function (todo) {
    const row = document.createElement("div");
    row.className = "todo-row";

    const title = document.createElement("span");
    title.textContent = todo.title;

    const badge = document.createElement("span");
    if (todo.completed) {
      badge.className = "badge-completed";
      badge.textContent = "Completed";
    } else {
      badge.className = "badge-pending";
      badge.textContent = "Pending";
    }

    row.appendChild(title);
    row.appendChild(badge);
    listContainer.appendChild(row);
  });
}


function filterTodos(status) {
  if (status === "all") {
    renderTodos(allTodos);
  } else if (status === "completed") {
    const doneList = allTodos.filter(function (t) {
      return t.completed === true;
    });
    renderTodos(doneList);
  } else if (status === "pending") {
    const pendingList = allTodos.filter(function (t) {
      return t.completed === false;
    });
    renderTodos(pendingList);
  }
}
