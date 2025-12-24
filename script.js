// Dark/Light Mode Toggle
const themeToggle = document.getElementById('theme-toggle');
themeToggle.addEventListener('click', () => {
    document.body.classList.toggle('dark');
    localStorage.setItem('theme', document.body.classList.contains('dark') ? 'dark' : 'light');
    themeToggle.className = document.body.classList.contains('dark') ? 'fas fa-moon' : 'fas fa-sun';
});

// Load theme on page load
if (localStorage.getItem('theme') === 'dark') {
    document.body.classList.add('dark');
    themeToggle.className = 'fas fa-moon';
} else {
    themeToggle.className = 'fas fa-sun';
}

// Product data
const products = [
    { id: 1, name: 'Decorative Vase', price: 8000, rating: 4.5, reviews: 120, category: 'Home Decoration', img: 'images/deco_vase.jpg', featured: true, details: ['Handcrafted ceramic vase', 'Glazed finish for durability', 'Perfect for home or office decor', 'Unique artisan design', 'Eco-friendly materials'] },
    { id: 2, name: 'Wooden Storage Box', price: 12800, rating: 5.0, reviews: 85, category: 'Wooden Crafts', img: 'images/wooden_stboxes.jpg', featured: true, details: ['Solid wood construction', 'Intricate hand-carved patterns', 'Multiple compartments for storage', 'Traditional Sri Lankan craftsmanship', 'Natural wood finish'] },
    { id: 3, name: 'Porcelain Plate', price: 4800, rating: 4.0, reviews: 60, category: 'Porcelain Items', img: 'images/por_plates.jpg', featured: false, details: ['Fine porcelain material', 'Hand-painted design', 'Microwave and dishwasher safe', 'Elegant dinnerware piece', 'Made in Sri Lanka'] },
    { id: 4, name: 'Flower Vase Set', price: 9600, rating: 4.2, reviews: 45, category: 'Flower Arrangements', img: 'images/vase_set.jpg', featured: true, details: ['Set of three vases', 'Various sizes for different arrangements', 'Crystal clear glass', 'Modern design', 'Perfect for floral displays'] },
    { id: 5, name: 'Decorative Candle', price: 3200, rating: 4.3, reviews: 90, category: 'Accessories', img: 'images/deco_candles.jpg', featured: false, details: ['Soy wax candle', 'Fragrant essential oils', 'Hand-poured in small batches', 'Eco-friendly packaging', 'Long burn time'] },
    { id: 6, name: 'Comfort Chair', price: 48000, rating: 5.0, reviews: 30, category: 'Home Decoration', img: 'images/com_chair.jpg', featured: true, details: ['Ergonomic design', 'High-quality upholstery', 'Solid wood frame', 'Comfortable seating', 'Modern style'] },
    { id: 7, name: 'Handwoven Wall Tapestry', price: 8500, rating: 4.8, reviews: 24, category: 'Home Decoration', img: 'images/Handwoven_Wall_Tapestry.jpg', featured: false, details: ['Handwoven textile', 'Traditional patterns', 'Natural fiber materials', 'Wall hanging decor', 'Cultural heritage piece'] },
    { id: 8, name: 'Abstract Wall Art', price: 18000, rating: 4.6, reviews: 50, category: 'Home Decoration', img: 'images/Abstract_Wall_Art.jpg', featured: false, details: ['Abstract design', 'Canvas print', 'Ready to hang', 'Vibrant colors', 'Contemporary art'] },
    { id: 9, name: 'Ornate Candlestick', price: 7000, rating: 4.4, reviews: 65, category: 'Home Decoration', img: 'images/Ornate_Candlestick.jpg', featured: false, details: ['Brass construction', 'Ornate detailing', 'Tabletop decor', 'Antique style', 'Elegant finish'] },
    { id: 10, name: 'Minimalist Bookshelf', price: 35000, rating: 5.0, reviews: 40, category: 'Wooden Crafts', img: 'images/wooden_Crafts.jpg', featured: true, details: ['Minimalist design', 'Solid wood shelves', 'Space-saving', 'Modern aesthetic', 'Durable construction'] },
    { id: 11, name: 'Wooden Coat Rack', price: 22000, rating: 4.5, reviews: 55, category: 'Wooden Crafts', img: 'images/wooden_Crafts.jpg', featured: false, details: ['Wooden coat rack', 'Multiple hooks', 'Wall-mounted', 'Traditional design', 'Functional decor'] },
    { id: 12, name: 'Vintage Picture Frame', price: 6000, rating: 4.2, reviews: 70, category: 'Home Decoration', img: 'images/Vintage_Picture_Frame.jpg', featured: false, details: ['Vintage style frame', 'Wooden construction', 'Various sizes available', 'Elegant design', 'Photo display'] },
    { id: 13, name: 'Ceramic Plant Pot', price: 4500, rating: 4.1, reviews: 80, category: 'Porcelain Items', img: 'images/porcilain_items.jpg', featured: false, details: ['Ceramic plant pot', 'Drainage hole', 'Various sizes', 'Decorative design', 'Indoor plant container'] },
    { id: 14, name: 'Antique Decorative Clock', price: 10000, rating: 4.8, reviews: 35, category: 'Accessories', img: 'images/Acces.jpg', featured: true, details: ['Antique-style clock', 'Working mechanism', 'Decorative piece', 'Tabletop or wall mount', 'Timeless design'] },
    { id: 15, name: 'Modern Sculpture', price: 20000, rating: 4.6, reviews: 25, category: 'Home Decoration', img: 'images/Modern_Sculpture.jpg', featured: false, details: ['Modern sculpture', 'Abstract form', 'Metal or stone material', 'Contemporary art', 'Statement piece'] },
    { id: 16, name: 'Wooden Salad Bowl', price: 6500, rating: 4.7, reviews: 60, category: 'Wooden Crafts', img: 'images/wooden_Crafts.jpg', featured: false, details: ['Wooden salad bowl', 'Large capacity', 'Natural finish', 'Kitchen essential', 'Handcrafted'] },
    { id: 17, name: 'Wooden Serving Tray', price: 7800, rating: 4.8, reviews: 70, category: 'Wooden Crafts', img: 'images/wooden_Crafts.jpg', featured: false, details: ['Wooden serving tray', 'Elegant design', 'Multipurpose use', 'Durable wood', 'Stylish presentation'] },
    { id: 18, name: 'Wooden Jewelry Box', price: 12000, rating: 4.9, reviews: 50, category: 'Wooden Crafts', img: 'images/wooden_Crafts.jpg', featured: false, details: ['Wooden jewelry box', 'Multiple compartments', 'Elegant design', 'Secure storage', 'Handcrafted detail'] },
    { id: 19, name: 'Porcelain Coffee Mug', price: 2500, rating: 4.2, reviews: 80, category: 'Porcelain Items', img: 'images/porcilain_items.jpg', featured: false, details: ['Porcelain coffee mug', 'Comfortable handle', 'Microwave safe', 'Elegant design', 'Everyday use'] },
    { id: 20, name: 'Porcelain Decorative Vase', price: 5500, rating: 4.5, reviews: 65, category: 'Porcelain Items', img: 'images/porcilain_items.jpg', featured: false, details: ['Decorative porcelain vase', 'Elegant shape', 'Fine craftsmanship', 'Home decor', 'Timeless style'] },
    { id: 21, name: 'Porcelain Teapot', price: 8500, rating: 4.6, reviews: 45, category: 'Porcelain Items', img: 'images/porcilain_items.jpg', featured: false, details: ['Porcelain teapot', 'Traditional design', 'High-quality material', 'Tea service', 'Elegant pouring'] },
    { id: 22, name: 'Bouquet of Roses', price: 4500, rating: 4.3, reviews: 90, category: 'Flower Arrangements', img: 'images/flower_arrs.jpg', featured: false, details: ['Fresh rose bouquet', 'Various colors', 'Long-lasting arrangement', 'Romantic gift', 'Professional design'] },
    { id: 23, name: 'Tropical Flower Basket', price: 6200, rating: 4.4, reviews: 55, category: 'Flower Arrangements', img: 'images/flower_arrs.jpg', featured: false, details: ['Tropical flower basket', 'Exotic blooms', 'Basket container', 'Festive arrangement', 'Vibrant colors'] },
    { id: 24, name: 'Orchid Arrangement', price: 7800, rating: 4.7, reviews: 40, category: 'Flower Arrangements', img: 'images/flower_arrs.jpg', featured: false, details: ['Orchid flower arrangement', 'Elegant stems', 'Long-lasting beauty', 'Sophisticated decor', 'Premium quality'] },
    { id: 25, name: 'Succulent Garden', price: 3200, rating: 4.1, reviews: 75, category: 'Flower Arrangements', img: 'images/flower_arrs.jpg', featured: false, details: ['Succulent garden arrangement', 'Low maintenance', 'Various species', 'Decorative planter', 'Indoor/outdoor use'] },
    { id: 26, name: 'Antique Wall Clock', price: 9200, rating: 4.8, reviews: 35, category: 'Accessories', img: 'images/Acces.jpg', featured: false, details: ['Antique wall clock', 'Working timepiece', 'Decorative design', 'Wall-mounted', 'Vintage style'] },
    { id: 27, name: 'Decorative Throw Pillow', price: 4800, rating: 4.2, reviews: 85, category: 'Accessories', img: 'images/Acces.jpg', featured: false, details: ['Decorative throw pillow', 'Soft fabric', 'Various patterns', 'Home comfort', 'Accent piece'] },
    { id: 28, name: 'Ceramic Table Lamp', price: 15000, rating: 4.9, reviews: 25, category: 'Accessories', img: 'images/Acces.jpg', featured: false, details: ['Ceramic table lamp', 'Elegant base', 'Warm light', 'Tabletop lighting', 'Decorative shade'] },
    { id: 29, name: 'Ornate Mirror Frame', price: 6800, rating: 4.5, reviews: 60, category: 'Accessories', img: 'images/Acces.jpg', featured: false, details: ['Ornate mirror frame', 'Wooden construction', 'Elegant detailing', 'Wall decor', 'Reflective surface'] },
    { id: 30, name: 'Wooden Cutting Board', price: 5500, rating: 4.6, reviews: 70, category: 'Wooden Crafts', img: 'images/wooden_Crafts.jpg', featured: false, details: ['Wooden cutting board', 'Kitchen essential', 'Durable surface', 'Natural wood', 'Easy maintenance'] },
    { id: 31, name: 'Wooden Spice Rack', price: 7200, rating: 4.4, reviews: 55, category: 'Wooden Crafts', img: 'images/wooden_Crafts.jpg', featured: false, details: ['Wooden spice rack', 'Multiple shelves', 'Kitchen organization', 'Compact design', 'Functional storage'] },
    { id: 32, name: 'Wooden Wall Shelf', price: 9800, rating: 4.7, reviews: 40, category: 'Wooden Crafts', img: 'images/wooden_Crafts.jpg', featured: false, details: ['Wooden wall shelf', 'Floating design', 'Space-saving', 'Decorative display', 'Sturdy construction'] },
    { id: 33, name: 'Porcelain Salad Bowl', price: 4200, rating: 4.3, reviews: 65, category: 'Porcelain Items', img: 'images/Porcelain_Salad_Bowl.jpg', featured: false, details: ['Porcelain salad bowl', 'Large capacity', 'Elegant design', 'Dishwasher safe', 'Perfect for serving'] },
    { id: 34, name: 'Porcelain Butter Dish', price: 2800, rating: 4.1, reviews: 80, category: 'Porcelain Items', img: 'images/Porcelain_Butter_Dish.jpg', featured: false, details: ['Porcelain butter dish', 'Elegant lid', 'Keeps butter fresh', 'Table setting essential', 'Fine craftsmanship'] },
    { id: 35, name: 'Porcelain Serving Platter', price: 6500, rating: 4.5, reviews: 50, category: 'Porcelain Items', img: 'images/Porcelain_Serving_Platter.jpg', featured: false, details: ['Porcelain serving platter', 'Large size', 'Elegant presentation', 'Oven safe', 'Durable material'] },
    { id: 36, name: 'Lily Bouquet', price: 5200, rating: 4.4, reviews: 75, category: 'Flower Arrangements', img: 'images/Lily_Bouquet.jpg', featured: false, details: ['Fresh lily bouquet', 'Elegant white flowers', 'Long-lasting arrangement', 'Perfect for occasions', 'Professional design'] },
    { id: 37, name: 'Mixed Wildflowers', price: 3800, rating: 4.2, reviews: 90, category: 'Flower Arrangements', img: 'images/Mixed_Wildflowers.jpg', featured: false, details: ['Mixed wildflower bouquet', 'Colorful assortment', 'Fresh and vibrant', 'Natural beauty', 'Eco-friendly'] },
    { id: 38, name: 'Sunflower Arrangement', price: 4500, rating: 4.6, reviews: 60, category: 'Flower Arrangements', img: 'images/Sunflower_Arrangement.jpg', featured: false, details: ['Bright sunflower arrangement', 'Cheerful and vibrant', 'Long stems', 'Perfect gift', 'Sunshine in a vase'] },
    { id: 39, name: 'Decorative Candle Holder', price: 3500, rating: 4.3, reviews: 95, category: 'Accessories', img: 'images/Decorative_Candle_Holder.jpg', featured: false, details: ['Decorative candle holder', 'Elegant metal design', 'Holds standard candles', 'Table centerpiece', 'Ambient lighting'] },
    { id: 40, name: 'Wall Hanging Basket', price: 6200, rating: 4.5, reviews: 45, category: 'Accessories', img: 'images/Wall_Hanging_Basket.jpg', featured: false, details: ['Wall hanging basket', 'Woven design', 'Decorative storage', 'Wall-mounted', 'Rustic charm'] },
    { id: 41, name: 'Ornate Key Holder', price: 2900, rating: 4.0, reviews: 110, category: 'Accessories', img: 'images/Ornate_Key_Holder.jpg', featured: false, details: ['Ornate key holder', 'Decorative design', 'Multiple hooks', 'Entryway organization', 'Elegant finish'] }
];

