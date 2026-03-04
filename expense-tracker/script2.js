document.addEventListener('DOMContentLoaded', ()=> {
    const expenseForm = document.getElementById('expense-form');
    const expenseName = document.getElementById('expense-name');
    const expenseAmtInp = document.getElementById('expense-amount');
    const expenseList = document.getElementById('expense-list');
    const totalAmtDisp = document.getElementById('total-amount');

    let expenses = JSON.parse(localStorage.getItem("expenses")) || [];


    const saveExpensesToLocal = () =>{
        localStorage.setItem('expenses', JSON.stringify(expenses));
    }


    const updateTotal = () =>{
        const total = expenses.reduce( (sum, item)=> sum+item.amount, 0);

        totalAmtDisp.textContent = total;

    }

    const renderExpenses = () => {
        expenseList.innerHTML = "";

        expenses.forEach(expense => {
            const li = document.createElement("li");
            li.innerHTML = `
            ${expense.name} - $${expense.amount};
            <button data-id="${expense.id}"> Delete </button>
            `;

            expenseList.appendChild(li);
        });
    }


    expenseList.addEventListener('click', (e)=> {
        if(e.target.tagName === 'BUTTON'){
            const expenseId = e.target.getAttribute('data-id');
            expenses = expenses.filter((item)=> item.id != expenseId);
            saveExpensesToLocal();
            updateTotal();
            renderExpenses();
        
        }
    })

    expenseForm.addEventListener('submit', (e)=> {
        e.preventDefault();
        const name = expenseName.value.trim();
        const amount = parseFloat(expenseAmtInp.value.trim());

        if(name !== "" && !isNaN(amount) && amount > 0){
            const newExpense = {
            id : Date.now(),
            name : name,
            amount : amount
            };

            expenses.push(newExpense);
            saveExpensesToLocal();
            updateTotal();
            renderExpenses();

            expenseName.value = "";
            expenseAmtInp.value = "";
        }
    });

    renderExpenses();
    updateTotal();


});