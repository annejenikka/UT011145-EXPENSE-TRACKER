

const balance=document.querySelector('#balance');
const incomeAmount=document.querySelector('#income-amount');
const expenseAmount=document.querySelector('#expense-amount');
const transaction=document.querySelector('#trans');
const form=document.querySelector('#form');
const description=document.querySelector('#description');
const amount=document.querySelector('#amount');
const alertDiv=document.querySelector('#alert')

const localstorageTrans=JSON.parse(localStorage.getItem("trans"));
let transactions=localStorage.getItem("trans")!==null?localstorageTrans: [];

function loadTransactionDetails(transaction){
    //console.log(transaction);

    const sign=transaction.amount<0?"-":"+";
    //console.log(sign);

    const item=document.createElement("li");
    item.classList.add(transaction.amount<0?"exp":"inc");
    
    item.innerHTML= 
   `${transaction.description}<span>${sign}${Math.abs(transaction.amount)}</span>
   <button class="btn-dlt" onclick="removeTrans(${transaction.id})">X</button>`;
   trans.appendChild(item);
}
function removeTrans(id){
    //console.log(id);
    if(confirm("Are you sure you want to delete transaction?")){
        transactions=transactions.filter((transaction) => transaction.id !== id);
        config(); 
        updateLocalStorage();
    }else{
        return; 
    }
}
function updateAmount(){
    const amounts=transactions.map((transaction)=>transaction.amount);
    //console.log(amounts);
    const total=amounts.reduce((acc,item) => (acc+=item),0).toFixed(2);
    balance.innerHTML=`${total}`;

    const income=amounts.filter((item) => item>0).reduce((acc,item) =>(acc+= item),0).toFixed(2);
    incomeAmount.innerHTML=`${income}`;

    const expense=amounts.filter((item) => item<0).reduce((acc,item) =>(acc+= item),0);
    expenseAmount.innerHTML=`${Math.abs(expense)}`;


}
function showAlert(message,type='error'){
    alertDiv.textContent=message;
    alertDiv.className='alert show';
    if(type==='success'){
        alertDiv.classList.add('success');
    }else{
        alertDiv.classList.remove('success');
    }
    setTimeout(()=>{alertDiv.classList.remove('show');},3000);
}

function config(){
    trans.innerHTML=""; 
    transactions.forEach(loadTransactionDetails);
    updateAmount();
}

function addTransaction(e){
    e.preventDefault();
    if(description.value.trim()==""||amount.value.trim()==""){
        alert("Please enter description & amount");
    }else{
         const transaction={
            id:uniqueId(),
            description:description.value,
            amount:+amount.value,
            }
        
         transactions.push(transaction);
         loadTransactionDetails(transaction);
         description.value="";
         amount.value="";
         updateAmount();
         updateLocalStorage();

         showAlert("Transaction added successfully!",'success');
    }
}

function uniqueId(){
    return Math.floor(Math.random()*1000000);
}


form.addEventListener("submit",addTransaction);


window.addEventListener("load",function(){
    config(); 
});

    function updateLocalStorage(){
        localStorage.setItem("trans",JSON.stringify(transactions));
    }
   