// Scroll to section
function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        section.scrollIntoView({ behavior: 'smooth' });
    }
}

// Cart functionality
let cart = JSON.parse(localStorage.getItem('cart')) || [];
const cartCount = document.getElementById('cart-count');
const cartLink = document.getElementById('cart-link');
const cartModal = document.getElementById('cart-modal');
const cartItems = document.getElementById('cart-items');
const cartTotal = document.getElementById('cart-total');
const closeModal = document.querySelector('.close');

function updateCart() {
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCount.textContent = totalItems;
    const modalTitle = document.querySelector('#cart-modal h2');
    if (modalTitle) modalTitle.textContent = `Your Cart (${totalItems} items)`;
    cartItems.innerHTML = '';
    let subtotal = 0;
    cart.forEach((item, index) => {
        const itemDiv = document.createElement('div');
        itemDiv.className = 'cart-item';
        itemDiv.innerHTML = `
            <img src="${item.img}" alt="${item.name}" class="cart-item-img">
            <div class="cart-item-details">
                <h4>${item.name}</h4>
                <p>LKR ${item.price.toLocaleString()}</p>
            </div>
            <div class="quantity-controls">
                <button class="qty-btn" data-action="decrease" data-index="${index}">-</button>
                <span>${item.quantity}</span>
                <button class="qty-btn" data-action="increase" data-index="${index}">+</button>
            </div>
            <button class="remove-btn" data-index="${index}">Remove</button>
        `;
        cartItems.appendChild(itemDiv);
        subtotal += item.price * item.quantity;
    });
    document.getElementById('cart-subtotal').textContent = subtotal.toFixed(2);
    document.getElementById('cart-total').textContent = subtotal.toFixed(2);
    localStorage.setItem('cart', JSON.stringify(cart));
}

