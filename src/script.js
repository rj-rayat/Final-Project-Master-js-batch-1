document.getElementById('login-btn').addEventListener("click", function(event){
    event.preventDefault()
    const email = document.getElementById('email').value;
    const pass = document.getElementById('pass').value;
    const regEx = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    const pin = '123456'

    if(regEx.test(email) == false) {
        alert("Invalid Email")
    }else if (email.length < 0){
        alert("Plz pass your email")
    }else if(pass != pin){
        alert("Your password is wrong")
    }else{
        window.location.href = "./dashboard.html"
        alert("Successfully logged in")
    }
    
})