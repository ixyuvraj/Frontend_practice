document.addEventListener("DOMContentLoaded", () => {
    const products = [
        {id: 1, name: "product 1", price: 30},
        {id: 2, name: "product 2", price: 40},
        {id: 3, name: "product 3", price: 50},
    ];

    const cart = JSON.parse(localStorage.getItem("cart")) || [];


    const productList = document.getElementById("product-list");

    const cartItems = document.getElementById("cart-items");
    const emptyCartMsg = document.getElementById("empty-cart");
    const cartTotalMsg = document.getElementById("cart-total");
    const totalPriceDisp = document.getElementById('total-price');
    const checkoutBtn = document.getElementById('checkout-btn');

    const saveCart = () =>{
        localStorage.setItem("cart", JSON.stringify(cart));
    }



    products.forEach(product => {
        const prodDiv = document.createElement('div');

        prodDiv.classList.add('product');
        prodDiv.innerHTML = `
        <span>${product.name} - $${product.price}</span>
        <button data-id="${product.id}">Add to cart</button>
        
        `;

        productList.appendChild(prodDiv);
    });

    productList.addEventListener('click', (e) =>{
        if(e.target.tagName === 'BUTTON'){
            const prodId = parseInt(e.target.getAttribute('data-id'));
            const chosenProd = products.find(p => p.id === prodId);

           

            addToCart(chosenProd);
        }
    });

    const removeItem = (index) =>{
        cart.splice(index, 1);
        saveCart();
        renderCart();
    }

    cartItems.addEventListener('click',  (e)=>{
        if(e.target.tagName ==="BUTTON"){
            const index = e.target.dataset.id;
            removeItem(index);

        }
    })


    const addToCart = (product) => {
        cart.push(product);
        saveCart();
        renderCart();
    }

    const renderCart = () =>{
        cartItems.innerText = "";

        let totalPrice = 0;

        if(cart.length > 0){

            emptyCartMsg.classList.add("hidden");
            cartTotalMsg.classList.remove("hidden");
            cart.forEach( (item, index) => {
                totalPrice += item.price;
                const cartItem = document.createElement("div");
                cartItem.innerHTML = `
                ${item.name} - $${item.price}
                <button data-id="${index}">Remove</button>
                `;

                cartItems.appendChild(cartItem);
                totalPriceDisp.textContent = ` $${totalPrice}`;

            });



        } 
        else{
            emptyCartMsg.classList.remove("hidden");
        }
    };


    checkoutBtn.addEventListener('click', ()=>{
        cart.length = 0;
        alert("checlout successfully");
        saveCart();
        renderCart();
    });

    renderCart();

});