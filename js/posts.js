let allPosts = [];
let allUsers = [];

async function loadFeed() {
  setLoader(true);
  hideError();
  try {
    allPosts = await fetchData("/posts");
    allUsers = await fetchData("/users");

    fillChannelSelect(allUsers);
    displayPosts(allPosts);
  } catch (err) {
    showError("Could not load feed. Check your connection and try again.");
  } finally {
    setLoader(false);
  }
}

function fillChannelSelect(users) {
  const select = document.getElementById("author-filter");
  users.forEach(function (user) {
    const option = document.createElement("option");
    option.value = user.id;
    option.textContent = user.name;
    select.appendChild(option);
  });
}


function findUserById(userId) {
  return allUsers.find(function (u) {
    return u.id === userId;
  });
}


function displayPosts(postsList) {
  const grid = document.getElementById("posts-grid");
  grid.innerHTML = "";

  if (postsList.length === 0) {
    const msg = document.createElement("p");
    msg.textContent = "No Results Found";
    grid.appendChild(msg);
    return;
  }

  postsList.forEach(function (post) {
    const author = findUserById(post.userId);
    const authorName = author ? author.name : "Unknown Channel";
    const firstLetter = authorName.charAt(0).toUpperCase();

    const card = document.createElement("div");
    card.className = "video-card";

    const thumb = document.createElement("div");
    thumb.className = "thumbnail-box";

    const thumbTop = document.createElement("div");
    thumbTop.className = "thumb-top";

    const badge = document.createElement("span");
    badge.className = "thumb-id";
    badge.textContent = "POST #" + post.id;
    thumbTop.appendChild(badge);

    const preview = document.createElement("p");
    preview.className = "thumb-snippet";
    preview.textContent = post.body.slice(0, 85) + "...";

    thumb.appendChild(thumbTop);
    thumb.appendChild(preview);

    const meta = document.createElement("div");
    meta.className = "video-meta";

    const avatar = document.createElement("div");
    avatar.className = "channel-avatar";
    avatar.textContent = firstLetter;

    const details = document.createElement("div");
    details.className = "video-details";

    const title = document.createElement("h3");
    title.textContent = post.title;

    const channel = document.createElement("span");
    channel.className = "channel-subtext";
    channel.textContent = authorName;

    const btn = document.createElement("button");
    btn.className = "details-action-btn";
    btn.textContent = "View Details";
    btn.setAttribute("data-id", post.id);

    details.appendChild(title);
    details.appendChild(channel);
    details.appendChild(btn);

    meta.appendChild(avatar);
    meta.appendChild(details);

    card.appendChild(thumb);
    card.appendChild(meta);
    grid.appendChild(card);
  });
}


function filterPosts() {
  const text = document.getElementById("search-input").value.toLowerCase();
  const channelId = document.getElementById("author-filter").value;

  const result = allPosts.filter(function (post) {
    const matchTitle = post.title.toLowerCase().includes(text);
    const matchAuthor = channelId === "all" || post.userId == channelId;
    return matchTitle && matchAuthor;
  });

  displayPosts(result);
}

async function openWatchPage(postId) {
  setLoader(true);
  hideError();
  try {
    const post = await fetchData("/posts/" + postId);
    const comments = await fetchData("/posts/" + postId + "/comments");

    const author = findUserById(post.userId);
    const authorName = author ? author.name : "Unknown Channel";

    const watchBox = document.getElementById("watch-box");
    watchBox.innerHTML = "";

    const frame = document.createElement("div");
    frame.className = "player-frame";
    frame.textContent = post.body;

    const title = document.createElement("h2");
    title.className = "watch-title";
    title.textContent = post.title;

    const channelBar = document.createElement("div");
    channelBar.className = "watch-channel-bar";

    const avatar = document.createElement("div");
    avatar.className = "channel-avatar";
    avatar.textContent = authorName.charAt(0).toUpperCase();

    const nameEl = document.createElement("strong");
    nameEl.textContent = authorName;

    channelBar.appendChild(avatar);
    channelBar.appendChild(nameEl);

    watchBox.appendChild(frame);
    watchBox.appendChild(title);
    watchBox.appendChild(channelBar);

    const commentsBox = document.getElementById("comments-box");
    commentsBox.innerHTML = "";

    comments.forEach(function (item) {
      const row = document.createElement("div");
      row.className = "comment-item";

      const cName = document.createElement("h4");
      cName.textContent = item.name;

      const cEmail = document.createElement("small");
      cEmail.textContent = item.email;

      const cBody = document.createElement("p");
      cBody.textContent = item.body;

      row.appendChild(cName);
      row.appendChild(cEmail);
      row.appendChild(cBody);
      commentsBox.appendChild(row);
    });


    document.getElementById("home-page").classList.add("hidden");
    document.getElementById("watch-page").classList.remove("hidden");
  } catch (err) {
    showError("Failed to load post details.");
  } finally {
    setLoader(false);
  }
}
