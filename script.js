document.addEventListener("DOMContentLoaded", () => {

    const products = [
        { id: 1, name: "Product 1", price: 29.99 },
        { id: 2, name: "Product 2", price: 19.99 },
        { id: 3, name: "Product 3", price: 59.99 }
    ];

    const cart = [];

    const productList = document.getElementById("product-list");
    const cartItems = document.getElementById("cart-items");
    const cartTotalMessage = document.getElementById("cart-total");
    const totalPriceDisplay = document.getElementById("total-price");

    // Display products
    products.forEach(product => {
        const productDiv = document.createElement("div");
        productDiv.classList.add("product");

        productDiv.innerHTML = `
            <span>${product.name} - $${product.price.toFixed(2)}</span>
            <button class="add-btn" data-id="${product.id}">Add to Cart</button>
            <button class="remove-btn" data-id="${product.id}">Remove</button>
        `;

        // add to cart
        productDiv.querySelector(".add-btn").addEventListener("click", () => {
            cart.push(product);
            updateCart();
        });

        // remove from  cart
        productDiv.querySelector(".remove-btn").addEventListener("click", () => {
            const index = cart.findIndex(item => item.id === product.id);
            if (index !== -1) {
                cart.splice(index, 1);
            }
            updateCart();
        });

        productList.appendChild(productDiv);
    });

    // update cart
    function updateCart() {
        cartItems.innerHTML = "";

        if (cart.length === 0) {
            cartItems.innerHTML = `<p id="empty-cart">Your cart is empty</p>`;
            cartTotalMessage.classList.add("hidden");
            return;
        }

        cart.forEach(item => {
            const itemDiv = document.createElement("p");
            itemDiv.textContent = `${item.name} - $${item.price.toFixed(2)}`;
            cartItems.appendChild(itemDiv);
        });

        const total = cart.reduce((sum, item) => sum + item.price, 0);
        totalPriceDisplay.textContent = `$${total.toFixed(2)}`;
        cartTotalMessage.classList.remove("hidden");
    }
});