function showNotification(message) {
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.textContent = message;
    document.body.appendChild(toast);
    setTimeout(() => toast.classList.add('show'), 100);
    setTimeout(() => {
        toast.classList.remove('show');
        setTimeout(() => document.body.removeChild(toast), 300);
    }, 3000);
}

document.querySelectorAll('.add-to-cart').forEach(button => {
    button.addEventListener('click', (e) => {
        const product = e.target.parentElement;
        const name = product.querySelector('h4').textContent;
        const price = parseFloat(product.querySelector('p').textContent.replace('LKR ', '').replace(',', ''));
        const img = product.querySelector('img').src;
        let item = cart.find(i => i.name === name);
        if (item) {
            item.quantity += 1;
        } else {
            cart.push({ name, price, img, quantity: 1 });
        }
        updateCart();
        showNotification('✓ Added to cart!');
    });
});

cartLink.addEventListener('click', (e) => {
    e.preventDefault();
    updateCart();
    cartModal.style.display = 'block';
    cartModal.classList.add('show');
});

closeModal.addEventListener('click', () => {
    cartModal.classList.remove('show');
    setTimeout(() => cartModal.style.display = 'none', 300);
});

// Wishlist functionality
let wishlist = JSON.parse(localStorage.getItem('wishlist')) || [];
const wishlistCount = document.getElementById('wishlist-count');
const wishlistLink = document.getElementById('wishlist-link');
const wishlistModal = document.getElementById('wishlist-modal');
const wishlistItems = document.getElementById('wishlist-items');

