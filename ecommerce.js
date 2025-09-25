const cartItemsDiv = document.getElementById('cart-items');
const wishlistItemsDiv = document.getElementById('wishlist-items');
const totalSpan = document.getElementById('total');
const cartCount = document.getElementById('cart-count');
const wishlistCount = document.getElementById('wishlist-count');
const payBtn = document.getElementById('pay-now');

let cart = [];
let wishlist = [];

// Add to Cart
document.querySelectorAll('.add-to-cart').forEach(button => {
    button.addEventListener('click', () => {
        const card = button.closest('.product-card');
        const name = card.dataset.name;
        const price = parseFloat(card.dataset.price);
        const quantity = parseInt(card.querySelector('.quantity').value);

        const existing = cart.find(p => p.name === name);
        if (existing) existing.quantity += quantity;
        else cart.push({ name, price, quantity });

        updateCart();
    });
});

// Add to Wishlist
document.querySelectorAll('.add-to-wishlist').forEach(button => {
    button.addEventListener('click', () => {
        const card = button.closest('.product-card');
        const name = card.dataset.name;
        if (!wishlist.includes(name)) wishlist.push(name);
        updateWishlist();
    });
});

function updateCart() {
    cartItemsDiv.innerHTML = '';
    let total = 0;
    cart.forEach(item => {
        const div = document.createElement('div');
        div.innerText = '${item.name} x ${item.quantity} - $${(item.price * item.quantity).toFixed(2)}';
        cartItemsDiv.appendChild(div);
        total += item.price * item.quantity;
    });
    totalSpan.innerText = total.toFixed(2);
    cartCount.innerText = cart.length;
}

function updateWishlist() {
    wishlistItemsDiv.innerHTML = '';
    wishlist.forEach(item => {
        const div = document.createElement('div');
        div.innerText = item;
        wishlistItemsDiv.appendChild(div);
    });
    wishlistCount.innerText = wishlist.length;
}

// Payment
payBtn.addEventListener('click', () => {
    if(cart.length === 0) {
        alert("Cart is empty!");
        return;
    }
    alert('Payment successful! Total paid: $${totalSpan.innerText}');
    cart = [];
    updateCart();
});