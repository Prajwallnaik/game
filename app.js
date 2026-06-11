// Game Database
const games = [
    {
        id: 1,
        title: "Neon City 2099",
        genre: "action",
        price: 59.99,
        rating: 4.8,
        image: "assets/images/cyberpunk.png",
        developer: "Neon Dynamic Studios",
        releaseDate: "November 12, 2025",
        platforms: ["windows", "playstation", "xbox"],
        description: "Step into the cyber-enhanced shoes of a rogue merc in the glowing streets of Neon City. Rewrite your future in a world ruled by corporate tech giants. Experience fluid movement, deep cybernetic specialization trees, and a choice-driven story in a gorgeous open world.",
        requirements: {
            os: "Windows 10/11 (64-bit)",
            cpu: "Intel Core i7-10700K / AMD Ryzen 7 3700X",
            ram: "16 GB RAM",
            gpu: "NVIDIA RTX 3070 / AMD RX 6800 XT"
        }
    },
    {
        id: 2,
        title: "Eldoria: The Lost Realm",
        genre: "rpg",
        price: 49.99,
        rating: 4.7,
        image: "assets/images/fantasy_rpg.png",
        developer: "Mythic Forge Studios",
        releaseDate: "February 28, 2026",
        platforms: ["windows", "playstation"],
        description: "Unravel ancient mysteries on a majestic floating continent. Eldoria is an immersive open-world action RPG featuring real-time elemental combat, companion mechanics, and a rich, cinematic story spanning centuries of mythical lore.",
        requirements: {
            os: "Windows 10 (64-bit)",
            cpu: "Intel Core i5-9600K / AMD Ryzen 5 3600",
            ram: "12 GB RAM",
            gpu: "NVIDIA GTX 1660 Ti / AMD RX 5600 XT"
        }
    },
    {
        id: 3,
        title: "Pixel Quest",
        genre: "indie",
        price: 14.99,
        rating: 4.9,
        image: "assets/images/retro_platformer.png",
        developer: "Pixelated Pixels",
        releaseDate: "June 20, 2025",
        platforms: ["windows", "xbox", "switch"],
        description: "A gorgeous, nostalgic 16-bit puzzle platformer in a vibrant, mystery-filled forest. Guide a young cartographer through tricky levels, collect ancient scrolls, and assist magical woodland inhabitants. Easy to pick up, challenging to master!",
        requirements: {
            os: "Windows 7/10/11",
            cpu: "Intel Core i3 2.0 GHz / AMD equivalent",
            ram: "4 GB RAM",
            gpu: "Integrated Graphics / Intel HD 4000"
        }
    },
    {
        id: 4,
        title: "Velocity X: Neon Drift",
        genre: "racing",
        price: 39.99,
        rating: 4.5,
        image: "assets/images/neon_racer.png",
        developer: "AeroDrive Labs",
        releaseDate: "September 05, 2025",
        platforms: ["windows", "playstation", "xbox"],
        description: "A fast-paced arcade racing game in gorgeous neon-lit night cities. Drift past opponents, customize custom supercars with high-end neon decals, and tune engine performance. Experience dynamic weather physics and a heavy synthwave soundtrack.",
        requirements: {
            os: "Windows 10/11 (64-bit)",
            cpu: "Intel Core i5-10400F / AMD Ryzen 5 5500",
            ram: "16 GB RAM",
            gpu: "NVIDIA RTX 2060 / AMD RX 5700"
        }
    },
    {
        id: 5,
        title: "Cyber Strike: Arena",
        genre: "action",
        price: 29.99,
        rating: 4.2,
        image: "assets/images/cyber_strike.png",
        developer: "Neon Dynamic Studios",
        releaseDate: "January 14, 2026",
        platforms: ["windows", "playstation"],
        description: "A high-octane 5v5 hero shooter featuring wall-running, hacking, and cybernetic abilities. Coordinate with your team in vertical maps designed for fast matches and spectacular tactical highlights.",
        requirements: {
            os: "Windows 10 (64-bit)",
            cpu: "Intel Core i5-8400 / AMD Ryzen 5 2600",
            ram: "8 GB RAM",
            gpu: "NVIDIA GTX 1060 / AMD RX 580"
        }
    },
    {
        id: 6,
        title: "Shadows of Eldoria",
        genre: "rpg",
        price: 54.99,
        rating: 4.6,
        image: "assets/images/shadows_eldoria.png",
        developer: "Mythic Forge Studios",
        releaseDate: "August 10, 2026",
        platforms: ["windows", "xbox"],
        description: "The dark fantasy sequel to Eldoria. Take control of a fallen hero seeking redemption in the underworld. Engage in deep tactical combat, manage party alignments, and shape a multi-ending narrative.",
        requirements: {
            os: "Windows 10/11 (64-bit)",
            cpu: "Intel Core i7-8700K / AMD Ryzen 7 2700X",
            ram: "16 GB RAM",
            gpu: "NVIDIA RTX 3060 Ti / AMD RX 6700 XT"
        }
    },
    {
        id: 7,
        title: "Retro Arcade Dash",
        genre: "indie",
        price: 9.99,
        rating: 4.4,
        image: "assets/images/arcade_dash.png",
        developer: "Pixelated Pixels",
        releaseDate: "December 01, 2024",
        platforms: ["windows"],
        description: "Relive the golden age of retro arcade games. Bounce off walls, dodge space hazards, and score high multipliers in a sequence of increasingly fast, minimalist pixel levels.",
        requirements: {
            os: "Windows 7/10/11",
            cpu: "Intel Dual Core 1.8 GHz",
            ram: "2 GB RAM",
            gpu: "DirectX 9 Compatible graphics card"
        }
    },
    {
        id: 8,
        title: "Apex Overdrive",
        genre: "racing",
        price: 44.99,
        rating: 4.3,
        image: "assets/images/apex_overdrive.png",
        developer: "AeroDrive Labs",
        releaseDate: "December 18, 2025",
        platforms: ["windows", "playstation", "xbox"],
        description: "Engage in off-road and street racing spanning hyper-realistic tracks. Experience advanced vehicle damage simulations, customizable paint jobs, and massive 32-player online multiplayer lobby support.",
        requirements: {
            os: "Windows 10 (64-bit)",
            cpu: "Intel Core i5-9400 / AMD Ryzen 5 3500X",
            ram: "12 GB RAM",
            gpu: "NVIDIA GTX 1660 / AMD RX 590"
        }
    },
    {
        id: 9,
        title: "Vanguard Protocol",
        genre: "action",
        price: 49.99,
        rating: 4.7,
        image: "assets/images/vanguard_protocol.png",
        developer: "FutureFront Industries",
        releaseDate: "March 15, 2026",
        platforms: ["windows", "playstation", "xbox"],
        description: "Equip your exo-suit and defend humanity's last colonies from massive insectoid invasions. Features high-intensity co-op action, procedural mission design, and modular weapon customization.",
        requirements: {
            os: "Windows 10/11 (64-bit)",
            cpu: "Intel Core i7-9700 / AMD Ryzen 7 3700X",
            ram: "16 GB RAM",
            gpu: "NVIDIA RTX 2070 / AMD RX 5700 XT"
        }
    },
    {
        id: 10,
        title: "Chronicles of Aethelgard",
        genre: "rpg",
        price: 34.99,
        rating: 4.6,
        image: "assets/images/chronicles_aethelgard.png",
        developer: "Steampunk Legends",
        releaseDate: "May 22, 2026",
        platforms: ["windows", "xbox"],
        description: "Explore a vast steampunk empire on your custom-built airship. Meet intriguing characters, construct clocks and gadget gear, and battle mechanical beasts in a gorgeous tactical turn-based RPG.",
        requirements: {
            os: "Windows 10 (64-bit)",
            cpu: "Intel Core i5-8600 / AMD Ryzen 5 2600",
            ram: "8 GB RAM",
            gpu: "NVIDIA GTX 1060 / AMD RX 580"
        }
    },
    {
        id: 11,
        title: "Stardrop Valley",
        genre: "indie",
        price: 19.99,
        rating: 4.8,
        image: "assets/images/stardrop_valley.png",
        developer: "CozyTree Games",
        releaseDate: "April 02, 2025",
        platforms: ["windows", "switch"],
        description: "Create your dream farm in a peaceful pixel-art valley. Grow crops, raise livestock, fish, socialize with local townspeople, and rebuild the run-down community center in this heartwarming life simulator.",
        requirements: {
            os: "Windows 7/10/11",
            cpu: "Intel Core 2 Duo / AMD equivalent",
            ram: "4 GB RAM",
            gpu: "DirectX 10 compatible card with 256MB VRAM"
        }
    },
    {
        id: 12,
        title: "Hyper Horizon",
        genre: "racing",
        price: 24.99,
        rating: 4.4,
        image: "assets/images/hyper_horizon.png",
        developer: "VelocityX Studios",
        releaseDate: "July 30, 2026",
        platforms: ["windows", "playstation", "xbox"],
        description: "Pilot lightning-fast anti-gravity vehicles on elevated glass tracks looping around massive sky towers. Master drift mechanics, use hyper-boost pads, and claim the ultimate championship cup.",
        requirements: {
            os: "Windows 10/11 (64-bit)",
            cpu: "Intel Core i5-11400 / AMD Ryzen 5 5600",
            ram: "16 GB RAM",
            gpu: "NVIDIA RTX 3050 / AMD RX 6500 XT"
        }
    },
    {
        id: 13,
        title: "God of War",
        genre: "action",
        price: 49.99,
        rating: 4.9,
        image: "assets/images/god_of_war.png",
        developer: "Santa Monica Studio",
        releaseDate: "January 14, 2022",
        platforms: ["windows", "playstation"],
        description: "Enter the Norse realm. Kratos, having left his vengeance against the Gods of Olympus behind him, now lives as a man in the realm of Norse Gods and monsters. It is in this harsh, unforgiving world that he must fight to survive... and teach his son to do the same.",
        requirements: {
            os: "Windows 10 (64-bit)",
            cpu: "Intel Core i5-2500k / AMD Ryzen 3 1200",
            ram: "8 GB RAM",
            gpu: "NVIDIA GTX 960 / AMD R9 290X"
        }
    },
    {
        id: 14,
        title: "Grand Theft Auto VI",
        genre: "action",
        price: 69.99,
        rating: 5.0,
        image: "assets/images/gta_vi.png",
        developer: "Rockstar Games",
        releaseDate: "Fall 2025",
        platforms: ["windows", "playstation", "xbox"],
        description: "Grand Theft Auto VI heads to the state of Leonida, home to the neon-soaked streets of Vice City and beyond in the biggest, most immersive evolution of the Grand Theft Auto series yet. Experience the story of Lucia and Jason in a breathtakingly detailed open world.",
        requirements: {
            os: "Windows 10/11 (64-bit)",
            cpu: "Intel Core i7-12700K / AMD Ryzen 7 5800X",
            ram: "16 GB RAM",
            gpu: "NVIDIA RTX 3080 / AMD RX 6800 XT"
        }
    }
];

