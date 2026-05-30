// Set today's date as default
document.addEventListener('DOMContentLoaded', () => {
  const dateInput = document.getElementById('date');
  if (dateInput) {
    dateInput.value = new Date().toISOString().split('T')[0];
  }
});

async function addExpense() {
  const title = document.getElementById('title').value.trim();
  const amount = document.getElementById('amount').value;
  const date = document.getElementById('date').value;
  const category = document.getElementById('category').value.trim();
  const note = document.getElementById('note').value.trim();
  const errorDiv = document.getElementById('form-error');

  errorDiv.style.display = 'none';

  if (!title || !amount || !date) {
    errorDiv.textContent = 'Please fill in title, amount, and date.';
    errorDiv.style.display = 'block';
    return;
  }

  try {
    const response = await fetch('/api/expenses/add/', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title, amount: parseFloat(amount), date, category, note }),
    });

    const data = await response.json();

    if (!response.ok) {
      errorDiv.textContent = data.error || 'Something went wrong.';
      errorDiv.style.display = 'block';
      return;
    }

    // Add new item to the list without reloading
    appendExpenseToList(data);
    updateTotal(parseFloat(amount));

    // Clear form
    document.getElementById('title').value = '';
    document.getElementById('amount').value = '';
    document.getElementById('category').value = '';
    document.getElementById('note').value = '';

  } catch (err) {
    errorDiv.textContent = 'Network error. Is the server running?';
    errorDiv.style.display = 'block';
  }
}

function appendExpenseToList(expense) {
  const list = document.getElementById('expense-list');

  // Remove empty message if it's there
  const emptyMsg = document.getElementById('empty-msg');
  if (emptyMsg) emptyMsg.remove();

  const item = document.createElement('div');
  item.classList.add('expense-item');
  item.id = `expense-${expense.id}`;
  item.innerHTML = `
    <div class="expense-info">
      <span class="expense-title">${expense.title}</span>
      <span class="expense-category">${expense.category || 'Uncategorized'}</span>
      <span class="expense-date">${expense.date}</span>
    </div>
    <div class="expense-right">
      <span class="expense-amount">$${parseFloat(expense.amount).toFixed(2)}</span>
      <button class="delete-btn" onclick="deleteExpense(${expense.id})">✕</button>
    </div>
  `;

  list.insertBefore(item, list.firstChild);
}

function updateTotal(addedAmount) {
  const totalEl = document.getElementById('total-amount');
  const currentText = totalEl.textContent.replace('$', '').replace(',', '');
  const current = parseFloat(currentText) || 0;
  totalEl.textContent = `$${(current + addedAmount).toFixed(2)}`;
}

async function deleteExpense(id) {
  if (!confirm('Delete this expense?')) return;

  try {
    const response = await fetch(`/api/expenses/delete/${id}/`, {
      method: 'DELETE',
    });

    if (response.ok) {
      const el = document.getElementById(`expense-${id}`);
      if (el) el.remove();

      // Reload page to refresh total and breakdown accurately
      window.location.reload();
    }
  } catch (err) {
    alert('Failed to delete. Try again.');
  }
}
