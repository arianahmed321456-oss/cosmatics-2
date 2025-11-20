
// ===== GLOBAL VARIABLES =====
let cartCount = 0;
let isAdmin = false;
let products = [
    {
        id: 1,
        name: "Luminous Foundation",
        price: 48.00,
        category: "Face",
        image: "fas fa-palette",
        description: "Weightless foundation with buildable coverage and a natural, luminous finish."
    },
    {
        id: 2,
        name: "Velvet Lipstick",
        price: 32.00,
        category: "Lips",
        image: "fas fa-kiss-wink-heart",
        description: "Creamy matte lipstick with intense color payoff and comfortable wear."
    },
    {
        id: 3,
        name: "Glow Highlighter",
        price: 36.00,
        category: "Face",
        image: "fas fa-sun",
        description: "Pearlescent highlighter that creates a natural-looking lit-from-within glow."
    },
    {
        id: 4,
        name: "Mascara Noir",
        price: 28.00,
        category: "Eyes",
        image: "fas fa-eye",
        description: "Lengthening and volumizing mascara for dramatic lashes without clumping."
    },
    {
        id: 5,
        name: "Rose Quartz Serum",
        price: 65.00,
        category: "Skincare",
        image: "fas fa-gem",
        description: "Hydrating facial serum with rose quartz extract for radiant, plump skin."
    },
    {
        id: 6,
        name: "Radiance Set",
        price: 120.00,
        category: "Sets",
        image: "fas fa-gift",
        description: "Complete skincare routine including cleanser, serum, and moisturizer."
    }
];

// ===== DOM ELEMENTS =====
const loadingScreen = document.getElementById('loadingScreen');
const header = document.getElementById('header');
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const mainNav = document.getElementById('mainNav');
const particlesContainer = document.getElementById('particlesContainer');
const productsGrid = document.getElementById('productsGrid');
const cartIcon = document.getElementById('cartIcon');
const cartCountElement = document.querySelector('.cart-count');
const userIcon = document.getElementById('userIcon');
const loginModal = document.getElementById('loginModal');
const closeLoginModal = document.getElementById('closeLoginModal');
const signupModal = document.getElementById('signupModal');
const closeSignupModal = document.getElementById('closeSignupModal');
const showSignupModal = document.getElementById('showSignupModal');
const showLoginModal = document.getElementById('showLoginModal');
const loginForm = document.getElementById('loginForm');
const signupForm = document.getElementById('signupForm');
const contactForm = document.getElementById('contactForm');
const adminToggle = document.getElementById('adminToggle');
const adminPanel = document.getElementById('adminPanel');
const logoutBtn = document.getElementById('logoutBtn');
const addProductBtn = document.getElementById('addProductBtn');
const editProductBtn = document.getElementById('editProductBtn');

// ===== INITIALIZATION =====
document.addEventListener('DOMContentLoaded', function() {
    // Simulate loading
    setTimeout(() => {
        loadingScreen.style.opacity = '0';
        setTimeout(() => {
            loadingScreen.style.display = 'none';
            initAnimations();
        }, 800);
    }, 2000);

    // Create particles
    createParticles();
    
    // Render products
    renderProducts();
    
    // Initialize event listeners
    initEventListeners();
});

// ===== FUNCTIONS =====
function initAnimations() {
    // Animate hero elements
    gsap.to('.hero h1', {
        duration: 1,
        opacity: 1,
        y: 0,
        ease: 'power3.out'
    });
    
    gsap.to('.hero p', {
        duration: 1,
        opacity: 1,
        y: 0,
        delay: 0.3,
        ease: 'power3.out'
    });
    
    gsap.to('.hero-btns', {
        duration: 1,
        opacity: 1,
        y: 0,
        delay: 0.6,
        ease: 'power3.out'
    });
    
    // Animate product cards on scroll
    gsap.registerPlugin(ScrollTrigger);
    
    gsap.utils.toArray('.product-card').forEach((card, i) => {
        gsap.fromTo(card, {
            opacity: 0,
            y: 50
        }, {
            opacity: 1,
            y: 0,
            duration: 0.8,
            delay: i * 0.1,
            scrollTrigger: {
                trigger: card,
                start: 'top 80%',
                toggleActions: 'play none none reverse'
            }
        });
    });
    
    // Animate about section
    gsap.utils.toArray('.about-content').forEach(section => {
        gsap.fromTo(section, {
            opacity: 0,
            y: 50
        }, {
            opacity: 1,
            y: 0,
            duration: 1,
            scrollTrigger: {
                trigger: section,
                start: 'top 80%',
                toggleActions: 'play none none reverse'
            }
        });
    });
    
    // Header scroll effect
    window.addEventListener('scroll', () => {
        if (window.scrollY > 100) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });
}

