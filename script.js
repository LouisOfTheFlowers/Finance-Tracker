const balance = document.getElementById("balance");
const income = document.getElementById("income");
const expenses = document.getElementById("expenses");
const transaction = document.getElementById("transactions");
const add = document.getElementById("add");
const name = document.getElementById("nameInput");
const amount = document.getElementById("numberInput");
const type = document.getElementById("typeInput");
const category = document.getElementById("categoryInput");
const date = document.getElementById("dateInput");
const transactionsWrite = document.getElementById("transactions-write");
const search = document.getElementById("search-text");
const filter = document.getElementById("filter");
const sort = document.getElementById("filter-sort");
const clear = document.getElementById("Clear");

let totalIncome = 0;
let totalExpenses = 0;
let transactionCount = 0;

let savedTransactions = JSON.parse(localStorage.getItem("transactions")) || [];

function addBalance(event) {
    event.preventDefault();

  const amountValue = Number(amount.value);
  const typeValue = type.value;

  if (amountValue <= 0) {
    alert("please enter a valid number");
    return;
  }
  if(name.value == "" || amount.value === "" || date === ""){
      alert("please enter all parameters");
      return;
  }

  const newTransaction = {
    name: name.value,
    amount: amountValue,
    type: typeValue,
    category: category.value,
    date: date.value
  };

  savedTransactions.push(newTransaction);


  localStorage.setItem("transactions", JSON.stringify(savedTransactions));

  if (typeValue === "income") {
    totalIncome += amountValue;
  } else if (typeValue === "expense") {
    totalExpenses += amountValue;
  }

  const finalValue = totalIncome - totalExpenses;

  balance.textContent = `Balance: ${finalValue}€`;
  income.textContent = `Income: ${totalIncome}€`;
  expenses.textContent = `Expenses: ${totalExpenses}€`;

  transactionCount++;
  transaction.textContent = `Transactions: ${transactionCount}`;

  const li = document.createElement("li");
  li.textContent = `${newTransaction.name} | ${newTransaction.category} | ${newTransaction.type} | ${newTransaction.amount}€ | ${newTransaction.date}`;
  transactionsWrite.appendChild(li);
  writeTransactionsFromLocalStorage();
  addAllValues();
}


function writeTransactionsFromLocalStorage() {
    
  transactionsWrite.innerHTML = "";

  savedTransactions.forEach(function(transactionObject) {
      const originalIndex = savedTransactions.indexOf(transactionObject);
    const button = document.createElement("button");
    button.textContent = "X"
    button.id = "remove"
    button.classList.add("remove")

    const editButton = document.createElement("button");
    editButton.type = "button"
    editButton.textContent = "✏️"
    editButton.id = "edit"
    editButton.classList.add("edit");

    const li = document.createElement("li");

    const sign = transactionObject.type === "income" ? "+" : "-";

    li.textContent = `◾️${transactionObject.name} | ${transactionObject.category} | ${transactionObject.type} | ${sign}${transactionObject.amount}€ | ${transactionObject.date}`;
    li.appendChild(button);
    li.appendChild(editButton);
    transactionsWrite.appendChild(li);
    
    button.addEventListener("click", function(){
      savedTransactions.splice(originalIndex, 1);
      localStorage.setItem("transactions", JSON.stringify(savedTransactions));
      writeTransactionsFromLocalStorage();
      addAllValues();
      updateCharts();

     
    });
     editButton.addEventListener("click", function(){
                  name.value = transactionObject.name;
                  amount.value = transactionObject.amount;
                  category.value = transactionObject.category;
                  type.value = transactionObject.type;
                  date.value = transactionObject.date;
                  savedTransactions.splice(originalIndex,1);
                  localStorage.setItem("transactions", JSON.stringify(savedTransactions));
                  writeTransactionsFromLocalStorage();
                  addAllValues();
                  updateCharts();
                })

    

  });

}
function addAllValues(){
      

      let sum = 0;
      let plus = 0;
      let minus = 0;
      savedTransactions.forEach(function(transactionObject){
        
        if(transactionObject.type === "income"){
            plus += Number(transactionObject.amount);
            sum += Number(transactionObject.amount);
            
        }else{
          minus += Number(transactionObject.amount);
          sum -= Number(transactionObject.amount);
          expenses.textContent = `Expenses : ${sum}`
        }
        
        
      });
       if(minus == 0){
        expenses.textContent = `Income :${minus}`
       }else if(plus == 0){
        income.textContent = `Income :${plus}`
       }
         transaction.textContent = `Transactions : ${savedTransactions.length}`
        expenses.textContent = `Expenses: :-${minus}`
        income.textContent = `Income :+${plus}`
        balance.textContent = `Balance : ${sum}`;
       
       
     
}


function searchTRansactions(){
  
  const searchValue = search.value.toLowerCase();
  const filterTransactions = savedTransactions.filter((transactionObject) => {
   return (
      transactionObject.name.toLowerCase().includes(searchValue) ||

      transactionObject.category.toLowerCase().includes(searchValue) ||

      transactionObject.type.toLowerCase().includes(searchValue) ||

      transactionObject.date.toLowerCase().includes(searchValue) ||

      String(transactionObject.amount).includes(searchValue)

    
   ); 
  });
 
  writeStuff(filterTransactions);
}
function filters(event){
  
          const filtervalue = filter.value.toLowerCase();

          const filterTransactions = savedTransactions.filter((transactionObject) => {
            if(filtervalue=== "all"){
                
                return true;
            }
              return transactionObject.type.toLowerCase().includes(filtervalue);
          });
          writeStuff(filterTransactions)

          
}






