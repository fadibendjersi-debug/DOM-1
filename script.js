// Select all product cards
const products = document.querySelectorAll('.card-body > .card'); // Only the inner card
const totalPriceEl = document.querySelector('.total');

function updateTotal() {
    let total = 0;
    products.forEach(product => {
        const quantityEl = product.querySelector('.quantity');
        const quantity = parseInt(quantityEl.textContent);
        const priceText = product.querySelector('.unit-price').textContent;
        const price = parseFloat(priceText.replace('$','').trim());
        total += quantity * price;
    });
    totalPriceEl.textContent = total + " $";
}

products.forEach(product => {
    const plusBtn = product.querySelector('.fa-plus-circle');
    const minusBtn = product.querySelector('.fa-minus-circle');
    const quantityEl = product.querySelector('.quantity');
    const deleteBtn = product.querySelector('.fa-trash-alt');
    const heartBtn = product.querySelector('.fa-heart');

    // Increase quantity
    plusBtn.addEventListener('click', () => {
        let quantity = parseInt(quantityEl.textContent);
        quantity++;
        quantityEl.textContent = quantity;
        updateTotal();
    });

    // Decrease quantity
    minusBtn.addEventListener('click', () => {
        let quantity = parseInt(quantityEl.textContent);
        if(quantity > 0){
            quantity--;
            quantityEl.textContent = quantity;
            updateTotal();
        }
    });

    // Delete product
    deleteBtn.addEventListener('click', () => {
        product.parentElement.remove(); // Remove the .card-body wrapper
        updateTotal();
    });

    // Like product
    heartBtn.addEventListener('click', () => {
        heartBtn.classList.toggle('liked');
    });
});

// Initialize total price
updateTotal();
