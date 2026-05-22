// Default menu data if no saved data exists
const defaultMenu = [
    { name: "Margherita Pizza", price: 12.99, desc: "Fresh tomatoes, mozzarella, and basil." },
    { name: "Caesar Salad", price: 8.50, desc: "Crisp romaine, parmesan, and croutons." },
    { name: "Chocolate Lava Cake", price: 6.00, desc: "Warm cake with a molten chocolate center." }
];

// Load menu from browser storage, or use defaults
let menu = JSON.parse(localStorage.getItem('digitalMenu')) || defaultMenu;
let isManager = false;
const MANAGER_PASSWORD = "0000"; // Change your password here

// Initial render
window.onload = function() {
    renderMenu();
};

// Render menu cards to the HTML page
function renderMenu() {
    const container = document.getElementById('menu-container');
    container.innerHTML = '';

    menu.forEach((item, index) => {
        const card = document.createElement('div');
        card.className = 'menu-card';
        card.innerHTML = `
            <h3>${item.name}</h3>
            <p class="price">${item.price.toFixed(0)}</p>
            <p>${item.desc}</p>
            ${isManager ? `
                <div class="admin-actions">
                    <button onclick="showEditModal(${index})">📝 Edit</button>
                    <button class="danger" onclick="deleteItem(${index})">🗑️ Delete</button>
                </div>
            ` : ''}
        `;
        container.appendChild(card);
    });
}



// Feature 2: Manager Password Login
// Feature 2: Manager Panel Control
function toggleManagerMode() {
    const managerSection = document.getElementById('manager-section');
    
    if (managerSection.classList.contains('hidden')) {
        // Show the manager section area
        managerSection.classList.remove('hidden');
        if (!isManager) {
            // Show login panel if not authenticated yet
            document.getElementById('login-panel').classList.remove('hidden');
            document.getElementById('admin-panel').classList.add('hidden');
            document.getElementById('password-input').focus();
        }
    } else {
        // Hide it if they click the gear button again
        managerSection.classList.add('hidden');
    }
}

function submitPassword() {
    const enteredPassword = document.getElementById('password-input').value;
    
    if (enteredPassword === MANAGER_PASSWORD) {
        isManager = true;
        document.getElementById('login-panel').classList.add('hidden');
        document.getElementById('admin-panel').classList.remove('hidden');
        document.getElementById('password-input').value = ""; // Clear input
        renderMenu(); // Refresh menu to show edit/delete buttons
    } else {
        alert("Incorrect password!");
    }
}

function exitManagerMode() {
    isManager = false;
    document.getElementById('manager-section').classList.add('hidden');
    document.getElementById('admin-panel').classList.add('hidden');
    document.getElementById('login-panel').classList.add('hidden');
    document.getElementById('password-input').value = ""; // Clear input
    renderMenu(); // Refresh menu to hide edit/delete buttons
}


// Feature 3: Add, Edit, Delete Functions
function showAddItemModal() {
    document.getElementById('modal-title').innerText = "Add Dish";
    document.getElementById('edit-index').value = "-1";
    document.getElementById('dish-name').value = "";
    document.getElementById('dish-price').value = "";
    document.getElementById('dish-desc').value = "";
    document.getElementById('item-modal').classList.remove('hidden');
}

function showEditModal(index) {
    document.getElementById('modal-title').innerText = "Edit Dish";
    document.getElementById('edit-index').value = index;
    document.getElementById('dish-name').value = menu[index].name;
    document.getElementById('dish-price').value = menu[index].price;
    document.getElementById('dish-desc').value = menu[index].desc;
    document.getElementById('item-modal').classList.remove('hidden');
}

function closeModal() {
    document.getElementById('item-modal').classList.add('hidden');
}

function saveItem() {
    const index = parseInt(document.getElementById('edit-index').value);
    const newItem = {
        name: document.getElementById('dish-name').value,
        price: parseFloat(document.getElementById('dish-price').value),
        desc: document.getElementById('dish-desc').value
    };

    if (!newItem.name || isNaN(newItem.price)) {
        alert("Please enter a valid name and price.");
        return;
    }

    if (index === -1) {
        menu.push(newItem); // Add new
    } else {
        menu[index] = newItem; // Edit existing
    }

    saveAndRefresh();
    closeModal();
}

function deleteItem(index) {
    if (confirm("Are you sure you want to delete this dish?")) {
        menu.splice(index, 1);
        saveAndRefresh();
    }
}

function saveAndRefresh() {
    localStorage.setItem('digitalMenu', JSON.stringify(menu));
    renderMenu();
}
