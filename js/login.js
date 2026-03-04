let email = document.getElementById("email")
let password = document.getElementById("password")
let loginBtn = document.getElementById("login")
let getEmail = localStorage.getItem("email")
let getPassword = localStorage.getItem("password")

loginBtn.addEventListener("click" , (e)=>{
    e.preventDefault()

    if(getEmail){
        if(email.value === "" || password.value === ""){
            alert("Please fill the data")
        }
        else{
            if(getEmail && getEmail.trim() === email.value && email.value.trim() &&getPassword && getPassword.trim() === password.value && password.value.trim()){
                setTimeout(() => {
                    window.location = "index.html"
                }, 1000);
            }
            else{
                alert("Email or password are wronge")
            }
        }
    }else{
        alert("Sign up first")
        setTimeout(()=>{
            window.location = "register.html"
        }, 500)
    }

    
})