// SVGs for Platforms
const platformSVGs = {
    windows: `<svg viewBox="0 0 24 24" title="Windows"><path d="M0 3.449L9.75 2.1v9.45H0V3.449zM0 12.45h9.75v9.45L0 20.551v-8.102zM10.95 1.95L24 0v11.55H10.95V1.95zM10.95 12.45H24v11.55l-13.05-1.95v-9.6z"/></svg>`,
    playstation: `<svg viewBox="0 0 24 24" title="PlayStation"><path d="M11.96 0c-4.48 0-8.52 1.48-11.23 3.84v.05c-.06.05-.09.11-.09.18 0 .09.05.17.15.22.42.23 1.13.43 2.08.57 3.3.49 7.02.66 10.9.52v-2.02c-1.89.04-3.69-.03-5.2-.21h.02c-1.18-.15-2.05-.38-2.61-.64 2-.96 4.9-1.51 8.2-1.51 3.44 0 6.44.59 8.44 1.6-1-.53-2.79-.89-5.18-1.03v2.02c4.13.25 8.16.22 11.4-.41.1-.02.16-.09.16-.17 0-.07-.03-.13-.08-.17C21.4 1.83 16.92 0 11.96 0zm-5.32 7.74c-.09 0-.17.03-.23.1-.06.06-.09.15-.09.24v10.4c0 .35-.02.7-.06 1.05-.03.26-.06.52-.1.78l1.45.6c.09-1 .13-2 .14-3h4.48c.09 1 .13 2 .14 3l1.45-.6c-.04-.26-.07-.52-.1-.78-.04-.35-.06-.7-.06-1.05V8.08c0-.09-.03-.18-.09-.24-.06-.07-.14-.1-.23-.1H6.64zm1.54 1.54h3.4v6.8h-3.4v-6.8z"/></svg>`,
    xbox: `<svg viewBox="0 0 24 24" title="Xbox"><path d="M12 0C5.37 0 0 5.37 0 12s5.37 12 12 12 12-5.37 12-12S18.63 0 12 0zm0 1.62c2.05 1.59 3.99 4.3 5.03 7.37-3.21-1.39-6.85-1.39-10.06 0 1.04-3.07 2.98-5.78 5.03-7.37zM4.32 4.67c-.82 1-.15 2.5 1.52 4.47.45.54.96 1.09 1.51 1.65-2.28-.69-4.32-2.12-5.36-4.04.77-.96 1.52-1.53 2.33-2.08zm15.36 0c.81.55 1.56 1.12 2.33 2.08-1.04 1.92-3.08 3.35-5.36 4.04.55-.56 1.06-1.11 1.51-1.65 1.67-1.97 2.34-3.47 1.52-4.47zm-14.7 6.44c1.68 1.68 3.65 3.03 5.75 3.69-2.26 1.14-4.83.69-6.73-.77.16-1.01.5-2 .98-2.92zm14.04 0c.48.92.82 1.91.98 2.92-1.9 1.46-4.47 1.91-6.73.77 2.1-.66 4.07-2.01 5.75-3.69zm-7.02 5.01c1.23.47 2.54.67 3.82.6.48-.03.95-.1 1.4-.2-1.12.98-2.58 1.57-4.18 1.62-.36.01-.72-.01-1.07-.06.87-.25 1.72-.57 2.53-.96-.83-.34-1.67-.67-2.5-.99zm-4.12.4c1.28.07 2.59-.13 3.82-.6-.83.32-1.67.65-2.5.99.81.39 1.66.71 2.53.96-.35.05-.71.07-1.07.06-1.6-.05-3.06-.64-4.18-1.62.45.1.92.17 1.4.2z"/></svg>`,
    switch: `<svg viewBox="0 0 24 24" title="Nintendo Switch"><path d="M5.4 0h3.6v24H5.4c-3 0-5.4-2.4-5.4-5.4V5.4C0 2.4 2.4 0 5.4 0zm0 18.6c1 0 1.8-.8 1.8-1.8s-.8-1.8-1.8-1.8-1.8.8-1.8 1.8.8 1.8 1.8 1.8zM18.6 0c3 0 5.4 2.4 5.4 5.4v13.2c0 3-2.4 5.4-5.4 5.4h-3.6V0h3.6zm0 9c1 0 1.8-.8 1.8-1.8S19.6 5.4 18.6 5.4 16.8 6.2 16.8 7.2s.8 1.8 1.8 1.8z"/></svg>`
};

