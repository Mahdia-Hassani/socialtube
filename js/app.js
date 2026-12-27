const sideButtons = document.querySelectorAll(".side-link");
const pages = document.querySelectorAll(".page");

sideButtons.forEach(function (btn) {
  btn.addEventListener("click", function () {
    sideButtons.forEach(function (b) {
      b.classList.remove("active");
    });
    btn.classList.add("active");

    const targetPage = btn.getAttribute("data-page");
    pages.forEach(function (p) {
      p.classList.add("hidden");
    });
    document.getElementById(targetPage).classList.remove("hidden");

    if (targetPage === "channels-page") {
      document.getElementById("users-grid").classList.remove("hidden");
      document.getElementById("channel-detail").classList.add("hidden");
      loadChannels();
    } else if (targetPage === "tasks-page") {
      loadTodos();
    }
  });
});

document.getElementById("search-input").addEventListener("input", filterPosts);
document
  .getElementById("author-filter")
  .addEventListener("change", filterPosts);

document.getElementById("clear-btn").addEventListener("click", function () {
  document.getElementById("search-input").value = "";
  document.getElementById("author-filter").value = "all";
  displayPosts(allPosts);
});

document.getElementById("posts-grid").addEventListener("click", function (e) {
  if (e.target.classList.contains("details-action-btn")) {
    const postId = e.target.getAttribute("data-id");
    openWatchPage(postId);
  }
});

document.getElementById("back-home-btn").addEventListener("click", function () {
  document.getElementById("watch-page").classList.add("hidden");
  document.getElementById("home-page").classList.remove("hidden");
});
document.getElementById("users-grid").addEventListener("click", function (e) {
  if (e.target.classList.contains("view-profile-btn")) {
    const userId = e.target.getAttribute("data-userid");
    openChannelProfile(userId);
  }
});

document
  .getElementById("back-channels-btn")
  .addEventListener("click", function () {
    document.getElementById("channel-detail").classList.add("hidden");
    document.getElementById("users-grid").classList.remove("hidden");
  });

const todoTabs = document.querySelectorAll(".chip-btn");
todoTabs.forEach(function (tab) {
  tab.addEventListener("click", function () {
    todoTabs.forEach(function (t) {
      t.classList.remove("active");
    });
    tab.classList.add("active");

    const status = tab.getAttribute("data-filter");
    filterTodos(status);
  });
});

loadFeed();
