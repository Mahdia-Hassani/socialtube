# SocialTube Social Media Dashboard

A dynamic frontend web application built with **HTML5, CSS3, and Vanilla JavaScript** using the **JSONPlaceholder REST API**.

For the design, I took inspiration from **YouTube's Dark Mode** to give the dashboard a clean, modern layout complete with a top search bar, sidebar navigation, video-style post cards, and channel profiles all written from scratch without any CSS or JS frameworks.

## Main Features

- **Home (Posts Feed):** Fetches all 100 posts and matches each post's `userId` with the corresponding author name.
- **Live Search & Channel Filter:** Filters posts instantly by title and author using in-memory array methods (`filter()`) without extra API calls.
- **Watch View (Post Details & Comments):** Opens the full post content along with all reader comments when clicking **View Details**.
- **Subscriptions (Users & Profiles):** Displays all 10 users as channels and opens a detailed profile page with their contact info and personal posts.
- **Watch Later (Todo Tracker):** Shows tasks with live summary counters (**Total**, **Completed**, **Pending**) and status filters.
- **Loading & Error States:** Displays a loading spinner during API requests and shows an error banner if a network request fails.

## Folder Structure

```text
social-dashboard/
├── index.html
├── css/
│   └── style.css
├── js/
│   ├── api.js
│   ├── posts.js
│   ├── users.js
│   ├── todos.js
│   └── app.js
└── README.md
```
