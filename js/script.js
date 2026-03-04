let btns = document.getElementById("btns")
let logoutBtn =document.getElementById("log-out")
let userInfo = document.querySelector(".user-info")
let shoppingCart = document.querySelector(".cart-icon")

// IF THE USER IS LOGGED IN
if(localStorage.getItem("email")){
    btns.remove()
    logoutBtn.style.display = "block"
    userInfo.style.display = "block"
    shoppingCart.style.display = "block"


    userInfo.innerHTML +=`Hello : ${localStorage.getItem("givinName")}` 
}
// LOG OUT 
logoutBtn.addEventListener("click" , ()=>{
    localStorage.removeItem("givinName")
    localStorage.removeItem("familyName")
    localStorage.removeItem("email")
    localStorage.removeItem("password")

})
// *************************************

let allProducts = document.querySelector(".products")

let products = [
    {
        id : 1 ,
        title : "Lip Stick" ,
        price : "200" ,
        brand : "Dior" ,
        quantity : 1 ,
        img : "images/The 7 best red lipsticks of all time.jfif" , 
    },
    {
        id : 2 ,
        title : "Lip Gloss" ,
        price : "500" ,
        quantity : 1 ,
        brand : "Chanel" ,
        img : "images/Jelly  Hydrating Lip Oil-Berry Involved.jpg" , 
    },
    {
        id : 3 ,
        title : "Powder" ,
        price : "600" ,
        brand : "MAC Cosmatics" ,
        quantity : 1 ,
        img : "images/❤️💫.jfif" , 
    },
    {
        id : 4 ,
        title : "Eye Linesr" ,
        price : "2200" ,
        quantity : 1 ,
        brand : "Chanel" ,
        img : "images/Nyx Cosmetics Epic Ink Liner (9,90 €).jfif" , 
    },
    {
        id : 5 ,
        title : "Lip Linear" ,
        price : "600" ,
        quantity : 1 ,
        brand : "MAC Cosmatics" ,
        img : "images/NYX PROFESSIONAL MAKEUP Slim Lip Pencil, Long-Lasting Creamy Lip Liner - Sand Pink.jfif" , 
    },
    {
        id : 6 ,
        title : "primer" ,
        price : "300" ,
        quantity : 1 ,
        brand : "Huda Beauty" ,
        img : "images/Easy Blur Primer _ Hydrating & Silicone-Free _ Lightweight Finish.jfif" ,  
    },
    {  
        id : 7 ,
        title : "Foundation" ,
        price : "400" ,
        quantity : 1 ,
        brand : "Dior" ,
        img : "images/The Best Non-Sticky Foundations for Summer - NewBeauty.jfif" ,  
    },
    {
        id : 8 ,
        title : "Consealer" ,
        price : "550" ,
        quantity : 1 ,
        brand : "Maybeline" ,
        img : "images/Rare Beauty 170W Liquid Touch Weightless Concealer Review & Swatches.jfif" ,  
    },
    {
        id : 9,
        title : "Eyeshadow" ,
        price : "590" ,
        quantity : 1 ,
        brand : "MAC Cosmatics" ,
        img : "images/10 Newly Released Makeup Palettes That Are Worth the Hype.jfif" ,  
    },
    {
        id : 10 ,
        title : "Blusher" ,
        price : "200" ,
        quantity : 1 ,
        brand : "Huda Beauty" ,
        img : "images/Blk Cosmetics Soft Blur Powder Blush 4g - Churro.jfif" ,  
    },
    {
        id : 11 ,
        title : "Highlighter" ,
        price : "100" ,
        quantity : 1 ,
        brand : "MAC Cosmatics" ,
        img : "images/Strobing Highlighter Palette - Pink Gold Bronze.jfif" ,  
    },
    {
        id : 12 ,
        title : "Mascara" ,
        price : "290" ,
        quantity : 1 ,
        brand : "Huda Beauty" ,
        img : "images/YSL Lash Clash Extreme Volume Mascara.jfif" ,  
    },
    {
        id : 13 ,
        title : "Bronzer" ,
        price : "540" ,
        quantity : 1 ,
        brand : "Maybeline" ,
        img : "images/Too Faced Chocolate Souffle.jfif" ,  
    },
    {
        id : 14,
        title : "Kohl " ,
        price : "80" ,
        quantity : 1 ,
        brand : "Chanel" ,
        img : "images/These kajal pencils will stay on even through the heaviest downpour.jfif" ,  
    },
    {
        id : 15 ,
        title : "Setting Spray" ,
        price : "150" ,
        quantity : 1 ,
        brand : "Maybeline" ,
        img : "images/Light Reflecting Setting Spray_ All Day Hydration _ NARS.jfif" ,  
    },
    {
        id : 16 ,
        title : "Beauty Blender",
        price : "50" ,
        quantity : 1 ,
        brand : "Huda Beauty" ,
        img : "images/AOA Wonder Blender - Pink Teardrop.jfif" ,  
    },
    {
        id : 17 ,
        title : "Makeup Brush" ,
        price : "800" ,
        quantity : 1 ,
        brand : "Dior" ,
        img : "images/Makeup Brushes, Dpolla 15Pcs Complete Synthetic Makeup Brush Set with Professional Foundation Brushes Powder Concealers Eye shadows Blush Makeup Brush for Perfect Makeup(Pink).jfif" ,  
    },
    {
        id : 18,
        title : "Makeup Remover" ,
        price : "600" ,
        quantity : 1 ,
        brand : "Dior" ,
        img : "images/Mineral Lip & Eye Remover Sweet Rose (100ml) -- Product Expiry 2026 May 21 -- Final Sale.jfif" ,  
    },
    {
        id : 19 ,
        title : "Makeup Sponge" ,
        price : "400" ,
        quantity : 1 ,
        brand : "Maybeline" ,
        img : "images/download.jfif" ,  
    },
    {
        id : 20 ,
        title : "Eyebrow Pencil" ,
        price : "300" ,
        quantity : 1 ,
        brand : "Dior" ,
        img : "images/download (1).jfif" ,   
    }

]
function drawItems(){
    let y = products.map((item)=>{
        return`<div class="col ">
                    <div class="card text-center  h-100">
                        <img src="${item.img}" class="card-img-top border-bottom" style = "height : 400px ;  " alt="...">
                            <div class="card-body">
                                <h4 class=" ">${item.title}</h4>
                                <p class="fs-5 mt-4 ">Price :${item.price} $</p>
                                <p class="fs-5">Brand : ${item.brand} </p>
                                <a  class=" me-2"><i onClick="addToFavorite(${item.id},this)"  class="fa-solid fa-heart me-3 fs-5"></i></a>                                
                                <button  class="btn btn-primary addToCart" onClick="addToCart(${item.id},this)" >Add To Cart</button>
                            </div>
                    </div>
                </div>`
    })
    allProducts.innerHTML = y.join("");
}
drawItems()
//************************************************* */
let cartProductDiv = document.querySelector(".selected-products div")
let cartProductDivParent = document.querySelector(".selected-products")
let shoppingCartIcon = document.querySelector(".fa-cart-shopping")
let cart = {}
let totalPrice = 0
let productInCart = document.querySelectorAll(".product-in-cart")
let numOfSelectedProduct = document.querySelector(".product-added-num")
let addedItem = localStorage.getItem("productInCart") ? JSON.parse(localStorage.getItem("productInCart")) : []
// *************************************************

