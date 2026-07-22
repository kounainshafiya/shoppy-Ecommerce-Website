// Shop Now Button


// Shop Now Button
console.log("JS loaded");
const shopButton = document.querySelector(".hero button");

if (shopButton) {
    shopButton.addEventListener("click", function () {
        document.querySelector(".products").scrollIntoView({
            behavior: "smooth"
        });
    });
}

function showToast(message){

    let toast = document.getElementById("toast");

    toast.innerHTML = message;
    toast.classList.add("show");

    setTimeout(function(){
        toast.classList.remove("show");
    },2500);

}

// Login

const loginForm = document.getElementById("loginForm");

if (loginForm) {

    loginForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const username = document.getElementById("username").value;
        const email = document.getElementById("email").value;
        const password = document.getElementById("password").value;

        if (username === "" || email === "" || password === "") {

            alert("Please fill all the fields!");

        } else {
localStorage.setItem("user",username)
            showToast("✅ Login Successful!");

            window.location.href = "index.html";

        }

    });

}
const registerForm = document.getElementById("registerForm");

if(registerForm){

    registerForm.addEventListener("submit", function(event){

        event.preventDefault();

        const password = document.getElementById("password").value;
        const confirmPassword = document.getElementById("confirmPassword").value;

        if(password !== confirmPassword){
            alert("Passwords do not match!");
            return;
        }

        showToast("✅ Registration Successful!");
        window.location.href = "login.html";

    });

}
// Search Products

const searchInput = document.getElementById("searchInput");
const searchBtn = document.getElementById("searchBtn");

if(searchBtn){

    searchBtn.addEventListener("click", function(){

        let searchValue = searchInput.value.toLowerCase();

        const products = document.querySelectorAll(".product");

        products.forEach(function(product){

            let productName = product.querySelector("h3").textContent.toLowerCase();

            if(productName.includes(searchValue)){
                product.style.display = "block";
            }
            else{
                product.style.display = "none";
            }

        });

    });

}const orderForm = document.getElementById("orderForm");

if(orderForm){
    orderForm.addEventListener("submit", function(e){

        e.preventDefault();

        alert("🎉 Order Placed Successfully!");

        localStorage.removeItem("cart");
        localStorage.removeItem("discount");

        let orders = JSON.parse(localStorage.getItem("orders")) || [];

        orders.push({
            date: new Date().toLocaleString(),
            items: JSON.parse(localStorage.getItem("cart")) || []
        });

        localStorage.setItem("orders", JSON.stringify(orders));

        setTimeout(function(){
            window.location.href = "index.html";
        },2000);

    });
}




// Add To Cart

function addToCart(name, price, image){

    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    let exists = cart.find(item => item.name === name);

    if(exists){
        exists.quantity++;
    }else{
        cart.push({
            name:name,
            price:price,
            image:image,
            quantity:1
        });
    }

    localStorage.setItem("cart", JSON.stringify(cart));

    updateCartCount();

    showToast(name + " added to cart!");
}
// Add To Wishlist

function addToWishlist(name, price, image, button){

    let wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];

    let exists = wishlist.some(item => item.name === name);

    if(exists){
        showToast("Already in Wishlist!");
        button.innerHTML = "❤️ Added";
        button.style.background = "green";
        return;
    }

    wishlist.push({
        name:name,
        price:price,
        image:image
    });

    localStorage.setItem("wishlist", JSON.stringify(wishlist));

    button.innerHTML = "❤️ Added";
    button.style.background = "green";

    updateWishlistCount();

    showToast("❤️" + name + " added to Wishlist!");
}
    


// Update Cart Count

function updateCartCount(){

let cart = JSON.parse(localStorage.getItem("cart")) || [];

let cartLink=document.getElementById("cart");

if(cartLink){

cartLink.innerHTML="Cart 🛒 ("+cart.length+")";

}

}

// Update Wishlist Count

function updateWishlistCount(){

let wishlist=JSON.parse(localStorage.getItem("wishlist")) || [];

let wishLink=document.getElementById("wishlist");

if(wishLink){

wishLink.innerHTML="❤️ Wishlist ("+wishlist.length+")";

}

}

