async function loadChannels() {
  setLoader(true);
  hideError();
  try {
    const users = await fetchData("/users");
    const grid = document.getElementById("users-grid");
    grid.innerHTML = "";

    users.forEach(function (user) {
      const card = document.createElement("div");
      card.className = "channel-card";

      const avatar = document.createElement("div");
      avatar.className = "big-avatar";
      avatar.textContent = user.name.charAt(0).toUpperCase();

      const name = document.createElement("h3");
      name.textContent = user.name;

      const username = document.createElement("p");
      username.textContent = "@" + user.username;

      const email = document.createElement("p");
      email.textContent = user.email;

      const btn = document.createElement("button");
      btn.className = "subscribe-style-btn view-profile-btn";
      btn.textContent = "View Profile";
      btn.setAttribute("data-userid", user.id);

      card.appendChild(avatar);
      card.appendChild(name);
      card.appendChild(username);
      card.appendChild(email);
      card.appendChild(btn);

      grid.appendChild(card);
    });
  } catch (err) {
    showError("Failed to load channels.");
  } finally {
    setLoader(false);
  }
}

async function openChannelProfile(userId) {
  setLoader(true);
  hideError();
  try {
    const user = await fetchData("/users/" + userId);
    const userPosts = await fetchData("/posts?userId=" + userId);

    const banner = document.getElementById("channel-banner");
    banner.innerHTML = "";

    const title = document.createElement("h2");
    title.textContent = user.name + " (@" + user.username + ")";

    const info1 = document.createElement("p");
    info1.style.marginTop = "8px";
    info1.textContent = "Email: " + user.email + " | Website: " + user.website;

    const info2 = document.createElement("p");
    info2.textContent =
      "City: " + user.address.city + " | Company: " + user.company.name;

    banner.appendChild(title);
    banner.appendChild(info1);
    banner.appendChild(info2);

    const postsGrid = document.getElementById("channel-posts-grid");
    postsGrid.innerHTML = "";

    userPosts.forEach(function (post) {
      const card = document.createElement("div");
      card.className = "video-card";

      const thumb = document.createElement("div");
      thumb.className = "thumbnail-box";

      const badge = document.createElement("span");
      badge.className = "thumb-id";
      badge.textContent = "POST #" + post.id;

      const preview = document.createElement("p");
      preview.className = "thumb-snippet";
      preview.textContent = post.body.slice(0, 85) + "...";

      thumb.appendChild(badge);
      thumb.appendChild(preview);

      const postTitle = document.createElement("h3");
      postTitle.style.fontSize = "15px";
      postTitle.textContent = post.title;

      card.appendChild(thumb);
      card.appendChild(postTitle);
      postsGrid.appendChild(card);
    });

    document.getElementById("users-grid").classList.add("hidden");
    document.getElementById("channel-detail").classList.remove("hidden");
  } catch (err) {
    showError("Could not load user profile.");
  } finally {
    setLoader(false);
  }
}