function addToCart (id , btn) {

    if(!localStorage.getItem("email")){
        window.location = "login.html"
    }
    
    if(!cart[id] ){

        btn.innerHTML ="Remove From Cart"
        btn.style.backgroundColor = "red"
        btn.style.border = "none"
        numOfSelectedProduct.style.display = "block"

        cart[id] = 1
        let choosenItem = products.find((item)=>id === item.id)

        addedItem = [...addedItem , choosenItem]
        localStorage.setItem("productInCart", JSON.stringify(addedItem))


        cartProductDiv.innerHTML += 
        `
        <div id = "cart-item${id}" class = "product-in-cart bg-primary-subtle rounded  border border-primary m-3 p-3" style = "min-height : 150px ; ">
        <h4> ${choosenItem.title} </h4>
        <p class = "fs-5">Price : ${choosenItem.price}$ </p>
        <div class = "mb-3">
        <button class = "p-2 border-0 rounded bg-primary text-light" onClick = "plus(${choosenItem.id})">+</button>
        <span class = "mx-2 fs-5" id = "quantity-${id}">${choosenItem.quantity}</span>
        <button class = "p-2 border-0 rounded bg-primary text-light" onClick = "minus(${choosenItem.id})">-</button>
        </div>
        </div> `

         


    }else{
        btn.innerHTML ="Add To Cart"
        delete cart[id]

        let removedItem = addedItem.filter((item)=>id !== item.id)
        localStorage.setItem("productInCart" , JSON.stringify(removedItem))

        if(Object.keys(cart).length === 0){
            cartProductDivParent.style.display = "none"
            numOfSelectedProduct.style.display = "none"
        }

        let itemDiv = document.getElementById(`cart-item${id}`)
        itemDiv.remove()
        btn.style.backgroundColor = "blue"
    }
    numOfSelectedProduct.innerHTML = Object.keys(cart).length
     
}
if(addedItem.length > 0){
    


    //  cartProductDivParent.style.display = "block"
    numOfSelectedProduct.style.display = "block"

    cartProductDiv.innerHTML = ""

    addedItem.forEach(item => {

        cart[item.id] = 1

        let btn = document.querySelector(
            `button[onClick="addToCart(${item.id},this)"]`
        )

        if(btn){
            btn.innerHTML = "Remove From Cart"
            btn.style.backgroundColor = "red"
            btn.style.border = "none"
        }

        cartProductDiv.innerHTML += 
        `
        <div id="cart-item${item.id}" 
        class="product-in-cart bg-primary-subtle rounded border border-primary m-3 p-3"
        style="min-height:150px;">
        <h4>${item.title}</h4>
        <p class="fs-5">Price : ${item.price}$</p>
        <div class="mb-3">
        <button class="p-2 border-0 rounded bg-primary text-light"
        onClick="plus(${item.id})">+</button>
        <span class="mx-2 fs-5" id="quantity-${item.id}">
        ${item.quantity}
        </span>
        <button class="p-2 border-0 rounded bg-primary text-light"
        onClick="minus(${item.id})">-</button>
        </div>
        </div>
        `
    })

    numOfSelectedProduct.innerHTML = addedItem.length
    
}