function writeStuff(filterTransactions){
transactionsWrite.innerHTML = "";
              filterTransactions.forEach((transactionObject) => {
                const originalIndex = savedTransactions.indexOf(transactionObject);
                const button = document.createElement("button");
                button.type = "button"
                button.textContent = "X"
                button.id = "remove"
                button.classList.add("remove")


                const editButton = document.createElement("button");
                editButton.type = "button"
                editButton.textContent = "✏️"
                editButton.id = "edit"
                editButton.classList.add("edit");

                const li = document.createElement("li");

                const sign = transactionObject.type === "income" ? "+" : "-";

                li.textContent = `◾️${transactionObject.name} | ${transactionObject.category} | ${transactionObject.type} | ${sign}${transactionObject.amount}€ | ${transactionObject.date}`;
                li.appendChild(button);
                li.appendChild(editButton);
                transactionsWrite.appendChild(li);



                button.addEventListener("click", function(){
                  savedTransactions.splice(originalIndex, 1);
                  localStorage.setItem("transactions", JSON.stringify(savedTransactions));
                  filters();
                  addAllValues();
                  updateCharts();
                });


                editButton.addEventListener("click", function(){
                  name.value = transactionObject.name;
                  amount.value = transactionObject.amount;
                  category.value = transactionObject.category;
                  type.value = transactionObject.type;
                  date.value = transactionObject.date;
                  savedTransactions.splice(originalIndex,1);
                  localStorage.setItem("transactions", JSON.stringify(savedTransactions));
                  writeTransactionsFromLocalStorage();
                  addAllValues();
                  updateCharts();
                })
  });
}

let categoryChart;
let monthlyChart;

function updateCharts(){
  const categoryTotals = {};
  const monthlyIncome = {};
  const monthlyExpenses = {};

  savedTransactions.forEach((transactionObject) => {
    const categoryName = transactionObject.category;
    const amountValue = Number(transactionObject.amount);
    const month = transactionObject.date.slice(0, 7);

    if(transactionObject.type === "expense"){
      categoryTotals[categoryName] = (categoryTotals[categoryName] || 0) + amountValue;
      monthlyExpenses[month] = (monthlyExpenses[month] || 0) + amountValue;
    }

    if(transactionObject.type === "income"){
      monthlyIncome[month] = (monthlyIncome[month] || 0) + amountValue;
    }
  });

  if(categoryChart){
    categoryChart.destroy();
  }

  if(monthlyChart){
    monthlyChart.destroy();
  }

  categoryChart = new Chart(document.getElementById("categoryChart"), {
    type: "pie",
    data: {
      labels: Object.keys(categoryTotals),
      datasets: [{
        data: Object.values(categoryTotals)
      }]
    }
  });

  const months = [...new Set([
    ...Object.keys(monthlyIncome),
    ...Object.keys(monthlyExpenses)
  ])].sort();

  monthlyChart = new Chart(document.getElementById("monthlyChart"), {
    type: "bar",
    data: {
      labels: months,
      datasets: [
        {
          label: "Income",
          data: months.map((month) => monthlyIncome[month] || 0)
        },
        {
          label: "Expenses",
          data: months.map((month) => monthlyExpenses[month] || 0)
        }
      ]
    }
  });
}

function sortTransactions(){
        
        const sortValue = sort.value;

        if(sortValue === "Highestamount"){
            savedTransactions.sort((a,b) => Number(b.amount) - Number(a.amount));
        }

         if(sortValue === "Lowestamount"){
            savedTransactions.sort((a,b) => Number(a.amount) - Number(b.amount));
        }
        if(sortValue === "Newestdate"){
            savedTransactions.sort((a,b) => { return new Date(b.date).getTime() - new Date(a.date).getTime()});
        }
        if(sortValue === "Oldestdate"){
            savedTransactions.sort((a,b) => {return new Date (a.date).getTime() - new Date(b.date).getTime()});
        }
        localStorage.setItem("transactions", JSON.stringify(savedTransactions));
        writeTransactionsFromLocalStorage();
        
}

clear.addEventListener("click", function deleteAll(){
  const confirmDelete = confirm("Are you sure you want to delete?");
  if(confirmDelete){
        localStorage.removeItem("transactions");

        writeTransactionsFromLocalStorage();
        addAllValues();
        updateCharts();
  }
        
});

sort.addEventListener("change", sortTransactions);

const updatechart = document.getElementById("updatechart");
updatechart.addEventListener("click", updateCharts);

filter.addEventListener("change", filters)
add.addEventListener("click", addBalance);
  console.log(savedTransactions);
  writeTransactionsFromLocalStorage();
  console.log(balance.value);
  addAllValues();
  updateCharts();
  search.addEventListener("input",searchTRansactions);





















  