function updateSummary() {
  const income = transactions
    .filter(t => t.type === "income")
    .reduce((sum, t) => sum + t.amount, 0);
  const expense = transactions
    .filter(t => t.type === "expense")
    .reduce((sum, t) => sum + t.amount, 0);
  document.getElementById("income").textContent = income;
  document.getElementById("expense").textContent = expense;
  document.getElementById("balance").textContent = income - expense;
  document.getElementById("count").textContent = transactions.length;
}

function renderTransactions(data = transactions) {
  const list = document.getElementById("transactionList");
  list.innerHTML = "";
  if (data.length === 0) {
    list.innerHTML = "<li>No Transactions Found</li>";
    updateSummary();
    return;
  }
  data.forEach((transaction, index) => {
    const li = document.createElement("li");
    li.innerHTML = `
      <span>${transaction.desc} - ₹${transaction.amount} (${transaction.type})</span>
      <div class="actions">
        <button class="edit-btn" onclick="editTransaction(${index})">Edit</button>
        <button class="delete-btn" onclick="deleteTransaction(${index})">Delete</button>
      </div>
    `;
    li.ondblclick = () => editTransaction(index);
    list.appendChild(li);
  });
  updateSummary();
  saveTransactions();
}