function createParticles() {
    const particleCount = 30;
    
    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.classList.add('particle');
        
        // Random properties
        const size = Math.random() * 10 + 5;
        const left = Math.random() * 100;
        const animationDuration = Math.random() * 20 + 10;
        const animationDelay = Math.random() * 5;
        
        particle.style.width = `${size}px`;
        particle.style.height = `${size}px`;
        particle.style.left = `${left}%`;
        particle.style.animationDuration = `${animationDuration}s`;
        particle.style.animationDelay = `${animationDelay}s`;
        
        // Random pastel color
        const colors = [
            'rgba(255, 182, 193, 0.7)', // pastel pink
            'rgba(230, 230, 250, 0.7)', // pastel lavender
            'rgba(240, 255, 240, 0.7)', // pastel mint
            'rgba(255, 218, 185, 0.7)'  // pastel peach
        ];
        const randomColor = colors[Math.floor(Math.random() * colors.length)];
        particle.style.background = randomColor;
        
        particlesContainer.appendChild(particle);
    }
}

function renderProducts() {
    productsGrid.innerHTML = '';
    
    products.forEach(product => {
        const productCard = document.createElement('div');
        productCard.classList.add('product-card');
        
        productCard.innerHTML = `
            <div class="product-img">
                <i class="${product.image}"></i>
            </div>
            <div class="product-info">
                <h3 class="product-name">${product.name}</h3>
                <div class="product-price">$${product.price.toFixed(2)}</div>
                <p class="product-description">${product.description}</p>
                <div class="product-actions">
                    <button class="btn login-btn wishlist-btn">
                        <i class="far fa-heart"></i>
                    </button>
                    <button class="btn buy-now-btn" data-id="${product.id}">
                        Buy Now
                    </button>
                </div>
            </div>
        `;
        
        productsGrid.appendChild(productCard);
    });
}

