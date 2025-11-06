const accessKey = "NdvYJlaC8Edg2_wt8OKQ49-ao7Q1fAxdN3vxdaDDq8I"; // <-- Replace with your actual Unsplash access key
const imageContainer = document.getElementById("imageContainer");
const searchInput = document.getElementById("searchInput");

document.getElementById("xhrBtn").addEventListener("click", fetchUsingXHR);
document.getElementById("fetchBtn").addEventListener("click", fetchUsingFetchPromises);
document.getElementById("asyncBtn").addEventListener("click", fetchUsingAsyncAwait);

// Allow pressing Enter to trigger async/await search
searchInput.addEventListener("keypress", (event) => {
  if (event.key === "Enter") fetchUsingAsyncAwait();
});

// Helper function to display images
function displayImages(photos) {
  imageContainer.innerHTML = ""; // clear previous
  if (photos.length === 0) {
    imageContainer.innerHTML = "<p>No results found.</p>";
    return;
  }

  photos.forEach((photo) => {
    const img = document.createElement("img");
    img.src = photo.urls.small;
    img.alt = photo.alt_description || "Unsplash image";
    imageContainer.appendChild(img);
  });
}

// ========== 1️⃣ XHR Method ==========
function fetchUsingXHR() {
  const query = searchInput.value.trim();
  if (!query) return alert("Please enter a search term.");

  const xhr = new XMLHttpRequest();
  xhr.open(
    "GET",
    `https://api.unsplash.com/search/photos?query=${query}&per_page=9`,
    true
  );
  xhr.setRequestHeader("Authorization", `Client-ID ${accessKey}`);

  xhr.onload = function () {
    if (xhr.status === 200) {
      const data = JSON.parse(xhr.responseText);
      displayImages(data.results);
    } else {
      console.error("XHR error:", xhr.statusText);
    }
  };

  xhr.onerror = () => console.error("Network error occurred in XHR.");
  xhr.send();
}

// ========== 2️⃣ Fetch + Promises ==========
function fetchUsingFetchPromises() {
  const query = searchInput.value.trim();
  if (!query) return alert("Please enter a search term.");

  fetch(`https://api.unsplash.com/search/photos?query=${query}&per_page=9`, {
    headers: {
      Authorization: `Client-ID ${accessKey}`,
    },
  })
    .then((res) => {
      if (!res.ok) throw new Error("Network response was not ok");
      return res.json();
    })
    .then((data) => displayImages(data.results))
    .catch((error) => console.error("Fetch (Promises) error:", error));
}

// ========== 3️⃣ Fetch + Async/Await ==========
async function fetchUsingAsyncAwait() {
  const query = searchInput.value.trim();
  if (!query) return alert("Please enter a search term.");

  try {
    const res = await fetch(
      `https://api.unsplash.com/search/photos?query=${query}&per_page=9`,
      {
        headers: {
          Authorization: `Client-ID ${accessKey}`,
        },
      }
    );

    if (!res.ok) throw new Error(`HTTP error! Status: ${res.status}`);

    const data = await res.json();
    displayImages(data.results);
  } catch (err) {
    console.error("Fetch (Async/Await) error:", err);
  }
}
