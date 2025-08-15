const userList = document.getElementById("userList");
const errorMessage = document.getElementById("errorMessage");
const reloadBtn = document.getElementById("reloadBtn");

async function fetchUsers() {
  userList.innerHTML = "";
  errorMessage.textContent = "";

  try {
    const response = await fetch("https://jsonplaceholder.typicode.com/users");
    if (!response.ok) {
      throw new Error(`HTTP Error: ${response.status}`);
    }
    const users = await response.json();
    displayUsers(users);
  } catch (error) {
    errorMessage.textContent = "Failed to fetch data. Please check your internet connection.";
    console.error("Error:", error);
  }
}

function displayUsers(users) {
  users.forEach(user => {
    const userCard = document.createElement("div");
    userCard.classList.add("user-card");

    userCard.innerHTML = `
      <h3>${user.name}</h3>
      <p><strong>Email:</strong> ${user.email}</p>
      <p><strong>Address:</strong> ${user.address.street}, ${user.address.city}</p>
    `;

    userList.appendChild(userCard);
  });
}

reloadBtn.addEventListener("click", fetchUsers);

// Fetch users on page load
fetchUsers();
