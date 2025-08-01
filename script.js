//Hamburger Menu Toggle
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');


if (hamburger && navLinks) {
    hamburger.addEventListener('click', () => {
        navLinks.classList.toggle(`active`);
    });
} else {
    console.error('Hamburger or navLinks element not found');
}


// Dark Mode Toggle
const darkToggle = document.getElementById('darkModeToggle');

if (darkToggle) {
    darkToggle.addEventListener('click', () => {
        document.body.classList.toggle('dark-mode');
    });
} else {
    console.error('Dark mode toggle element not found');
}

// Product Data (standardized names, prices, and image paths)
const product = [
    {name: 'JBL',price: $200,img: '/images/JBL B.jpeg'},
    {name: 'Google Pixel',price: $1500,img: '/images/Google Pixel 9.jpeg'},
    {name: 'Iphone 16',price: $1800,img: '/images/iphone 16.jpeg'},
    {name: 'Iphone 15 pro max',price: $1000,img: '/images/iphone 15 pro max.jpeg'},
    {name: 'Television',price: $589,img: '/images/T V.jpeg'},
    {name: 'Redmi 20',price: $434,img: '/images/Redmi 20.jpeg'},
    {name: 'Z flip 6',price: $7990,img: '/images/Z flip 6.jpeg'},
    {name: 'laptop',price: $890,img: '/images/laptop 35.jpeg'},
    {name: 'Pure top',price: $90,img: '/images/pure top.jpg'},
    {name: 'Z fold 5',price: $689,img: '/images/z fold 5.jpeg'},
    {name: 'Vivo Y19',price: $546,imag: '/images/vivo Y19.jpeg'},
    {name: 'Xiaomi Redmi',price: $289,img: '/images/Xiaomi  Redmi A5.jpeg'},
    {name: 'Samsung',price: $2000,img: '/images/samsung.jpeg'},
    {name: 'Samsung s24',price: $899,img: '/images/Samsung s24.jpeg'},
    {name: 'soon',price: $555,img: '/images/soon.jpg'},
    {name: 'PS5',price: $879,img: '/images/ps5.jpeg'},
    {name: 'Iphone power bank',price: $234,img: '/images/iphone power bank.jpeg'},
    {name: 'Vivo 45',price: $155,img: '/images/vivo 45.jpeg'},
    {name: 'crafting',price: $646,img: '/images/crafting.jpg'},


];


// Render Products
const productGrid = document.getElementById('productGrid');

function renderProducts(productArray) {
    if (!productGrid) {
        console.error('Product grid element not found');
        return;
    }
    productGrid.innerHTML = '';
    productArray.forEach(product => {
        const card = document.createElement('div');
        card.className = 'product-card';
        card.innerHTML = `
            <img src="${product.img}" alt="${product.name} product image" />
            <h3>${product.name}</h3>
            <p>$${product.price.toFixed(2)}</p>
            <button onclick="addToCart('${product.name}')">Add to Cart</button>
        `;
        productGrid.appendChild(card);
    });
}

if (productGrid) {
    renderProducts(products);
} else {
    console.error('Product grid element not found');
}

// Search Function
const searchInput = document.getElementById('searchInput');

if (searchInput) {
    searchInput.addEventListener('input', () => {
        const value = searchInput.value.toLowerCase();
        const filtered = products.filter(p =>
            p.name.toLowerCase().includes(value)
        );
        renderProducts(filtered);
    });
} else {
    console.error('Search input element not found');
}

// Cart Counter
let cartCount = 0;
const cartCountElement = document.getElementById('cartCount');

function addToCart(productName) {
    if (cartCountElement) {
        cartCount++;
        cartCountElement.textContent = cartCount;
        console.log(`Added ${productName} to cart. Total items: ${cartCount}`);
    } else {
        console.error('Cart count element not found');
    }
}