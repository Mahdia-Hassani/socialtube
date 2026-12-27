const BASE_URL = "https://jsonplaceholder" + ".typicode.com";

async function fetchData(endpoint) {
  try {
    const response = await fetch(BASE_URL + endpoint);
    if (!response.ok) {
      throw new Error("HTTP Error: " + response.status);
    }
    const data = await response.json();
    return data;
  } catch (error) {
    console.error("API Error:", error);
    throw error;
  }
}

function setLoader(show) {
  const loader = document.getElementById("loader");
  if (show) {
    loader.classList.remove("hidden");
  } else {
    loader.classList.add("hidden");
  }
}

function showError(message) {
  const errorBox = document.getElementById("error-msg");
  errorBox.textContent = message;
  errorBox.classList.remove("hidden");
}

function hideError() {
  const errorBox = document.getElementById("error-msg");
  errorBox.classList.add("hidden");
}