function updateWishlist() {
    const totalItems = wishlist.length;
    if (wishlistCount) wishlistCount.textContent = totalItems;
    if (wishlistItems) {
        wishlistItems.innerHTML = '';
        wishlist.forEach((item, index) => {
            const itemDiv = document.createElement('div');
            itemDiv.className = 'wishlist-item';
            itemDiv.innerHTML = `
                <img src="${item.img}" alt="${item.name}" class="wishlist-item-img">
                <div class="wishlist-item-details">
                    <h4>${item.name}</h4>
                    <p>LKR ${item.price.toLocaleString()}</p>
                </div>
                <div class="wishlist-actions">
                    <button class="add-to-cart-wishlist" data-index="${index}">Add to Cart</button>
                    <button class="remove-wishlist" data-index="${index}">Remove</button>
                </div>
            `;
            wishlistItems.appendChild(itemDiv);
        });
    }
    localStorage.setItem('wishlist', JSON.stringify(wishlist));
}

function toggleWishlist(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    const existingIndex = wishlist.findIndex(item => item.id === productId);
    if (existingIndex > -1) {
        wishlist.splice(existingIndex, 1);
        showNotification('Removed from wishlist');
    } else {
        wishlist.push({
            id: product.id,
            name: product.name,
            price: product.price,
            img: product.img
        });
        showNotification('Added to wishlist');
    }
    updateWishlist();
}

if (wishlistLink) {
    wishlistLink.addEventListener('click', (e) => {
        e.preventDefault();
        updateWishlist();
        wishlistModal.style.display = 'block';
        wishlistModal.classList.add('show');
    });
}

if (wishlistModal) {
    const closeWishlist = wishlistModal.querySelector('.close');
    if (closeWishlist) {
        closeWishlist.addEventListener('click', () => {
            wishlistModal.classList.remove('show');
            setTimeout(() => wishlistModal.style.display = 'none', 300);
        });
    }
}

