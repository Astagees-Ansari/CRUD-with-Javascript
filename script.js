const nameInput = document.getElementById("name-input");
const emailInput = document.getElementById("email-input");
const addBtn = document.getElementById("add-btn");
const tableBody = document.getElementById("table-body");

const updateNameInput = document.getElementById("update-name-input");
const updateEmailInput = document.getElementById("update-email-input");
const updateBtn = document.getElementById("update-btn");
const cancelBtn = document.getElementById("cancel-btn");

// DATA
let users = JSON.parse(localStorage.getItem("users")) || [];
let currentUserId = null;

// ================= READ =================
function renderTable() {
  tableBody.innerHTML = "";

  for (let i = 0; i < users.length; i++) {
    const user = users[i];

    const tr = document.createElement("tr");

    const idTd = document.createElement("td");
    const nameTd = document.createElement("td");
    const emailTd = document.createElement("td");
    const actionTd = document.createElement("td");

    idTd.innerText = user.id;
    nameTd.innerText = user.name;
    emailTd.innerText = user.email;

    const editBtn = document.createElement("button");
    editBtn.innerText = "Edit";
    editBtn.addEventListener("click", function () {
      showUpdateForm(user.id);
    });

    const deleteBtn = document.createElement("button");
    deleteBtn.innerText = "Delete";
    deleteBtn.addEventListener("click", function () {
      deleteUser(user.id);
    });

    actionTd.appendChild(editBtn);
    actionTd.appendChild(deleteBtn);

    tr.appendChild(idTd);
    tr.appendChild(nameTd);
    tr.appendChild(emailTd);
    tr.appendChild(actionTd);

    tableBody.appendChild(tr);
  }
}

// ================= CREATE =================
addBtn.addEventListener("click", addUser);

function addUser() {
  const name = nameInput.value.trim();
  const email = emailInput.value.trim();

  if (!name || !email) {
    alert("Name and Email Required!");
    return;
  }

  const user = {
    id: users.length + 1,
    name,
    email,
  };

  users.push(user);
  localStorage.setItem("users", JSON.stringify(users));

  nameInput.value = "";
  emailInput.value = "";

  renderTable();
}

// ================= UPDATE =================
function showUpdateForm(userId) {
  const user = users.find(u => u.id === userId);
  if (!user) return;

  updateNameInput.value = user.name;
  updateEmailInput.value = user.email;
  currentUserId = user.id;

  document.getElementById("update-container").style.display = "block";
}

updateBtn.addEventListener("click", updateUser);

function updateUser() {
  const index = users.findIndex(u => u.id === currentUserId);
  if (index === -1) return;

  users[index].name = updateNameInput.value.trim();
  users[index].email = updateEmailInput.value.trim();

  localStorage.setItem("users", JSON.stringify(users));
  hideUpdateForm();
  renderTable();
}

cancelBtn.addEventListener("click", hideUpdateForm);

function hideUpdateForm() {
  updateNameInput.value = "";
  updateEmailInput.value = "";
  currentUserId = null;
  document.getElementById("update-container").style.display = "none";
}

// ================= DELETE =================
function deleteUser(id) {
  users = users.filter(user => user.id !== id);
  localStorage.setItem("users", JSON.stringify(users));
  renderTable();
}

// INIT
renderTable();
