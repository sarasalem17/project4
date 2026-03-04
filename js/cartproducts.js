let btns = document.getElementById("btns")
let logoutBtn =document.getElementById("log-out")
let userInfo = document.querySelector(".user-info")


// IF THE USER IS LOGGED IN
if(localStorage.getItem("email")){
    btns.remove()
    logoutBtn.style.display = "block"
    userInfo.style.display = "block"
    userInfo.innerHTML +=`Hello : ${localStorage.getItem("givinName")}` 
}
// LOG OUT
logoutBtn.addEventListener("click" , ()=>{
    localStorage.removeItem("givinName")
    localStorage.removeItem("familyName")
    localStorage.removeItem("email")
    localStorage.removeItem("password")

})

let productInCart = JSON.parse(localStorage.getItem("productInCart")) || []
let productDiv = document.querySelector(".products-parent")
let totalPriceDiv = document.querySelector(".total-price")

if(productInCart){
    drawProduct(productInCart)
    calculateTotal()
}
function drawProduct (item) {
    let y = item.map((item) =>{
    return`<div class="col " >
                    <div class="card text-center h-100">
                        <img src="${item.img}" class="card-img-top border-bottom "style = "height : 400px" alt="...">
                            <div class="card-body">
                                <h4 class=" ">${item.title}</h4>
                                <p class="fs-5 mt-4 ">Price :${item.price} $</p>
                                <p class="fs-5">Brand : ${item.brand} </p>   
                                
                                <div class = "mb-3">
                                    <button class = "p-2 border-0 rounded  " onClick = "plus(${item.id})">+</button>
                                    <span class = "mx-2 fs-5 " id="quantity-${item.id}" > ${item.quantity}</span>
                                    <button class = "p-2 border-0 rounded  " onClick = "minus(${item.id})">-</button>
                                </div>


                                <button  class="btn btn-danger addToCart" onClick="removeFromCart(${item.id})">Remove From Cart</button>
                            </div>
                    </div>
                </div>`
    })
    productDiv.innerHTML = y.join("")

}

function removeFromCart(id){
    productInCart = productInCart.filter((item) => item.id !== id)
    localStorage.setItem("productInCart" , JSON.stringify(productInCart))
    drawProduct(productInCart)
    calculateTotal()
}

function plus (id) {
    let item = productInCart.find(element => element.id === id)
    item.quantity++
    localStorage.setItem("productInCart" , JSON.stringify(productInCart))
    drawProduct(productInCart)
    calculateTotal()
}

function minus (id) {
    let item = productInCart.find(element => element.id === id)
    
    if(item.quantity == 1){
        removeFromCart(id)
    }else{
        item.quantity--
    }
    localStorage.setItem("productInCart" , JSON.stringify(productInCart))
    drawProduct(productInCart)
    calculateTotal()
}

function calculateTotal(){
    let total = productInCart.reduce((acc , cur) =>{
        return acc + (cur.price * cur.quantity)
    } ,0)
    totalPriceDiv.innerHTML = `Total price : ${total} $`
}

// ****************************************************

let favoriteDiv = document.querySelector(".products-fav-parent")
let favoriteItems = JSON.parse(localStorage.getItem("favProduct"))


if(favoriteItems){
    drawFavProduct(favoriteItems)
}

function drawFavProduct (item){
    let y = item.map((item) =>{
    return`<div class="col " >
                    <div class="card text-center h-100">
                        <img src="${item.img}" class="card-img-top border-bottom" style = "height : 400px" alt="...">
                            <div class="card-body">
                                <h4 class=" ">${item.title}</h4>
                                <p class="fs-5 mt-4 ">Price :${item.price} $</p>
                                <p class="fs-5">Brand : ${item.brand} </p>     
                                <a  class=" me-2 " ><i onClick="removeFromFavorite(${item.id})"  class="fa-solid fa-heart me-3 fs-5 " style = "color : red ;"></i></a>                                
                                
                            </div>
                    </div>
                </div>`
    })

     favoriteDiv.innerHTML = y.join("")
    
}

    

function removeFromFavorite (id) {
    
    favoriteItems = favoriteItems.filter((item) => item.id !== id)
    localStorage.setItem("favProduct" , JSON.stringify(favoriteItems))
    drawFavProduct(favoriteItems)
 
}

