window.onload=function(){

updateCartCount();

updateWishlistCount();

}
function filterProducts(category){

    let products = document.querySelectorAll(".product");

    products.forEach(function(product){

        if(category === "all"){
            product.style.display = "block";
        }
        else if(product.classList.contains(category)){
            product.style.display = "block";
        }
        else{
            product.style.display = "none";
        }

    });

}
function sortProducts(){

    let container = document.querySelector(".product-container");

    let products = Array.from(container.querySelectorAll(".product"));

    let option = document.getElementById("sortSelect").value;

    products.sort(function(a,b){

        let priceA = Number(a.querySelector("p").innerText.replace("₹","").replace(/,/g,""));
        let priceB = Number(b.querySelector("p").innerText.replace("₹","").replace(/,/g,""));

        if(option === "low"){
            return priceA - priceB;
        }

        if(option === "high"){
            return priceB - priceA;
        }

        return 0;

    });

    products.forEach(function(product){
        container.appendChild(product);
    });}
let reviewKey = window.location.pathname.split("/").pop() + "Reviews";

function addReview(){

    let name = document.getElementById("reviewName").value;
    let text = document.getElementById("reviewText").value;
    let rating = document.getElementById("reviewRating").value;

    if(name === "" || text === ""){
        showToast("Please fill all fields!");
        return;
    }

    let reviews = JSON.parse(localStorage.getItem(reviewKey)) || [];

    reviews.push({
        name: name,
        text: text,
        rating: rating
    });

    localStorage.setItem(reviewKey, JSON.stringify(reviews));

    document.getElementById("reviewName").value = "";
    document.getElementById("reviewText").value = "";

    loadReviews();

    showToast("⭐ Review Added!");
}

function loadReviews(){

    let reviews = JSON.parse(localStorage.getItem(reviewKey)) || [];

    let output = "";

    reviews.forEach(function(review){

        output += `
        <div class="review">
            <h3>${review.name}</h3>
            <p>${review.rating}</p>
            <p>${review.text}</p>
        </div>
        `;

    });

    let reviewDiv = document.getElementById("reviews");

    if(reviewDiv){
        reviewDiv.innerHTML = output;
    }

}

loadReviews();
let cart = JSON.parse(localStorage.getItem("cart")) || [];
let discount = Number(localStorage.getItem("discount")) || 0;

function displayOrderSummary(){

    let output = "";
    let subtotal = 0;

    cart.forEach(function(item){

        let itemTotal = item.price * item.quantity;

        subtotal += itemTotal;

        output += `
        <div style="padding:15px;border-bottom:1px solid #ddd;">
            <strong>${item.name}</strong><br>
            ₹${item.price} × ${item.quantity} = <strong>₹${itemTotal}</strong>
        </div>
        `;

    });

    let payable = subtotal - discount;

   let summary = document.getElementById("orderSummary");

if(summary){
    summary.innerHTML = output;
}
    document.getElementById("finalBill").innerHTML = `
        Subtotal : ₹${subtotal}<br><br>
        Discount : ₹${discount}<br><br>
        Shipping : <span style="color:green;">FREE</span><br><br>
        <span style="color:green;font-size:28px;">
        Total Payable : ₹${payable}
        </span>
    `;
}
if(document.getElementById("orderSummary")){
    displayOrderSummary();
}function displayOrderSummary(){

    let summary = document.getElementById("orderSummary");
    let bill = document.getElementById("finalBill");

    if(!summary || !bill){
        return;
    }

    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    let output = "";
    let total = 0;

    cart.forEach(function(item){

        total += item.price * item.quantity;

        output += `
        <p>
        ${item.name} × ${item.quantity} 
        = ₹${item.price * item.quantity}
        </p>
        `;
    });

    summary.innerHTML = output;

    bill.innerHTML = "Total: ₹" + total;
}
window.addEventListener("load",function(){

    let loader=document.getElementById("loader");

    if(loader){
        loader.style.display="none";
    }

});
let darkBtn = document.getElementById("darkBtn");

if(darkBtn){

    darkBtn.addEventListener("click",function(){

        document.body.classList.toggle("dark");

        localStorage.setItem(
            "darkMode",
            document.body.classList.contains("dark")
        );

    });

}


// Keep dark mode after refresh

if(localStorage.getItem("darkMode") === "true"){

    document.body.classList.add("dark");

}function logout(){

    showToast("✅ Logout Successful!");

    setTimeout(function(){
        window.location.href="login.html";
    },2000);

}