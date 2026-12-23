const API_URL = "http://127.0.0.1:5000/api/transactions";

let transactions = [];

const balanceEl = document.getElementById("balance");
const incomeEl = document.getElementById("income");
const expenseEl = document.getElementById("expense");
const listEl = document.getElementById("transaction-list");
const formEl = document.getElementById("transaction-form");
const textInput = document.getElementById("text");
const amountInput = document.getElementById("amount");
const categoryInput = document.getElementById("category");

async function fetchTransactions() {
    const res = await fetch(API_URL);
    transactions = await res.json();
    updateDashboard();
}

function updateDashboard() {
    const amounts = transactions.map((t) => Number(t.amount));

    const total = amounts.reduce((acc, item) => acc + item, 0).toFixed(2);
    const income = amounts
        .filter((item) => item > 0)
        .reduce((acc, item) => acc + item, 0)
        .toFixed(2);
    const expense = (
        amounts.filter((item) => item < 0).reduce((acc, item) => acc + item, 0) * -1
    ).toFixed(2);

    balanceEl.innerText = `₹${total}`;
    incomeEl.innerText = `+₹${income}`;
    expenseEl.innerText = `-₹${expense}`;

    renderList();
}

function renderList() {
    listEl.innerHTML = "";
    transactions.forEach((transaction) => {
        const sign = transaction.amount < 0 ? "-" : "+";
        const itemClass = transaction.amount < 0 ? "minus" : "plus";

        const li = document.createElement("li");
        li.className = itemClass;
        li.innerHTML = `
            <div class="transaction-info">
                <span>${transaction.text}</span>
                <span class="transaction-category">${transaction.category || "General"}</span>
            </div>
            <div>
                <span>${sign}₹${Math.abs(transaction.amount)}</span>
                <button onclick="removeTransaction(${transaction.id})">x</button>
            </div>
        `;
        listEl.appendChild(li);
    });
}

async function addTransaction(e) {
    e.preventDefault();

    if (textInput.value.trim() === "" || amountInput.value.trim() === "") {
        alert("Please add a text and amount");
        return;
    }

    const payload = {
        text: textInput.value.trim(),
        category: categoryInput ? categoryInput.value : "General",
        amount: Number(amountInput.value),
    };

    const res = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
    });

    if (res.ok) {
        textInput.value = "";
        amountInput.value = "";
        if (categoryInput) categoryInput.selectedIndex = 0;
        await fetchTransactions();
    }
}

async function removeTransaction(id) {
    const res = await fetch(`${API_URL}/${id}`, {
        method: "DELETE",
    });

    if (res.ok) {
        await fetchTransactions();
    }
}

formEl.addEventListener("submit", addTransaction);
fetchTransactions();