const ratingStarSVG = `<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/></svg>`;

// App State
let cart = [];
let genreFilter = "all";
let searchQuery = "";
let selectedGameId = null;

// DOM Selectors
const gamesGrid = document.getElementById("games-grid");
const searchInput = document.getElementById("search-input");
const cartBtn = document.getElementById("cart-btn");
const cartCount = document.getElementById("cart-count");
const cartDrawer = document.getElementById("cart-drawer");
const cartOverlay = document.getElementById("cart-overlay");
const cartItemsList = document.getElementById("cart-items-list");
const cartSubtotal = document.getElementById("cart-subtotal");
const cartTax = document.getElementById("cart-tax");
const cartTotal = document.getElementById("cart-total");

// Modal DOM Selectors
const detailsModalOverlay = document.getElementById("details-modal-overlay");
const modalBannerImg = document.getElementById("modal-banner-img");
const modalGenre = document.getElementById("modal-genre");
const modalTitle = document.getElementById("modal-title");
const modalDescription = document.getElementById("modal-description");
const modalPrice = document.getElementById("modal-price");
const modalDev = document.getElementById("modal-dev");
const modalRelease = document.getElementById("modal-release");
const modalPlatforms = document.getElementById("modal-platforms");
const reqOs = document.getElementById("req-os");
const reqCpu = document.getElementById("req-cpu");
const reqRam = document.getElementById("req-ram");
const reqGpu = document.getElementById("req-gpu");

