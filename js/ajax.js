/**
 * Vesta Bella Restaurant - Dynamic Menu Loading (AJAX / Fetch)
 * Fetches menu data from data/menu.json and renders card components in the DOM.
 * Supports interactive filtering by category.
 */

document.addEventListener("DOMContentLoaded", () => {
    initDynamicMenu();
});

function initDynamicMenu() {
    const menuGrid = document.getElementById("menuGrid");
    const filterButtons = document.querySelectorAll(".menu-filter-btn");

    if (!menuGrid) return; // Exit if not on menu page

    // Fetch JSON data dynamically
    fetch("data/menu.json")
        .then(response => {
            if (!response.ok) {
                throw new Error("Network response was not ok: " + response.statusText);
            }
            return response.json();
        })
        .then(data => {
            const menuItems = data.menu;
            
            // Initial render (all items)
            renderMenuItems(menuItems, menuGrid);

            // Add filter listener
            filterButtons.forEach(btn => {
                btn.addEventListener("click", () => {
                    // Update active button styling
                    filterButtons.forEach(b => b.classList.remove("active"));
                    btn.classList.add("active");

                    const category = btn.getAttribute("data-category");
                    
                    if (category === "all") {
                        renderMenuItems(menuItems, menuGrid);
                    } else {
                        const filtered = menuItems.filter(item => item.category.toLowerCase() === category.toLowerCase());
                        renderMenuItems(filtered, menuGrid);
                    }
                });
            });
        })
        .catch(error => {
            console.error("Error loading menu JSON data:", error);
            menuGrid.innerHTML = `
                <div class="form-full" style="text-align: center; padding: 40px; color: var(--error-color);">
                    <h3>Unable to load menu.</h3>
                    <p>Please try again later. Error detail: ${error.message}</p>
                </div>
            `;
        });
}

/**
 * Helper to render menu item markup into the target grid
 */
function renderMenuItems(items, container) {
    container.innerHTML = ""; // Clear existing grid items

    if (items.length === 0) {
        container.innerHTML = `
            <div class="form-full" style="text-align: center; padding: 40px; color: var(--text-muted);">
                <p>No dishes found in this category.</p>
            </div>
        `;
        return;
    }

    items.forEach(item => {
        const cardMarkup = `
            <article class="restaurant-card">
                <div class="card-img-wrapper">
                    <img src="${item.image}" alt="${item.name}">
                    <span class="card-badge">${item.category}</span>
                </div>
                <div class="card-body">
                    <h3>${item.name}</h3>
                    <p>${item.description}</p>
                    <div class="card-footer">
                        <span class="card-price">${item.price}</span>
                        <button class="btn btn-order" data-name="${item.name}" data-price="${item.price}">Order Now</button>
                    </div>
                </div>
            </article>
        `;
        container.insertAdjacentHTML("beforeend", cardMarkup);
    });

    // Add click listeners to "Order Now" buttons to create micro-interaction
    const orderBtns = container.querySelectorAll(".btn-order");
    orderBtns.forEach(btn => {
        btn.addEventListener("click", () => {
            const name = btn.getAttribute("data-name");
            const price = btn.getAttribute("data-price");
            alert(`Added to Cart: ${name} (${price}). Thank you!`);
        });
    });
}