// Wishlist modal interactions
document.addEventListener('click', (e) => {
    if (e.target.classList.contains('add-to-cart-wishlist')) {
        const index = parseInt(e.target.dataset.index);
        const item = wishlist[index];
        if (item) {
            let cartItem = cart.find(c => c.id === item.id);
            if (cartItem) {
                cartItem.quantity += 1;
            } else {
                cart.push({
                    id: item.id,
                    name: item.name,
                    price: item.price,
                    img: item.img,
                    quantity: 1
                });
            }
            updateCart();
            showNotification(`✓ Added ${item.name} to cart!`);
        }
    } else if (e.target.classList.contains('remove-wishlist')) {
        const index = parseInt(e.target.dataset.index);
        wishlist.splice(index, 1);
        updateWishlist();
        showNotification('Removed from wishlist');
    }
});

document.getElementById('continue-shopping').addEventListener('click', () => {
    cartModal.classList.remove('show');
    setTimeout(() => cartModal.style.display = 'none', 300);
});

document.getElementById('checkout-btn').addEventListener('click', () => {
    cartModal.classList.remove('show');
    setTimeout(() => cartModal.style.display = 'none', 300);
    const customerModal = document.getElementById('customer-modal');
    customerModal.style.display = 'block';
    customerModal.classList.add('show');
});

cartItems.addEventListener('click', (e) => {
    if (e.target.classList.contains('qty-btn')) {
        const index = parseInt(e.target.dataset.index);
        const action = e.target.dataset.action;
        if (action === 'increase') {
            cart[index].quantity += 1;
        } else if (action === 'decrease' && cart[index].quantity > 1) {
            cart[index].quantity -= 1;
        }
        updateCart();
    } else if (e.target.classList.contains('remove-btn')) {
        const index = parseInt(e.target.dataset.index);
        cart.splice(index, 1);
        updateCart();
    }
});

window.addEventListener('click', (e) => {
    if (e.target === cartModal) {
        cartModal.classList.remove('show');
        setTimeout(() => cartModal.style.display = 'none', 300);
    }
});

// Payment Modal
const paymentModal = document.getElementById('payment-modal');
const paymentClose = document.getElementById('payment-close');
const paymentForm = document.getElementById('payment-form');

// Customer Modal
const customerModal = document.getElementById('customer-modal');
const customerClose = document.getElementById('customer-close');
const customerForm = document.getElementById('customer-form');
const continueToPaymentBtn = document.getElementById('continue-to-payment-btn');

if (customerClose) {
    customerClose.addEventListener('click', () => {
        customerModal.classList.remove('show');
        setTimeout(() => customerModal.style.display = 'none', 300);
    });
}

if (customerForm) {
    customerForm.addEventListener('submit', (e) => {
        e.preventDefault();
        // Basic validation
        const name = document.getElementById('customer-name').value.trim();
        const phone = document.getElementById('customer-phone').value.trim();
        const email = document.getElementById('customer-email').value.trim();

        if (!name || !phone || !email) {
            alert('Please fill in all required fields.');
            return;
        }

        // Simple email validation
        if (!validateEmail(email)) {
            alert('Please enter a valid email address.');
            return;
        }

        // Simple phone validation (Sri Lankan format)
        if (!/^(\+94|0)[0-9]{9}$/.test(phone.replace(/\s/g, ''))) {
            alert('Please enter a valid Sri Lankan phone number.');
            return;
        }

        // If all validations pass, proceed to payment
        customerModal.classList.remove('show');
        setTimeout(() => {
            customerModal.style.display = 'none';
            paymentModal.style.display = 'block';
            paymentModal.classList.add('show');
        }, 300);
    });
}

window.addEventListener('click', (e) => {
    if (e.target === customerModal) {
        customerModal.classList.remove('show');
        setTimeout(() => customerModal.style.display = 'none', 300);
    }
});

if (paymentClose) {
    paymentClose.addEventListener('click', () => {
        paymentModal.classList.remove('show');
        setTimeout(() => paymentModal.style.display = 'none', 300);
    });
}

if (paymentForm) {
    paymentForm.addEventListener('submit', (e) => {
        e.preventDefault();
        // Basic validation
        const cardName = document.getElementById('card-name').value.trim();
        const cardNumber = document.getElementById('card-number').value.trim();
        const expiry = document.getElementById('expiry-date').value.trim();
        const cvv = document.getElementById('cvv').value.trim();
        const address = document.getElementById('billing-address').value.trim();

        if (!cardName || !cardNumber || !expiry || !cvv || !address) {
            alert('Please fill in all required fields.');
            return;
        }

        // Simple card number validation (16 digits)
        if (!/^\d{16}$/.test(cardNumber.replace(/\s/g, ''))) {
            alert('Please enter a valid 16-digit card number.');
            return;
        }

        // Simple expiry validation (MM/YY)
        if (!/^\d{2}\/\d{2}$/.test(expiry)) {
            alert('Please enter expiry date in MM/YY format.');
            return;
        }

        // Simple CVV validation (3 digits)
        if (!/^\d{3}$/.test(cvv)) {
            alert('Please enter a valid 3-digit CVV.');
            return;
        }

        // If all validations pass
        alert('Payment successful! Thank you for your purchase.');
        cart = [];
        updateCart();
        paymentModal.classList.remove('show');
        setTimeout(() => paymentModal.style.display = 'none', 300);
        paymentForm.reset();
    });
}

