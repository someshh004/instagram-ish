const API_URL = "https://www.freetestapi.com/api/v1/users";
const PROXY_URL = `https://api.allorigins.win/raw?url=${encodeURIComponent(API_URL)}`;

let allUsers = [];
let myProfile = {};
let otherUsers = [];
let following = [];
let visibleCount = 5;

// Fetch Data
async function fetchData() {
    try {
        const response = await fetch(PROXY_URL);
        const data = await response.json();

        // Shuffle users
        allUsers = data.sort(() => Math.random() - 0.5);

        // Assign data
        myProfile = allUsers[0];
        otherUsers = allUsers.slice(1);

        displayProfile();
        displayUsers();

    } catch (error) {
        console.error("Error fetching data:", error);
    }
}

// Display Profile
function displayProfile() {
    const profile = document.getElementById("profile");

    profile.innerHTML = `
    <img src="https://i.pravatar.cc/150?u=${myProfile.id}" />
    <h4>${myProfile.username}</h4>
    <p>${myProfile.email}</p>
    <p><strong>Following:</strong> ${following.length}</p>
  `;
}

// Display Users
function displayUsers() {
    const usersContainer = document.getElementById("users");
    usersContainer.innerHTML = "";

    const usersToShow = otherUsers.slice(0, visibleCount);

    usersToShow.forEach(user => {
        const isFollowing = following.includes(user.id);

        const col = document.createElement("div");
        col.className = "col-md-4";

        col.innerHTML = `
      <div class="card p-3 m-2 user-card">
        <img src="https://i.pravatar.cc/150?u=${user.id}" />
        <h5>${user.username}</h5>
        <p>${user.email}</p>
        <button class="btn ${isFollowing ? "btn-danger" : "btn-primary"}"
          onclick="toggleFollow(${user.id})">
          ${isFollowing ? "Unfollow" : "Follow"}
        </button>
      </div>
    `;

        usersContainer.appendChild(col);
    });

    // Hide Load More button
    document.getElementById("loadMoreBtn").style.display =
        visibleCount >= otherUsers.length ? "none" : "block";
}

// Follow / Unfollow
function toggleFollow(userId) {
    if (following.includes(userId)) {
        following = following.filter(id => id !== userId);
    } else {
        following.push(userId);
    }

    displayProfile();
    displayUsers();
}

// Load More
function loadMoreUsers() {
    visibleCount += 5;
    displayUsers();
}

// Dark Mode
function toggleDarkMode() {
    document.body.classList.toggle("dark-mode");
}

// Initialize
fetchData();