// Toast Selector
const toast = document.getElementById("toast");
const toastMessage = document.getElementById("toast-message");

// Initialize Store
window.addEventListener("DOMContentLoaded", () => {
    renderCatalog();
    renderCart();

    // Hook up search listener
    searchInput.addEventListener("input", (e) => {
        searchQuery = e.target.value.trim().toLowerCase();
        renderCatalog();
    });

    // Hook up featured card Info button
    const featuredMoreInfoBtn = document.getElementById("btn-more-info");
    if (featuredMoreInfoBtn) {
        featuredMoreInfoBtn.addEventListener("click", (e) => {
            e.stopPropagation();
            openGameDetails(14);
        });
    }
});

// Render Catalog Cards
function renderCatalog() {
    gamesGrid.innerHTML = "";

    // Filter games
    const filteredGames = games.filter(game => {
        const matchesGenre = genreFilter === "all" || game.genre === genreFilter;
        const matchesSearch = game.title.toLowerCase().includes(searchQuery) ||
                             game.genre.toLowerCase().includes(searchQuery) ||
                             game.developer.toLowerCase().includes(searchQuery);
        return matchesGenre && matchesSearch;
    });

    if (filteredGames.length === 0) {
        gamesGrid.innerHTML = `
            <div style="grid-column: 1/-1; text-align: center; padding: 60px 20px; color: var(--text-muted);">
                <svg viewBox="0 0 24 24" style="width: 48px; height: 48px; fill: currentColor; margin-bottom: 15px;">
                    <path d="M15.5 14h-.79l-.28-.27C15.41 12.59 16 11.11 16 9.5 16 5.91 13.09 3 9.5 3S3 5.91 3 9.5 5.91 16 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z"/>
                </svg>
                <p style="font-size: 16px; font-weight: 500;">No games match your search filters.</p>
            </div>
        `;
        return;
    }

    filteredGames.forEach((game, index) => {
        const card = document.createElement("article");
        card.className = "game-card";
        card.style.animationDelay = `${index * 0.05}s`;
        card.setAttribute("onclick", `openGameDetails(${game.id})`);

        // Platform SVG build
        const platHTML = game.platforms.map(p => platformSVGs[p] || "").join("");

        card.innerHTML = `
            <div class="card-img-wrapper">
                <img src="${game.image}" alt="${game.title} poster art" class="card-img" loading="lazy">
                <div class="card-overlay">
                    <button class="quick-view-btn" onclick="event.stopPropagation(); openGameDetails(${game.id})">Quick View</button>
                </div>
            </div>
            <div class="card-info">
                <div class="card-meta">
                    <span class="card-genre">${game.genre}</span>
                    <span class="card-rating">
                        ${ratingStarSVG}
                        ${game.rating}
                    </span>
                </div>
                <h3 class="card-title">${game.title}</h3>
                <div class="card-bottom">
                    <span class="card-price">$${game.price.toFixed(2)}</span>
                    <button class="btn-add-cart-icon" title="Add to Cart" onclick="event.stopPropagation(); addToCart(${game.id})" aria-label="Add ${game.title} to cart">
                        <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                            <path d="M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z"/>
                        </svg>
                    </button>
                </div>
            </div>
        `;

        gamesGrid.appendChild(card);
    });
}