function initEventListeners() {
    // Mobile menu toggle
    mobileMenuBtn.addEventListener('click', () => {
        mainNav.classList.toggle('active');
    });
    
    // Close mobile menu when clicking on a link
    document.querySelectorAll('nav a').forEach(link => {
        link.addEventListener('click', () => {
            mainNav.classList.remove('active');
        });
    });
    
    // User icon click - show login modal
    userIcon.addEventListener('click', () => {
        loginModal.classList.add('active');
    });
    
    // Close modals
    closeLoginModal.addEventListener('click', () => {
        loginModal.classList.remove('active');
    });
    
    closeSignupModal.addEventListener('click', () => {
        signupModal.classList.remove('active');
    });
    
    // Switch between login and signup modals
    showSignupModal.addEventListener('click', (e) => {
        e.preventDefault();
        loginModal.classList.remove('active');
        signupModal.classList.add('active');
    });
    
    showLoginModal.addEventListener('click', (e) => {
        e.preventDefault();
        signupModal.classList.remove('active');
        loginModal.classList.add('active');
    });
    
    // Login form submission
    loginForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const username = document.getElementById('loginUsername').value;
        const password = document.getElementById('loginPassword').value;
        
        // Create form data for AJAX request
        const formData = new FormData();
        formData.append('username', username);
        formData.append('password', password);
        
        // Send login request to PHP
        fetch('php/login.php', {
            method: 'POST',
            body: formData
        })
        .then(response => response.json())
        .then(data => {
            if (data.success) {
                if (data.isAdmin) {
                    isAdmin = true;
                    adminPanel.classList.add('active');
                    showNotification('Welcome, Admin!', 'success');
                } else {
                    showNotification('Login successful!', 'success');
                }
                loginModal.classList.remove('active');
                loginForm.reset();
            } else {
                showNotification('Invalid username or password!', 'error');
            }
        })
        .catch(error => {
            console.error('Error:', error);
            showNotification('Login failed. Please try again.', 'error');
        });
    });
    
    // Signup form submission
    signupForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const name = document.getElementById('signupName').value;
        const email = document.getElementById('signupEmail').value;
        const username = document.getElementById('signupUsername').value;
        const password = document.getElementById('signupPassword').value;
        
        // Create form data for AJAX request
        const formData = new FormData();
        formData.append('name', name);
        formData.append('email', email);
        formData.append('username', username);
        formData.append('password', password);
        
        // Send signup request to PHP
        fetch('php/signup.php', {
            method: 'POST',
            body: formData
        })
        .then(response => response.json())
        .then(data => {
            if (data.success) {
                showNotification('Account created successfully!', 'success');
                signupModal.classList.remove('active');
                signupForm.reset();
                
                // Switch to login modal
                loginModal.classList.add('active');
            } else {
                showNotification('Signup failed: ' + data.message, 'error');
            }
        })
        .catch(error => {
            console.error('Error:', error);
            showNotification('Signup failed. Please try again.', 'error');
        });
    });
    
    // Contact form submission
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        showNotification('Message sent successfully!', 'success');
        contactForm.reset();
    });
    
    // Buy Now buttons
    document.addEventListener('click', (e) => {
        if (e.target.classList.contains('buy-now-btn') || e.target.closest('.buy-now-btn')) {
            const button = e.target.classList.contains('buy-now-btn') ? e.target : e.target.closest('.buy-now-btn');
            const productId = button.getAttribute('data-id');
            const product = products.find(p => p.id == productId);
            
            // Add to cart animation
            cartCount++;
            cartCountElement.textContent = cartCount;
            cartIcon.classList.add('bounce');
            
            // Remove bounce class after animation completes
            setTimeout(() => {
                cartIcon.classList.remove('bounce');
            }, 600);
            
            // Create sparkle effect
            createSparkle(button);
            
            // Send to cart PHP
            const formData = new FormData();
            formData.append('product_id', productId);
            
            fetch('php/cart.php', {
                method: 'POST',
                body: formData
            })
            .then(response => response.json())
            .then(data => {
                if (data.success) {
                    showNotification(`${product.name} added to cart!`, 'success');
                } else {
                    showNotification('Failed to add item to cart.', 'error');
                }
            })
            .catch(error => {
                console.error('Error:', error);
                showNotification('Failed to add item to cart.', 'error');
            });
        }
        
        // Wishlist buttons
        if (e.target.classList.contains('wishlist-btn') || e.target.closest('.wishlist-btn')) {
            const button = e.target.classList.contains('wishlist-btn') ? e.target : e.target.closest('.wishlist-btn');
            const icon = button.querySelector('i');
            
            if (icon.classList.contains('far')) {
                icon.classList.remove('far');
                icon.classList.add('fas');
                button.style.color = 'var(--rose-gold)';
            } else {
                icon.classList.remove('fas');
                icon.classList.add('far');
                button.style.color = '';
            }
            
            // Create sparkle effect
            createSparkle(button);
        }
    });
    
    // Admin panel toggle
    adminToggle.addEventListener('click', () => {
        adminPanel.classList.toggle('active');
    });
    
    // Logout button
    logoutBtn.addEventListener('click', () => {
        isAdmin = false;
        adminPanel.classList.remove('active');
        
        // Send logout request to PHP
        fetch('php/login.php?action=logout')
        .then(response => response.json())
        .then(data => {
            if (data.success) {
                showNotification('Logged out successfully!', 'success');
            }
        })
        .catch(error => {
            console.error('Error:', error);
        });
    });
    
    // Add product button (admin)
    addProductBtn.addEventListener('click', () => {
        showProductModal();
    });
    
    // Edit product button (admin)
    editProductBtn.addEventListener('click', () => {
        showProductListModal();
    });
    
    // Close modals when clicking outside
    window.addEventListener('click', (e) => {
        if (e.target === loginModal) {
            loginModal.classList.remove('active');
        }
        if (e.target === signupModal) {
            signupModal.classList.remove('active');
        }
    });
}

