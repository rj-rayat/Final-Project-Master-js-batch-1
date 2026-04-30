document.getElementById('login-btn').addEventListener("click", function(event){
    event.preventDefault()
    const email = document.getElementById('email').value;
    const pass = document.getElementById('pass').value;
    const regEx = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    const pin = '123456'
    const userEmail = "rayatrj36@gmail.com"
 
   if (regEx.test(email) == false){
    alert("Email is invalid")
    return;
   }else if(pass.length < 6){
    alert("Password must be more than 6 digit or equal")
    return;
   }else{
        if(email != userEmail){
            alert("Email doesn't match with user")
        }else if(pin != pass){
            alert("Pin is invalid")
        }else{
            window.location.href ="./dashboard.html"
            alert("Login Successfull")
        }
   }
    
    
})