// Genre Filtering
function setGenreFilter(genre, element) {
    genreFilter = genre;

    // Manage Active UI styles
    const menuItems = document.querySelectorAll(".sidebar-item");
    menuItems.forEach(item => item.classList.remove("active"));

    // Find closest parent <li> of the button clicked and add class active
    if (element) {
        element.parentElement.classList.add("active");
    }

    // Dynamic Title update
    const catalogTitle = document.getElementById("catalog-title");
    if (catalogTitle) {
        catalogTitle.innerText = genre === "all" ? "Explore Games" : `${genre.toUpperCase()} Games`;
    }

    renderCatalog();
}

// Reset store filters (when clicking logo)
function resetFilters() {
    searchQuery = "";
    searchInput.value = "";
    genreFilter = "all";

    const allBtn = document.getElementById("btn-filter-all");
    setGenreFilter("all", allBtn);
}

// Cart Drawer management
function toggleCart(isOpen) {
    if (isOpen) {
        cartDrawer.classList.add("active");
        cartOverlay.classList.add("active");
        document.body.style.overflow = "hidden"; // disable scroll behind drawer
    } else {
        cartDrawer.classList.remove("active");
        cartOverlay.classList.remove("active");
        document.body.style.overflow = ""; // enable scrolling
    }
}

