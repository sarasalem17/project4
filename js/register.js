let givinName = document.getElementById("givin-name")
let familyName = document.getElementById("family-name")
let email = document.getElementById("email")
let password = document.getElementById("password")
let registerBtn = document.getElementById("sign-up")

registerBtn.addEventListener("click", (e)=>{
    
    e.preventDefault()

    if(givinName.value === "" || familyName === "" || email === "" || password === ""){
        alert("Please fill the data")
    }
    else{
        alert("Account created successfully")
        localStorage.setItem("givinName" , givinName.value)
        localStorage.setItem("familyName" , familyName.value)
        localStorage.setItem("email" , email.value)
        localStorage.setItem("password" , password.value)

        setTimeout(()=>{
            window.location = "login.html"
        }, 1000)
    }
})












