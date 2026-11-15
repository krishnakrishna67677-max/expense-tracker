// Initial state loaded from localStorage or empty array
let transactions = JSON.parse(localStorage.getItem('transactions')) || [];

// DOM Elements
const balanceEl = document.getElementById('balance');
const incomeEl = document.getElementById('income');
const expenseEl = document.getElementById('expense');
const listEl = document.getElementById('transaction-list');
const formEl = document.getElementById('transaction-form');
const textInput = document.getElementById('text');
const amountInput = document.getElementById('amount');
const categoryInput = document.getElementById('category');

// Update summary values and render list
function updateDashboard() {
    const amounts = transactions.map(t => t.amount);
    
    const total = amounts.reduce((acc, item) => acc + item, 0).toFixed(2);
    const income = amounts.filter(item => item > 0).reduce((acc, item) => acc + item, 0).toFixed(2);
    const expense = (amounts.filter(item => item < 0).reduce((acc, item) => acc + item, 0) * -1).toFixed(2);

    balanceEl.innerText = `₹${total}`;
    incomeEl.innerText = `+₹${income}`;
    expenseEl.innerText = `-₹${expense}`;

    renderList();
}

// Render transactions to the DOM
function renderList() {
    listEl.innerHTML = '';
    transactions.forEach((transaction, index) => {
        const sign = transaction.amount < 0 ? '-' : '+';
        const itemClass = transaction.amount < 0 ? 'minus' : 'plus';

        const li = document.createElement('li');
        li.className = itemClass;
        li.innerHTML = `
            <div class="transaction-info">
                <span>${transaction.text}</span>
                <span class="transaction-category">${transaction.category || 'General'}</span>
            </div>
            <div>
                <span>${sign}₹${Math.abs(transaction.amount)}</span>
                <button onclick="removeTransaction(${index})">x</button>
            </div>
        `;
        listEl.appendChild(li);
    });
    
    localStorage.setItem('transactions', JSON.stringify(transactions));
}

// Add transaction
function addTransaction(e) {
    e.preventDefault();

    if (textInput.value.trim() === '' || amountInput.value.trim() === '') {
        alert('Please add a text and amount');
        return;
    }

    const transaction = {
        text: textInput.value,
        category: categoryInput.value,
        amount: +amountInput.value // converts string to number
    };

    transactions.push(transaction);
    updateDashboard();

    textInput.value = '';
    amountInput.value = '';
    categoryInput.selectedIndex = 0; // Reset category
}

// Remove transaction
function removeTransaction(index) {
    transactions.splice(index, 1);
    updateDashboard();
}

// Event Listeners
formEl.addEventListener('submit', addTransaction);

// Initial load
updateDashboard();