// Cart state management
function renderCart() {
    cartItemsList.innerHTML = "";
    
    let subtotalValue = 0;
    let totalItems = 0;

    if (cart.length === 0) {
        cartItemsList.innerHTML = `
            <div class="cart-empty">
                <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path d="M15.55 13c.75 0 1.41-.41 1.75-1.03l3.58-6.49c.37-.66-.11-1.48-.87-1.48H5.21l-.94-2H1v2h2l3.6 7.59-1.35 2.45c-.16.28-.25.61-.25.96 0 1.1.9 2 2 2h12v-2H7.42c-.14 0-.25-.11-.25-.25l.03-.12.9-1.63h7.45zM6.16 5h12.15l-2.76 5H8.53L6.16 5zM7 18c-1.1 0-1.99.9-1.99 2S5.9 22 7 22s2-.9 2-2-.9-2-2-2zm10 0c-1.1 0-1.99.9-1.99 2s.9 2 1.99 2 2-.9 2-2-.9-2-2-2z"/>
                </svg>
                <p>Your shopping cart is empty</p>
            </div>
        `;
        cartSubtotal.innerText = "$0.00";
        cartTax.innerText = "$0.00";
        cartTotal.innerText = "$0.00";
        cartCount.innerText = "0";
        return;
    }

    cart.forEach(item => {
        const game = games.find(g => g.id === item.gameId);
        if (!game) return;

        totalItems += item.quantity;
        const itemTotal = game.price * item.quantity;
        subtotalValue += itemTotal;

        const cartItemHTML = document.createElement("div");
        cartItemHTML.className = "cart-item";
        cartItemHTML.innerHTML = `
            <img src="${game.image}" alt="${game.title} cover preview" class="cart-item-img">
            <div class="cart-item-info">
                <h3 class="cart-item-title">${game.title}</h3>
                <div class="cart-item-price">$${game.price.toFixed(2)}</div>
                <div class="cart-item-qty">
                    <button class="qty-btn" aria-label="Decrease quantity" onclick="updateCartQty(${game.id}, -1)">-</button>
                    <span class="qty-val">${item.quantity}</span>
                    <button class="qty-btn" aria-label="Increase quantity" onclick="updateCartQty(${game.id}, 1)">+</button>
                </div>
            </div>
            <button class="cart-item-remove" aria-label="Remove item" onclick="removeFromCart(${game.id})">
                <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path d="M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6v12zM19 4h-3.5l-1-1h-5l-1 1H5v2h14V4z"/>
                </svg>
            </button>
        `;
        cartItemsList.appendChild(cartItemHTML);
    });

    const taxValue = subtotalValue * 0.08;
    const totalValue = subtotalValue + taxValue;

    cartCount.innerText = totalItems;
    cartSubtotal.innerText = `$${subtotalValue.toFixed(2)}`;
    cartTax.innerText = `$${taxValue.toFixed(2)}`;
    cartTotal.innerText = `$${totalValue.toFixed(2)}`;
}

