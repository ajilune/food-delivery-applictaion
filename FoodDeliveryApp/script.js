
// ====================================
// FOOD DELIVERY APPLICATION
// ====================================

// Food menu
const foods = [
    {
        id: 1,
        name: "Margherita Pizza",
        category: "Pizza",
        price: 249,
        image: "https://images.unsplash.com/photo-1579751626657-72bc17010498?w=600",
        description: "Fresh cheese and tomato pizza"
    },
    {
        id: 2,
        name: "Chicken Burger",
        category: "Burger",
        price: 149,
        image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600",
        description: "Juicy chicken burger"
    },
    {
        id: 3,
        name: "Chicken Biryani",
        category: "Biryani",
        price: 199,
        image: "https://images.unsplash.com/photo-1563379091339-03246963d96c?w=600",
        description: "Traditional spicy chicken biryani"
    },
    {
        id: 4,
        name: "Cheese Pizza",
        category: "Pizza",
        price: 299,
        image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=600",
        description: "Delicious cheese loaded pizza"
    },
    {
        id: 5,
        name: "Veg Burger",
        category: "Burger",
        price: 99,
        image: "https://images.unsplash.com/photo-1520072959219-c595dc870360?w=600",
        description: "Fresh vegetable burger"
    },
    {
        id: 6,
        name: "Chocolate Cake",
        category: "Dessert",
        price: 129,
        image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=600",
        description: "Rich chocolate cake"
    },
    {
        id: 7,
        name: "Ice Cream",
        category: "Dessert",
        price: 89,
        image: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=600",
        description: "Creamy vanilla ice cream"
    },
    {
        id: 8,
        name: "Fresh Juice",
        category: "Drinks",
        price: 79,
        image: "https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=600",
        description: "Fresh fruit juice"
    },
    {
        id: 9,
        name: "Veg Biryani",
        category: "Biryani",
        price: 159,
        image: "https://images.unsplash.com/photo-1589302168068-964664d93dc0?w=600",
        description: "Aromatic vegetable biryani"
    }
];

// Shopping cart
let cart = [];

// Current filter
let selectedCategory = "All";

// ====================================
// DISPLAY FOOD ITEMS
// ====================================

function displayFoods(items) {
    const foodList = document.getElementById("food-list");

    if (items.length === 0) {
        foodList.innerHTML = "<p>No food items found.</p>";
        return;
    }

    foodList.innerHTML = items.map(food => `
        <div class="food-card">

            <img
                src="${food.image}"
                alt="${food.name}"
                loading="lazy"
            >

            <div class="food-info">

                <h3>${food.name}</h3>

                <p>${food.description}</p>

                <div class="food-bottom">

                    <span class="price">
                        ₹${food.price}
                    </span>

                    <button
                        class="add-btn"
                        onclick="addToCart(${food.id})">
                        Add +
                    </button>

                </div>

            </div>
        </div>
    `).join("");
}

// ====================================
// FILTER FOOD CATEGORY
// ====================================

function filterCategory(category) {
    selectedCategory = category;

    document.querySelectorAll(".category-list button")
        .forEach(button => {
            button.classList.toggle(
                "selected",
                button.textContent.includes(category) ||
                (category === "All" && button.textContent === "All")
            );
        });

    applyFilters();
}

// ====================================
// SEARCH FOOD ITEMS
// ====================================

document.getElementById("search-input")
    .addEventListener("input", applyFilters);

function applyFilters() {
    const searchValue = document.getElementById("search-input")
        .value.toLowerCase();

    const filteredFoods = foods.filter(food => {

        const matchesCategory =
            selectedCategory === "All" ||
            food.category === selectedCategory;

        const matchesSearch =
            food.name.toLowerCase().includes(searchValue) ||
            food.description.toLowerCase().includes(searchValue);

        return matchesCategory && matchesSearch;
    });

    displayFoods(filteredFoods);
}

// ====================================
// ADD FOOD TO CART
// ====================================

