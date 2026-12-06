const form = document.getElementById("transactionForm");

if (localStorage.getItem("expenseTheme") === "dark") {
  document.body.classList.add("dark");
}

form.addEventListener("submit", function(e) {
  e.preventDefault();
  const desc = document.getElementById("desc").value.trim();
  const amount = Number(document.getElementById("amount").value);
  const type = document.getElementById("type").value;

  if (desc === "" || amount <= 0) {
    alert("Please Enter Valid Data");
    return;
  }

  transactions.push({ desc, amount, type });
  form.reset();
  renderTransactions();
  alert("✅ Transaction Added");
});

function deleteTransaction(index) {
  if (confirm("Delete This Transaction ?")) {
    transactions.splice(index, 1);
    renderTransactions();
  }
}

function editTransaction(index) {
  const transaction = transactions[index];
  const newDesc = prompt("Edit Description", transaction.desc);
  if (newDesc === null) return;
  const newAmount = prompt("Edit Amount", transaction.amount);
  if (newAmount === null) return;
  transactions[index] = { ...transaction, desc: newDesc, amount: Number(newAmount) };
  renderTransactions();
  alert("✏️ Transaction Updated");
}

function searchTransaction() {
  const value = document.getElementById("search").value.toLowerCase();
  const filtered = transactions.filter(t => t.desc.toLowerCase().includes(value));
  renderTransactions(filtered);
}

function showIncome() {
  renderTransactions(transactions.filter(t => t.type === "income"));
}

function showExpense() {
  renderTransactions(transactions.filter(t => t.type === "expense"));
}

function showAll() {
  renderTransactions(transactions);
}

function toggleMode() {
  document.body.classList.toggle("dark");
  const isDark = document.body.classList.contains("dark");
  localStorage.setItem("expenseTheme", isDark ? "dark" : "light");
}

function focusInput() {
  document.getElementById("desc").focus();
}

function resetAllData() {
  if (confirm("Delete All Transactions?")) {
    transactions = [];
    localStorage.removeItem("transactions");
    renderTransactions();
    alert("🗑 All Data Deleted Successfully");
  }
}

renderTransactions();