function createSparkle(element) {
    const sparkle = document.createElement('div');
    sparkle.classList.add('sparkle');
    
    const rect = element.getBoundingClientRect();
    sparkle.style.left = `${rect.left + rect.width / 2}px`;
    sparkle.style.top = `${rect.top + rect.height / 2}px`;
    
    document.body.appendChild(sparkle);
    
    // Animate sparkle
    gsap.to(sparkle, {
        duration: 0.8,
        x: (Math.random() - 0.5) * 100,
        y: (Math.random() - 0.5) * 100,
        scale: 1.5,
        opacity: 0,
        ease: 'power2.out',
        onComplete: () => {
            document.body.removeChild(sparkle);
        }
    });
}

function showNotification(message, type) {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.textContent = message;
    
    // Style the notification
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        padding: 15px 20px;
        border-radius: 5px;
        color: white;
        font-weight: 500;
        z-index: 3000;
        transition: all 0.3s ease;
        transform: translateX(100%);
    `;
    
    // Set background color based on type
    if (type === 'success') {
        notification.style.background = 'var(--gold)';
    } else if (type === 'error') {
        notification.style.background = 'var(--rose-gold)';
    }
    
    document.body.appendChild(notification);
    
    // Animate in
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    // Animate out and remove after 3 seconds
    setTimeout(() => {
        notification.style.transform = 'translateX(100%)';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}

function showProductModal(product = null) {
    const isEdit = product !== null;
    
    const modal = document.createElement('div');
    modal.className = 'modal active';
    modal.innerHTML = `
        <div class="modal-content">
            <span class="close-modal">&times;</span>
            <h2>${isEdit ? 'Edit Product' : 'Add New Product'}</h2>
            <form id="productForm">
                <div class="form-group">
                    <label for="productName">Product Name</label>
                    <input type="text" id="productName" class="form-control" value="${isEdit ? product.name : ''}" required>
                </div>
                <div class="form-group">
                    <label for="productPrice">Price</label>
                    <input type="number" id="productPrice" class="form-control" step="0.01" value="${isEdit ? product.price : ''}" required>
                </div>
                <div class="form-group">
                    <label for="productCategory">Category</label>
                    <select id="productCategory" class="form-control" required>
                        <option value="Face" ${isEdit && product.category === 'Face' ? 'selected' : ''}>Face</option>
                        <option value="Lips" ${isEdit && product.category === 'Lips' ? 'selected' : ''}>Lips</option>
                        <option value="Eyes" ${isEdit && product.category === 'Eyes' ? 'selected' : ''}>Eyes</option>
                        <option value="Skincare" ${isEdit && product.category === 'Skincare' ? 'selected' : ''}>Skincare</option>
                        <option value="Sets" ${isEdit && product.category === 'Sets' ? 'selected' : ''}>Sets</option>
                    </select>
                </div>
                <div class="form-group">
                    <label for="productDescription">Description</label>
                    <textarea id="productDescription" class="form-control" rows="3" required>${isEdit ? product.description : ''}</textarea>
                </div>
                <button type="submit" class="btn btn-primary" style="width: 100%;">
                    ${isEdit ? 'Update Product' : 'Add Product'}
                </button>
            </form>
        </div>
    `;
    
    document.body.appendChild(modal);
    
    // Close modal
    modal.querySelector('.close-modal').addEventListener('click', () => {
        document.body.removeChild(modal);
    });
    
    // Form submission
    modal.querySelector('#productForm').addEventListener('submit', (e) => {
        e.preventDefault();
        
        const formData = {
            name: document.getElementById('productName').value,
            price: parseFloat(document.getElementById('productPrice').value),
            category: document.getElementById('productCategory').value,
            description: document.getElementById('productDescription').value
        };
        
        if (isEdit) {
            formData.id = product.id;
            // Send update request to PHP
            updateProduct(formData);
        } else {
            // Send create request to PHP
            createProduct(formData);
        }
        
        document.body.removeChild(modal);
    });
    
    // Close when clicking outside
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            document.body.removeChild(modal);
        }
    });
}

function showProductListModal() {
    const modal = document.createElement('div');
    modal.className = 'modal active';
    modal.innerHTML = `
        <div class="modal-content" style="max-width: 800px;">
            <span class="close-modal">&times;</span>
            <h2>Manage Products</h2>
            <div class="product-list">
                ${products.map(product => `
                    <div class="product-item" data-id="${product.id}">
                        <div class="product-info">
                            <h4>${product.name}</h4>
                            <p>$${product.price.toFixed(2)} - ${product.category}</p>
                        </div>
                        <div class="product-actions">
                            <button class="btn btn-primary edit-product">Edit</button>
                            <button class="btn btn-secondary delete-product">Delete</button>
                        </div>
                    </div>
                `).join('')}
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
    
    // Add styles for product list
    const style = document.createElement('style');
    style.textContent = `
        .product-list {
            max-height: 400px;
            overflow-y: auto;
        }
        .product-item {
            display: flex;
            justify-content: space-between;
            align-items: center;
            padding: 15px;
            border-bottom: 1px solid #eee;
        }
        .product-item:last-child {
            border-bottom: none;
        }
        .product-info h4 {
            margin: 0 0 5px 0;
        }
        .product-info p {
            margin: 0;
            color: #666;
        }
        .product-actions {
            display: flex;
            gap: 10px;
        }
    `;
    document.head.appendChild(style);
    
    // Close modal
    modal.querySelector('.close-modal').addEventListener('click', () => {
        document.body.removeChild(modal);
        document.head.removeChild(style);
    });
    
    // Edit product
    modal.querySelectorAll('.edit-product').forEach(button => {
        button.addEventListener('click', () => {
            const productId = button.closest('.product-item').getAttribute('data-id');
            const product = products.find(p => p.id == productId);
            document.body.removeChild(modal);
            document.head.removeChild(style);
            showProductModal(product);
        });
    });
    
    // Delete product
    modal.querySelectorAll('.delete-product').forEach(button => {
        button.addEventListener('click', () => {
            const productId = button.closest('.product-item').getAttribute('data-id');
            deleteProduct(productId);
            document.body.removeChild(modal);
            document.head.removeChild(style);
        });
    });
    
    // Close when clicking outside
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            document.body.removeChild(modal);
            document.head.removeChild(style);
        }
    });
}