function addToCart(foodId) {

    const food = foods.find(item => item.id === foodId);

    if (!food) return;

    const existingItem = cart.find(item => item.id === foodId);

    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({
            ...food,
            quantity: 1
        });
    }

    updateCart();

    alert(food.name + " added to cart!");
}

// ====================================
// UPDATE CART
// ====================================

function updateCart() {

    const cartItems = document.getElementById("cart-items");

    const cartCount = document.getElementById("cart-count");

    const cartTotal = document.getElementById("cart-total");

    const totalQuantity = cart.reduce(
        (total, item) => total + item.quantity,
        0
    );

    const totalPrice = cart.reduce(
        (total, item) => total + item.price * item.quantity,
        0
    );

    cartCount.textContent = totalQuantity;

    cartTotal.textContent = totalPrice;

    if (cart.length === 0) {
        cartItems.innerHTML =
            "<p>Your shopping cart is empty.</p>";
        return;
    }

    cartItems.innerHTML = cart.map(item => `
        <div class="cart-item">

            <div>
                <h4>${item.name}</h4>
                <p>₹${item.price} × ${item.quantity}</p>
            </div>

            <div class="quantity">

                <button onclick="changeQuantity(${item.id}, -1)">
                    -
                </button>

                <span>${item.quantity}</span>

                <button onclick="changeQuantity(${item.id}, 1)">
                    +
                </button>

            </div>

        </div>
    `).join("");
}

// ====================================
// CHANGE FOOD QUANTITY
// ====================================

function changeQuantity(foodId, amount) {

    const item = cart.find(item => item.id === foodId);

    if (!item) return;

    item.quantity += amount;

    if (item.quantity <= 0) {
        cart = cart.filter(item => item.id !== foodId);
    }

    updateCart();
}

// ====================================
// OPEN AND CLOSE CART
// ====================================

function toggleCart() {
    document.getElementById("cart-overlay")
        .classList.toggle("open");
}

function closeCartFromOverlay(event) {
    if (event.target.id === "cart-overlay") {
        toggleCart();
    }
}

// ====================================
// CHECKOUT
// ====================================

function checkout() {

    if (cart.length === 0) {
        alert("Please add food items to your cart!");
        return;
    }

    document.getElementById("cart-overlay")
        .classList.remove("open");

    document.getElementById("checkout-section")
        .classList.add("visible");

    document.getElementById("checkout-section")
        .scrollIntoView({ behavior: "smooth" });
}

// ====================================
// CLOSE CHECKOUT
// ====================================

function closeCheckout() {
    document.getElementById("checkout-section")
        .classList.remove("visible");
}

// ====================================
// PLACE ORDER
// ====================================

document.getElementById("checkout-form")
    .addEventListener("submit", function(event) {

        event.preventDefault();

        if (cart.length === 0) {
            alert("Your cart is empty!");
            closeCheckout();
            return;
        }

        const name = document.getElementById("customer-name").value;

        const phone = document.getElementById("customer-phone").value;

        const address = document.getElementById("customer-address").value;

        const payment = document.getElementById("payment-method").value;

        const total = cart.reduce(
            (sum, item) => sum + item.price * item.quantity,
            0
        );

        const orderId = "FD" + Date.now().toString().slice(-8);

        const order = {
            orderId: orderId,
            customer: name,
            phone: phone,
            address: address,
            payment: payment,
            items: cart.map(item => ({
                name: item.name,
                price: item.price,
                quantity: item.quantity
            })),
            total: total,
            date: new Date().toLocaleString()
        };

        // Save demo order in browser
        const orders = JSON.parse(
            localStorage.getItem("foodOrders") || "[]"
        );

        orders.push(order);

        localStorage.setItem("foodOrders", JSON.stringify(orders));

        alert(
            "Order placed successfully!\n" +
            "Order ID: " + orderId +
            "\nCustomer: " + name +
            "\nTotal: ₹" + total +
            "\nPayment: " + payment
        );

        cart = [];

        updateCart();

        this.reset();

        closeCheckout();

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    });

// ====================================
// START APPLICATION
// ====================================

displayFoods(foods);

updateCart();

filterCategory("All");