// Helper for badge bump animation
function triggerBadgeBump() {
    if (cartCount) {
        cartCount.classList.remove("bump");
        void cartCount.offsetWidth; // Trigger reflow to restart animation
        cartCount.classList.add("bump");
    }
}

// Add Item
function addToCart(gameId) {
    const existing = cart.find(item => item.gameId === gameId);
    if (existing) {
        existing.quantity += 1;
    } else {
        cart.push({ gameId, quantity: 1 });
    }

    renderCart();
    triggerBadgeBump();
    const game = games.find(g => g.id === gameId);
    showToast(`Added "${game.title}" to cart!`);
}

// Update Qty
function updateCartQty(gameId, change) {
    const existing = cart.find(item => item.gameId === gameId);
    if (!existing) return;

    existing.quantity += change;
    if (existing.quantity <= 0) {
        cart = cart.filter(item => item.gameId !== gameId);
    }

    renderCart();
    triggerBadgeBump();
}

// Remove Item
function removeFromCart(gameId) {
    cart = cart.filter(item => item.gameId !== gameId);
    renderCart();
    triggerBadgeBump();
}

// Details Modal opening/closing
function openGameDetails(gameId) {
    const game = games.find(g => g.id === gameId);
    if (!game) return;

    selectedGameId = gameId;

    // Populating modal fields
    modalBannerImg.src = game.image;
    modalBannerImg.alt = `${game.title} game art banner`;
    modalGenre.innerText = game.genre;
    modalTitle.innerText = game.title;
    modalDescription.innerText = game.description;
    modalPrice.innerText = `$${game.price.toFixed(2)}`;
    modalDev.innerText = game.developer;
    modalRelease.innerText = game.releaseDate;

    // Requirement specs
    reqOs.innerText = game.requirements.os;
    reqCpu.innerText = game.requirements.cpu;
    reqRam.innerText = game.requirements.ram;
    reqGpu.innerText = game.requirements.gpu;

    // Platforms SVGs
    const platHTML = game.platforms.map(p => platformSVGs[p] || "").join("");
    modalPlatforms.innerHTML = platHTML;

    // Activate Modal overlay
    detailsModalOverlay.classList.add("active");
    document.body.style.overflow = "hidden"; // lock page scrolling
}

function closeGameDetails() {
    detailsModalOverlay.classList.remove("active");
    selectedGameId = null;
    document.body.style.overflow = ""; // unlock scrolling
}

// Buy / add cart directly inside Modal
function addModalItemToCart() {
    if (selectedGameId) {
        addToCart(selectedGameId);
        closeGameDetails();
    }
}

// Checkout flow simulation
function checkout() {
    if (cart.length === 0) return;
    
    // Animate a purchase notification
    showToast("Checkout complete! Thank you for buying from NEXUS.");
    cart = [];
    renderCart();
    
    // Close cart drawer after short timeout
    setTimeout(() => {
        toggleCart(false);
    }, 1500);
}

// Toast System
let toastTimeout;
function showToast(message) {
    toastMessage.innerText = message;
    toast.classList.add("active");

    clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => {
        toast.classList.remove("active");
    }, 2500);
}