window.addEventListener('click', (e) => {
    if (e.target === paymentModal) {
        paymentModal.classList.remove('show');
        setTimeout(() => paymentModal.style.display = 'none', 300);
    }
});

// Learn More button
document.addEventListener('click', (e) => {
    if (e.target.classList.contains('learn-more-btn')) {
        scrollToSection('about');
    }
});

// Chat Bot
const chatToggle = document.getElementById('chat-toggle');
const chatWindow = document.getElementById('chat-window');
const chatClose = document.getElementById('chat-close');
const chatMessages = document.getElementById('chat-messages');
const chatInput = document.getElementById('chat-input');
const sendChat = document.getElementById('send-chat');

chatToggle.addEventListener('click', () => {
    chatWindow.classList.add('open');
});

chatClose.addEventListener('click', () => {
    chatWindow.classList.remove('open');
});

sendChat.addEventListener('click', () => {
    const message = chatInput.value.trim();
    if (message) {
        const userMsg = document.createElement('div');
        userMsg.className = 'message user';
        userMsg.textContent = message;
        chatMessages.appendChild(userMsg);
        chatInput.value = '';

        // Bot response
        setTimeout(() => {
            const botMsg = document.createElement('div');
            botMsg.className = 'message bot';
            let response = 'Thank you for your message. How else can I help?';
            if (message.toLowerCase().includes('product')) {
                response = 'We offer a variety of handcrafted items including Home Decoration, Wooden Crafts, Porcelain Items, Flower Arrangements, and Accessories.';
            } else if (message.toLowerCase().includes('shipping')) {
                response = 'We offer free shipping on orders over LKR 10,000. International shipping is available.';
            } else if (message.toLowerCase().includes('store') || message.toLowerCase().includes('location')) {
                response = 'We have stores in Colombo, Kandy, Galle, Kalutara, and Anuradhapura.';
            } else if (message.toLowerCase().includes('return')) {
                response = 'We accept returns within 30 days of purchase. Items must be in original condition.';
            }
            botMsg.textContent = response;
            chatMessages.appendChild(botMsg);
            chatMessages.scrollTop = chatMessages.scrollHeight;
        }, 1000);
    }
});

chatInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        sendChat.click();
    }
});

// Quick options
document.querySelectorAll('.quick-options button').forEach(button => {
    button.addEventListener('click', () => {
        chatInput.value = button.textContent;
        sendChat.click();
    });
});

// Close on outside click
document.addEventListener('click', (e) => {
    if (!chatWindow.contains(e.target) && e.target !== chatToggle) {
        chatWindow.classList.remove('open');
    }
});

// Mobile Navigation
const mobileMenuToggle = document.getElementById('mobile-menu-toggle');
const mobileNav = document.getElementById('mobile-nav');
const mobileNavClose = document.getElementById('mobile-nav-close');
const mobileNavOverlay = document.getElementById('mobile-nav-overlay');

if (mobileMenuToggle && mobileNav && mobileNavClose && mobileNavOverlay) {
    mobileMenuToggle.addEventListener('click', () => {
        mobileNav.classList.add('open');
        mobileNavOverlay.style.display = 'block';
    });

    mobileNavClose.addEventListener('click', () => {
        mobileNav.classList.remove('open');
        mobileNavOverlay.style.display = 'none';
    });

    // Close on outside click
    mobileNavOverlay.addEventListener('click', () => {
        mobileNav.classList.remove('open');
        mobileNavOverlay.style.display = 'none';
    });
}

// Search functionality
const searchIcon = document.getElementById('search-icon');
const searchInput = document.getElementById('search-input');

if (searchIcon && searchInput) {
    searchIcon.addEventListener('click', () => {
        searchInput.classList.toggle('show');
        if (searchInput.classList.contains('show')) {
            searchInput.focus();
        } else {
            searchInput.value = '';
        }
    });

    searchInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            const query = searchInput.value.trim();
            if (query) {
                const product = products.find(p => p.name.toLowerCase() === query.toLowerCase());
                if (product) {
                    window.location.href = `product-detail.html?id=${product.id}`;
                } else {
                    window.location.href = `product.html?search=${encodeURIComponent(query)}`;
                }
            }
        }
    });

    // Close search on outside click
    document.addEventListener('click', (e) => {
        if (!e.target.closest('.search-container')) {
            searchInput.classList.remove('show');
            searchInput.value = '';
        }
    });
} else if (searchIcon) {
    // For pages without search input, clicking icon redirects to products page
    searchIcon.addEventListener('click', () => {
        window.location.href = 'product.html';
    });
}

// Newsletter Signup
const newsletterBtn = document.querySelector('.newsletter-btn');
const newsletterInput = document.querySelector('.newsletter-input');

