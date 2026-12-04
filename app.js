// Expense Tracker - DOM rendering, event delegation, and Local Storage saving.
// Saved expenses are NOT fetched from Local Storage on page reload yet,
// as explicitly excluded by the current assignment.

const STORAGE_KEY = "expenses";

const form = document.querySelector("#expense-form");
const nameInput = document.querySelector("#expense-name");
const amountInput = document.querySelector("#expense-amount");
const categoryInput = document.querySelector("#expense-category");
const idInput = document.querySelector("#expense-id");
const submitButton = document.querySelector("#submit-button");
const cancelEditButton = document.querySelector("#cancel-edit");
const expenseList = document.querySelector("#expense-list");
const expenseTable = document.querySelector("#expense-table");
const emptyState = document.querySelector("#empty-state");
const totalAmount = document.querySelector("#total-amount");
const expenseCount = document.querySelector("#expense-count");
const clearAllButton = document.querySelector("#clear-all");

let expenses = [];

// Save the current in-memory expenses array to Local Storage.
// This function is called after every successful add, edit, or delete.
function saveExpenses() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(expenses));
}

function formatCurrency(value) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    minimumFractionDigits: 2
  }).format(value);
}

function renderExpenses() {
  expenseList.innerHTML = "";

  expenses.forEach((expense) => {
    const row = document.createElement("tr");
    row.dataset.id = expense.id;

    const nameCell = document.createElement("td");
    nameCell.className = "fw-medium";
    nameCell.textContent = expense.name;

    const categoryCell = document.createElement("td");
    const categoryBadge = document.createElement("span");
    categoryBadge.className = "badge text-bg-light border";
    categoryBadge.textContent = expense.category;
    categoryCell.append(categoryBadge);

    const amountCell = document.createElement("td");
    amountCell.className = "text-end text-nowrap";
    amountCell.textContent = formatCurrency(expense.amount);

    const actionsCell = document.createElement("td");
    actionsCell.className = "text-end text-nowrap";
    actionsCell.innerHTML = `
      <button type="button" class="btn btn-sm btn-outline-primary me-1" data-action="edit">Edit</button>
      <button type="button" class="btn btn-sm btn-outline-danger" data-action="delete">Delete</button>
    `;

    row.append(nameCell, categoryCell, amountCell, actionsCell);
    expenseList.append(row);
  });

  const total = expenses.reduce((sum, expense) => sum + expense.amount, 0);
  totalAmount.textContent = formatCurrency(total);
  expenseCount.textContent = `${expenses.length} ${expenses.length === 1 ? "expense" : "expenses"}`;

  const hasExpenses = expenses.length > 0;
  expenseTable.classList.toggle("d-none", !hasExpenses);
  emptyState.classList.toggle("d-none", hasExpenses);
  clearAllButton.disabled = !hasExpenses;
}

function resetForm() {
  form.reset();
  idInput.value = "";
  form.classList.remove("was-validated");
  submitButton.textContent = "Add expense";
  cancelEditButton.classList.add("d-none");
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  form.classList.add("was-validated");

  const name = nameInput.value.trim();
  const amount = Number(amountInput.value);
  const category = categoryInput.value;

  if (!name || !Number.isFinite(amount) || amount <= 0 || !category || !form.checkValidity()) {
    return;
  }

  if (idInput.value) {
    const expense = expenses.find((item) => item.id === idInput.value);
    if (expense) Object.assign(expense, { name, amount, category });
  } else {
    expenses.push({
      id: (window.crypto?.randomUUID?.() ?? `${Date.now()}-${Math.random()}`),
      name,
      amount,
      category
    });
  }

  saveExpenses();
  renderExpenses();
  resetForm();
});

expenseList.addEventListener("click", (event) => {
  const button = event.target.closest("button[data-action]");
  if (!button) return;

  const row = button.closest("tr");
  const expense = expenses.find((item) => item.id === row.dataset.id);
  if (!expense) return;

  if (button.dataset.action === "delete") {
    expenses = expenses.filter((item) => item.id !== expense.id);
    if (idInput.value === expense.id) resetForm();
    saveExpenses();
    renderExpenses();
  }

  if (button.dataset.action === "edit") {
    idInput.value = expense.id;
    nameInput.value = expense.name;
    amountInput.value = expense.amount;
    categoryInput.value = expense.category;
    submitButton.textContent = "Update expense";
    cancelEditButton.classList.remove("d-none");
    form.classList.remove("was-validated");
    nameInput.focus();
  }
});

cancelEditButton.addEventListener("click", resetForm);

clearAllButton.addEventListener("click", () => {
  if (expenses.length === 0) return;
  if (!window.confirm("Delete all expenses? This cannot be undone.")) return;
  expenses = [];
  resetForm();
  saveExpenses();
  renderExpenses();
});

renderExpenses();
