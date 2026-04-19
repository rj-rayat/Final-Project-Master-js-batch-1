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
    }else if (accountNumber.length  < 11){
        alert("Plz provide more than 11 digit")
        
    }else if(amount < 1 ){
        alert("Plz add more than 1 money")
    }else if (pin != "1234"){
        alert("Pin is invalid")
    }else{

        const totalBalance = currentBalance + userAmount
        document.getElementById("current-balance").innerText = totalBalance
      
    }
})



function toggleButton(id){
    document.getElementById("add-money-form-section").classList.add("hidden")
    document.getElementById("cashout-form-section").classList.add("hidden")
    document.getElementById(id).classList.remove("hidden")

}

function buttonBackground(id){
  document.getElementById("add-money-feature-btn").classList.remove("bg-amber-300")
  document.getElementById("cashout-feature-btn").classList.remove("bg-amber-300");
  document.getElementById(id).classList.add("bg-amber-300")
}


document.getElementById("add-money-feature-btn").addEventListener('click', function(){
   toggleButton("add-money-form-section")
   buttonBackground("add-money-feature-btn")
   
})
document.getElementById("cashout-feature-btn").addEventListener('click', function(){
   toggleButton("cashout-form-section")
   buttonBackground("cashout-feature-btn")
})