if (newsletterBtn && newsletterInput) {
    newsletterBtn.addEventListener('click', () => {
        const email = newsletterInput.value.trim();
        if (email) {
            if (validateEmail(email)) {
                showNotification('✓ Thank you for subscribing! Check your email for exclusive offers.');
                newsletterInput.value = '';
            } else {
                showNotification('⚠ Please enter a valid email address.');
            }
        } else {
            showNotification('⚠ Please enter your email address.');
        }
    });

    newsletterInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            newsletterBtn.click();
        }
    });
}

function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

// Product Detail Page Functionality
function loadProductDetail() {
    const urlParams = new URLSearchParams(window.location.search);
    const productId = parseInt(urlParams.get('id'));

    if (!productId) {
        window.location.href = 'product.html';
        return;
    }

    const product = products.find(p => p.id === productId);

    if (!product) {
        window.location.href = 'product.html';
        return;
    }

    // Populate product data
    document.getElementById('product-name').textContent = product.name;
    document.getElementById('product-img').src = product.img;
    document.getElementById('product-img').alt = product.name;
    document.getElementById('product-title').textContent = product.name;
    document.getElementById('product-price').textContent = `LKR ${product.price.toLocaleString()}`;
    document.getElementById('product-description').textContent = product.details ? product.details[0] : 'Beautiful handcrafted item from Sri Lanka.';
    document.getElementById('product-sku').textContent = `LL${product.id.toString().padStart(3, '0')}`;
    document.getElementById('product-category').textContent = product.category;

    // Rating display
    const ratingElement = document.getElementById('product-rating');
    const fullStars = Math.floor(product.rating);
    const hasHalfStar = product.rating % 1 !== 0;
    let starsHTML = '';

    for (let i = 0; i < fullStars; i++) {
        starsHTML += '<i class="fas fa-star"></i>';
    }

    if (hasHalfStar) {
        starsHTML += '<i class="fas fa-star-half-alt"></i>';
    }

    const emptyStars = 5 - Math.ceil(product.rating);
    for (let i = 0; i < emptyStars; i++) {
        starsHTML += '<i class="far fa-star"></i>';
    }

    starsHTML += ` (${product.rating}) (${product.reviews} reviews)`;
    ratingElement.innerHTML = starsHTML;

    // Featured label
    const featuredLabel = document.getElementById('featured-label');
    if (product.featured) {
        featuredLabel.textContent = 'Featured';
        featuredLabel.style.display = 'block';
    } else {
        featuredLabel.style.display = 'none';
    }

    // Details tab content
    if (product.details && product.details.length > 0) {
        document.getElementById('details-description').textContent = product.details[0];
        const bulletsList = document.getElementById('details-bullets');
        bulletsList.innerHTML = '';
        product.details.forEach(detail => {
            const li = document.createElement('li');
            li.textContent = detail;
            bulletsList.appendChild(li);
        });
    }

    // Reviews summary
    document.getElementById('reviews-summary').textContent = `Average rating: ${product.rating} out of 5 stars (${product.reviews} reviews)`;

    // Generate sample reviews
    const reviewsList = document.getElementById('reviews-list');
    reviewsList.innerHTML = '';
    const sampleReviews = [
        { name: 'Sarah M.', rating: 5, text: 'Absolutely beautiful craftsmanship! Worth every penny.' },
        { name: 'Rajesh K.', rating: 5, text: 'Authentic Sri Lankan quality. Fast shipping too!' },
        { name: 'Emma L.', rating: 4, text: 'Love the unique design. Great addition to my home decor.' }
    ];

    sampleReviews.forEach(review => {
        const reviewDiv = document.createElement('div');
        reviewDiv.className = 'review-item';
        reviewDiv.innerHTML = `
            <div class="review-header">
                <strong>${review.name}</strong>
                <div class="review-rating">
                    ${'<i class="fas fa-star"></i>'.repeat(review.rating)}
                    ${'<i class="far fa-star"></i>'.repeat(5 - review.rating)}
                </div>
            </div>
            <p class="review-text">${review.text}</p>
        `;
        reviewsList.appendChild(reviewDiv);
    });
}

// Tab functionality
function initializeTabs() {
    const tabBtns = document.querySelectorAll('.tab-btn');
    const tabPanes = document.querySelectorAll('.tab-pane');

    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Remove active class from all tabs
            tabBtns.forEach(b => b.classList.remove('active'));
            tabPanes.forEach(p => p.classList.remove('active'));

            // Add active class to clicked tab
            btn.classList.add('active');
            const tabId = btn.getAttribute('data-tab');
            document.getElementById(tabId).classList.add('active');
        });
    });
}

