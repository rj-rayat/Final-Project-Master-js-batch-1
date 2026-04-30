function popUp (id){
     document.getElementById("my_modal_3").showModal()
     const popUpText = document.getElementById("popup-text")
        popUpText.innerText = id
}

document.getElementById("add-money-form-btn").addEventListener("click", function(event){
    event.preventDefault()
    const bank = document.getElementById('bank-name').value
    const accountNumber = document.getElementById('account-number').value
    const amount = document.getElementById('amount').value
    const pin = document.getElementById('pin-number').value

    const currentBalance = parseInt(document.getElementById("current-balance").innerText)
    const userAmount = parseInt(amount)



    if (bank == "Select Bank"){
        alert("You did not select any Bank")
        return;
    }else if(isNaN(accountNumber)){
        alert("Plz provide only number")
    }
    else if(isNaN(amount)){
        alert("Plz provide only number")
    }
    else if (accountNumber.length  < 11){
        alert("Plz provide more than 11 digit")
        
    }else if(amount < 1 ){
        alert("Plz add more than 1 money")
    }else if (pin != "1234"){
        alert("Pin is invalid")
    }else{

        const totalBalance = currentBalance + userAmount
        document.getElementById("current-balance").innerText = totalBalance
        popUp("Add money successfull")
        
      
    }
    
    const transactionContainer = document.getElementById("transaction-section")

    const date = new Date()
    const localDate = date.toString()

    const div = document.createElement("div")
     div.classList.add("shadow-lg")
    div.classList.add("rounded-xl")
    div.classList.add("rounded-xl")
    div.classList.add("p-2.5")
    div.classList.add("border")
    div.classList.add("border-warning")
    div.classList.add("mt-2")
    div.classList.add("border-outline")
    const p = document.createElement("p")
    p.innerText = `You added ${amount} tk at ${localDate}`
    div.appendChild(p)

    transactionContainer.appendChild(div)

    

   
})



function toggleButton(id){
    document.getElementById("add-money-form-section").classList.add("hidden")
    document.getElementById("cashout-form").classList.add("hidden")
    document.getElementById("transaction-section").classList.add("hidden")
    document.getElementById(id).classList.remove("hidden")

}

function buttonBackground(id){
  document.getElementById("add-money-feature-btn").classList.remove("bg-amber-300")
  document.getElementById("cashout-feature-btn").classList.remove("bg-amber-300");
  document.getElementById("transaction-btn").classList.remove("bg-amber-300");
  document.getElementById(id).classList.add("bg-amber-300")
}


document.getElementById("add-money-feature-btn").addEventListener('click', function(){
   toggleButton("add-money-form-section")
   buttonBackground("add-money-feature-btn")
   
})
document.getElementById("cashout-feature-btn").addEventListener('click', function(){
   toggleButton("cashout-form")
   buttonBackground("cashout-feature-btn")
})
document.getElementById("transaction-btn").addEventListener('click', function(){
   toggleButton("transaction-section")
   buttonBackground("transaction-btn")

})







document.getElementById("cashout-btn").addEventListener("click", function(event){
    event.preventDefault()
    
    const accountNumber = document.getElementById('agent-account-number').value
    const amount = document.getElementById('cashout-amount').value
    const pin = document.getElementById('cashout-pin-number').value

    const currentBalance = parseInt(document.getElementById("current-balance").innerText)
    const userAmount = parseInt(amount)



   
   if (accountNumber.length  < 11){
        alert("Plz provide more than 11 digit")
        
    }else if(isNaN(accountNumber)){
        alert("Plz provide only number")
    }
    else if(isNaN(amount)){
        alert("Plz provide only number")
    }
    else if(amount < 1 ){
        alert("Plz add more than 1 money")
    }else if (pin != "1234"){
        alert("Pin is invalid")
    }else{

        const totalBalance = currentBalance - userAmount
        document.getElementById("current-balance").innerText = totalBalance
        popUp("Cashout Succesfull")
        
        

      
    }

    const transactionContainer = document.getElementById("transaction-section")

    const date = new Date()
    const localDate = date.toString()

    const div = document.createElement("div")
     div.classList.add("shadow-lg")
    div.classList.add("rounded-xl")
    div.classList.add("rounded-xl")
    div.classList.add("p-2.5")
    div.classList.add("border")
    div.classList.add("border-warning")
    div.classList.add("mt-2")
    div.classList.add("border-outline")
    const p = document.createElement("p")
    p.innerText = `You withdraw ${amount} tk at ${localDate}`
    div.appendChild(p)

    transactionContainer.appendChild(div)

    
})