function plus (id){

    let cartItem = JSON.parse(localStorage.getItem("productInCart")) || []
    let choosenItem = cartItem.find((item)=>id === item.id)
    choosenItem.quantity++

    document.getElementById(`quantity-${id}`).innerHTML = choosenItem.quantity
    localStorage.setItem("productInCart" , JSON.stringify(cartItem))
}

function minus (id){
    let cartItem = JSON.parse(localStorage.getItem("productInCart")) || []
    let choosenItem = cartItem.find((item)=>id === item.id)

    if(choosenItem.quantity > 1){
        choosenItem.quantity--
        
        
        document.getElementById(`quantity-${id}`).innerHTML = choosenItem.quantity
        localStorage.setItem("productInCart" , JSON.stringify(cartItem))

    }
    
}


//***************************** */
// SHOPPING CART DROPDOWN
shoppingCartIcon.addEventListener("click" , ()=>{
    if(Object.keys(cart).length > 0){

        if(cartProductDivParent.style.display == "none"){
        cartProductDivParent.style.display = "block"
        }else{
        cartProductDivParent.style.display = "none"
        }
    }else{
        cartProductDivParent.style.display = "none"
        numOfSelectedProduct.style.display = "none"
    }
    
} )
//********************************************* */

// ADD ITEM TO FAVORITE

let favorite = {}
let favProduct = localStorage.getItem("favProduct") ? JSON.parse(localStorage.getItem("favProduct")) : []


function addToFavorite(id , icon){

    if(!localStorage.getItem("email")){
        window.location = "login.html"
    }

    if(!favorite[id]){
        icon.style.color = "red"
        favorite[id] = 1

        let choosenItem = products.find(item =>item.id === id )
        favProduct = [...favProduct , choosenItem]

        localStorage.setItem("favProduct" , JSON.stringify(favProduct))

    }
    else{
        let removedItem = favProduct.filter(item => item.id !== id)
        localStorage.setItem("favProduct" , JSON.stringify(removedItem))

        delete favorite[id]
        icon.style.color = "black"
    }
    
}

// ******************************************************
//  SEARCH

let searchInput = document.getElementById("search-bar")
let selectInput = document.getElementById("select-bar")
let matchedItem = []

function search () {
    if (selectInput.value == "1"){
        matchedItem =  products.filter(item =>
            item.title.toLowerCase().includes(searchInput.value.toLowerCase())
        )
        
    }
    else if(selectInput.value == "2"){
        matchedItem =  products.filter(item =>
            item.brand.toLowerCase().includes(searchInput.value.toLowerCase())

        )
       
    }
    let result = matchedItem.map(item =>{
        return`<div class="col ">
                    <div class="card text-center h-100">
                        <img src="${item.img}" class="card-img-top border-bottom" style = "height : 400px" alt="...">
                            <div class="card-body">
                                <h4 class=" ">${item.title}</h4>
                                <p class="fs-5 mt-4 ">Price :${item.price} $</p>
                                <p class="fs-5">Brand : ${item.brand} </p>
                                <a  class=" me-2"><i onClick="addToFavorite(${item.id},this)"  class="fa-solid fa-heart me-3 fs-5"></i></a>                                
                                <button  class="btn btn-primary addToCart" onClick="addToCart(${item.id},this)" >Add To Cart</button>
                            </div>
                    </div>
                </div>`
    } )

    allProducts.innerHTML = result.join("")
    
}

if (searchInput.value !== ""){

    search()
}
searchInput.addEventListener("input" , search)