function createProduct(productData) {
    // Send create request to PHP
    const formData = new FormData();
    formData.append('action', 'create');
    formData.append('name', productData.name);
    formData.append('price', productData.price);
    formData.append('category', productData.category);
    formData.append('description', productData.description);
    
    fetch('php/admin.php', {
        method: 'POST',
        body: formData
    })
    .then(response => response.json())
    .then(data => {
        if (data.success) {
            showNotification('Product created successfully!', 'success');
            // Refresh products
            loadProducts();
        } else {
            showNotification('Failed to create product.', 'error');
        }
    })
    .catch(error => {
        console.error('Error:', error);
        showNotification('Failed to create product.', 'error');
    });
}

function updateProduct(productData) {
    // Send update request to PHP
    const formData = new FormData();
    formData.append('action', 'update');
    formData.append('id', productData.id);
    formData.append('name', productData.name);
    formData.append('price', productData.price);
    formData.append('category', productData.category);
    formData.append('description', productData.description);
    
    fetch('php/admin.php', {
        method: 'POST',
        body: formData
    })
    .then(response => response.json())
    .then(data => {
        if (data.success) {
            showNotification('Product updated successfully!', 'success');
            // Refresh products
            loadProducts();
        } else {
            showNotification('Failed to update product.', 'error');
        }
    })
    .catch(error => {
        console.error('Error:', error);
        showNotification('Failed to update product.', 'error');
    });
}

function deleteProduct(productId) {
    // Send delete request to PHP
    const formData = new FormData();
    formData.append('action', 'delete');
    formData.append('id', productId);
    
    fetch('php/admin.php', {
        method: 'POST',
        body: formData
    })
    .then(response => response.json())
    .then(data => {
        if (data.success) {
            showNotification('Product deleted successfully!', 'success');
            // Refresh products
            loadProducts();
        } else {
            showNotification('Failed to delete product.', 'error');
        }
    })
    .catch(error => {
        console.error('Error:', error);
        showNotification('Failed to delete product.', 'error');
    });
}

function loadProducts() {
    // Load products from PHP
    fetch('php/products.php')
    .then(response => response.json())
    .then(data => {
        if (data.success) {
            products = data.products;
            renderProducts();
            initAnimations(); // Re-initialize animations for new products
        }
    })
    .catch(error => {
        console.error('Error loading products:', error);
    });
}