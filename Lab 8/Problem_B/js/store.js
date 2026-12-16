// TechZone shopping cart functionality

// Store the products added by the user.
const cart = [];

// Get important page elements.
const cartCount = document.getElementById("cartCount");
const cartItems = document.getElementById("cartItems");
const cartTotal = document.getElementById("cartTotal");
const toastElement = document.getElementById("cartToast");
const toastMessage = document.getElementById("toastMessage");

// Create a Bootstrap toast instance.
const cartToast = new bootstrap.Toast(toastElement);

// Update the cart badge, modal list and total price.
function updateCart() {
    cartCount.textContent = cart.length;
    cartItems.innerHTML = "";

    if (cart.length === 0) {
        cartItems.innerHTML = '<li class="list-group-item text-muted">Your cart is empty.</li>';
    } else {
        cart.forEach((item) => {
            const listItem = document.createElement("li");
            listItem.className = "list-group-item d-flex justify-content-between";
            listItem.textContent = item.name;

            const price = document.createElement("span");
            price.textContent = `RM ${item.price.toFixed(2)}`;
            listItem.appendChild(price);
            cartItems.appendChild(listItem);
        });
    }

    const total = cart.reduce((sum, item) => sum + item.price, 0);
    cartTotal.textContent = `RM ${total.toFixed(2)}`;
}

// Add a click event to every Add to Cart button.
document.querySelectorAll(".add-to-cart").forEach((button) => {
    button.addEventListener("click", () => {
        const productName = button.dataset.name;
        const productPrice = Number(button.dataset.price);

        cart.push({
            name: productName,
            price: productPrice
        });

        updateCart();

        // Show a toast message to confirm the selected product.
        toastMessage.textContent = `${productName} added to cart.`;
        cartToast.show();
    });
});

// Basic contact form confirmation.
document.getElementById("contactForm").addEventListener("submit", (event) => {
    event.preventDefault();

    const customerName = document.getElementById("name").value.trim();
    document.getElementById("formMessage").textContent =
        `Thank you, ${customerName}. Your message has been received.`;

    event.target.reset();
});