// Quantity selector functionality
function initializeQuantitySelector() {
    const decreaseBtn = document.getElementById('decrease-qty');
    const increaseBtn = document.getElementById('increase-qty');
    const quantitySpan = document.getElementById('quantity');

    if (decreaseBtn && increaseBtn && quantitySpan) {
        let quantity = 1;

        decreaseBtn.addEventListener('click', () => {
            if (quantity > 1) {
                quantity--;
                quantitySpan.textContent = quantity;
            }
        });

        increaseBtn.addEventListener('click', () => {
            if (quantity < 10) { // Max quantity limit
                quantity++;
                quantitySpan.textContent = quantity;
            }
        });
    }
}

// Add to cart from product detail page
function initializeAddToCart() {
    const addToCartBtn = document.getElementById('add-to-cart-detail');
    const wishlistBtn = document.getElementById('wishlist-btn');

    if (addToCartBtn) {
        addToCartBtn.addEventListener('click', () => {
            const urlParams = new URLSearchParams(window.location.search);
            const productId = parseInt(urlParams.get('id'));
            const quantity = parseInt(document.getElementById('quantity').textContent);

            const product = products.find(p => p.id === productId);
            if (product) {
                let item = cart.find(i => i.id === product.id);
                if (item) {
                    item.quantity += quantity;
                } else {
                    cart.push({
                        id: product.id,
                        name: product.name,
                        price: product.price,
                        img: product.img,
                        quantity: quantity
                    });
                }
                updateCart();
                showNotification(`✓ Added ${quantity} ${product.name}(s) to cart!`);
            }
        });
    }

    if (wishlistBtn) {
        const urlParams = new URLSearchParams(window.location.search);
        const productId = parseInt(urlParams.get('id'));
        const isInWishlist = wishlist.some(item => item.id === productId);
        wishlistBtn.classList.toggle('active', isInWishlist);

        wishlistBtn.addEventListener('click', () => {
            toggleWishlist(productId);
            const isNowInWishlist = wishlist.some(item => item.id === productId);
            wishlistBtn.classList.toggle('active', isNowInWishlist);
        });
    }
}

// Initialize product detail page
if (window.location.pathname.includes('product-detail.html')) {
    loadProductDetail();
    initializeTabs();
    initializeQuantitySelector();
    initializeAddToCart();
}

// Initialize cart on page load
updateCart();
updateWishlist();

// Product listing page functionality
function renderProducts(productsToShow = products) {
    const productGrid = document.getElementById('product-grid');
    const productCount = document.getElementById('product-count');
    
    if (!productGrid) return;
    
    productGrid.innerHTML = '';
    
    productsToShow.forEach(product => {
        const productDiv = document.createElement('div');
        productDiv.className = 'product';
        productDiv.innerHTML = `
            <div class="product-image-container">
                <img src="${product.img}" alt="${product.name}">
                <button class="wishlist-btn ${wishlist.some(item => item.id === product.id) ? 'active' : ''}" data-product-id="${product.id}">
                    <i class="fas fa-heart"></i>
                </button>
                ${product.featured ? '<span class="featured-badge">Featured</span>' : ''}
            </div>
            <h4>${product.name}</h4>
            <p>LKR ${product.price.toLocaleString()}</p>
            <div class="rating">${'★'.repeat(Math.floor(product.rating))}${product.rating % 1 !== 0 ? '☆' : ''}${'☆'.repeat(5 - Math.ceil(product.rating))} (${product.rating})</div>
        `;
        productDiv.addEventListener('click', (e) => {
            if (!e.target.closest('.wishlist-btn')) {
                window.location.href = `product-detail.html?id=${product.id}`;
            }
        });
        productGrid.appendChild(productDiv);
    });
    
    if (productCount) {
        productCount.textContent = `${productsToShow.length} items`;
    }
}

// Initialize product listing page
if (window.location.pathname.includes('product.html')) {
    const urlParams = new URLSearchParams(window.location.search);
    const searchQuery = urlParams.get('search');
    let productsToShow = products;
    if (searchQuery) {
        productsToShow = products.filter(p => p.name.toLowerCase().includes(searchQuery.toLowerCase()) || p.category.toLowerCase().includes(searchQuery.toLowerCase()));
    }
    renderProducts(productsToShow);
    
    // Sidebar search functionality
    const sidebarSearch = document.getElementById('search');
    if (sidebarSearch) {
        sidebarSearch.addEventListener('input', (e) => {
            const query = e.target.value.trim().toLowerCase();
            let filteredProducts = products;
            if (query) {
                filteredProducts = products.filter(p => p.name.toLowerCase().includes(query) || p.category.toLowerCase().includes(query));
            }
            renderProducts(filteredProducts);
        });
    }
    
    // Add event listeners for wishlist buttons
    document.addEventListener('click', (e) => {
        if (e.target.closest('.wishlist-btn')) {
            e.preventDefault();
            const btn = e.target.closest('.wishlist-btn');
            const productId = parseInt(btn.dataset.productId);
            toggleWishlist(productId);
            
            // Update button state
            const isInWishlist = wishlist.some(item => item.id === productId);
            btn.classList.toggle('active', isInWishlist);
        }
    });
}