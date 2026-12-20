let expenseName = document.querySelector("#expenseName")
let expenseAmount = document.querySelector("#expenseAmount")
let expenseCategory = document.querySelector("#expenseCategory")
let addExpense = document.querySelector("#addExpense")
let message = document.querySelector("#message");
let expenseList = document.querySelector("#expenseList")
let expenseCount = document.querySelector("#expenseCount")
let totalAmount = document.querySelector("#totalAmount")

let savedExpense=localStorage.getItem("expenses")
let expenses = JSON.parse(savedExpense) || []

addExpense.addEventListener("click",function() {
    if(expenseName.value.trim()==="") {
        message.textContent = "Please enter your expense name!"
        return
    }else if (expenseAmount.value.trim() ==="") {
        message.textContent = "please enter your expenses amount"
        return
    }else if (expenseAmount.value<0) {
        message.textContent = "Please enter valid amount"
        return
    }

    let amount = Number(expenseAmount.value);
    if (Number.isNaN(amount)) {
    message.textContent = "Please enter a valid amount";
    return;
    }else if (expenseCategory.value==="") {
        message.textContent = "Please select a category"
        return
    }
    let name = expenseName.value.trim()
    let category = expenseCategory.value

    //object//
    let expense = {
        name:name,
        amount:amount,
        category:category
    }
    expenses.push(expense)
   localStorage.setItem("expenses", JSON.stringify(expenses));
    displayExpenses()
    expenseName.value = ""
    expenseAmount.value = ""
    expenseCategory.value = ""
})

function displayExpenses() {
expenseList.textContent = ""
expenseCount.textContent = `Total expenses:${expenses.length}`
expenses.forEach((expense,index) => {
let paragraph = document.createElement("p")
let deleteBtn = document.createElement("button")
let expenseItem = document.createElement("div")
expenseItem.classList.add("expense-item")
deleteBtn.textContent = "Delete"
deleteBtn.classList.add("delete-btn")
deleteBtn.addEventListener("click",function() {
    expenses.splice(index, 1)
    localStorage.setItem("expenses", JSON.stringify(expenses));
    displayExpenses()
})
paragraph.textContent = `${expense.name}- GH₵ ${expense.amount}-${expense.category}`
expenseItem.appendChild(paragraph)
expenseItem.appendChild(deleteBtn)
expenseList.appendChild(expenseItem)
})
let total=expenses.reduce((sum, expense) => {
    return sum+expense.amount
},0)
totalAmount.textContent = `GH₵ ${total}`
}
displayExpenses()



        
    