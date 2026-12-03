
const studySpaces = [
    {
        id: 1,
        name: "College Library",
        icon: "📚",
        description: "A quiet and comfortable place for reading, research, and individual studying.",
        noise: "Quiet",
        capacity: 30,
        hours: "Full Day",
        schedule: "8:00 AM - 5:00 PM",
        location: "Main Campus",
        wifi: true,
        outlets: true,
        seating: true
    },
    {
        id: 2,
        name: "Computer Laboratory",
        icon: "💻",
        description: "A technology-friendly area suitable for programming, research, and computer activities.",
        noise: "Moderate",
        capacity: 25,
        hours: "Full Day",
        schedule: "8:00 AM - 5:00 PM",
        location: "ICT Building",
        wifi: true,
        outlets: true,
        seating: true
    },
    {
        id: 3,
        name: "Student Lounge",
        icon: "🛋️",
        description: "A comfortable space where students can relax, read, and work on school activities.",
        noise: "Moderate",
        capacity: 15,
        hours: "Full Day",
        schedule: "8:00 AM - 5:00 PM",
        location: "Student Center",
        wifi: true,
        outlets: true,
        seating: true
    },
    {
        id: 4,
        name: "Reading Corner",
        icon: "📖",
        description: "A peaceful area designed for students who prefer quiet individual study sessions.",
        noise: "Quiet",
        capacity: 5,
        hours: "Morning",
        schedule: "8:00 AM - 12:00 PM",
        location: "Library Building",
        wifi: false,
        outlets: true,
        seating: true
    },
    {
        id: 5,
        name: "Group Study Area",
        icon: "👥",
        description: "A spacious area where classmates can discuss lessons and complete group projects.",
        noise: "Moderate",
        capacity: 20,
        hours: "Afternoon",
        schedule: "1:00 PM - 5:00 PM",
        location: "Academic Building",
        wifi: true,
        outlets: true,
        seating: true
    },
    {
        id: 6,
        name: "Campus Garden",
        icon: "🌳",
        description: "An outdoor study area for students who enjoy fresh air while reviewing their lessons.",
        noise: "Loud",
        capacity: 12,
        hours: "Full Day",
        schedule: "7:00 AM - 5:00 PM",
        location: "Campus Garden",
        wifi: false,
        outlets: false,
        seating: true
    },
    {
        id: 7,
        name: "Discussion Room",
        icon: "🗣️",
        description: "A shared space for discussions, brainstorming, and collaborative activities.",
        noise: "Loud",
        capacity: 10,
        hours: "Afternoon",
        schedule: "1:00 PM - 5:00 PM",
        location: "Academic Building",
        wifi: true,
        outlets: true,
        seating: true
    },
    {
        id: 8,
        name: "Quiet Study Room",
        icon: "🤫",
        description: "A small study room for students who need a peaceful environment and fewer distractions.",
        noise: "Quiet",
        capacity: 4,
        hours: "Morning",
        schedule: "8:00 AM - 12:00 PM",
        location: "Library Building",
        wifi: true,
        outlets: true,
        seating: true
    },
    {
        id: 9,
        name: "Open Study Hall",
        icon: "🏫",
        description: "A spacious study location suitable for individual work and small group activities.",
        noise: "Moderate",
        capacity: 18,
        hours: "Full Day",
        schedule: "8:00 AM - 5:00 PM",
        location: "Main Building",
        wifi: true,
        outlets: false,
        seating: true
    }
];

// Get HTML elements

const spaceGrid = document.getElementById("spaceGrid");
const searchInput = document.getElementById("searchInput");

const noiseFilter = document.getElementById("noiseFilter");
const capacityFilter = document.getElementById("capacityFilter");
const hoursFilter = document.getElementById("hoursFilter");

const wifiFilter = document.getElementById("wifiFilter");
const outletFilter = document.getElementById("outletFilter");
const seatingFilter = document.getElementById("seatingFilter");

const resetFilters = document.getElementById("resetFilters");

const emptyState = document.getElementById("emptyState");
const resultsCount = document.getElementById("resultsCount");

const detailsModal = document.getElementById("detailsModal");
const closeModal = document.getElementById("closeModal");

const favoriteCount = document.getElementById("favoriteCount");
const themeToggle = document.getElementById("themeToggle");

let favorites = JSON.parse(localStorage.getItem("studyFavorites")) || [];

let currentView = "spaces";
let selectedSpace = null;

// Display study spaces

function displaySpaces(spaces) {
    spaceGrid.innerHTML = "";

    resultsCount.textContent =
        `${spaces.length} ${spaces.length === 1 ? "space" : "spaces"} found`;

    if (spaces.length === 0) {
        emptyState.hidden = false;
        return;
    }

    emptyState.hidden = true;

    spaces.forEach(space => {
        const isFavorite = favorites.includes(space.id);

        const card = document.createElement("div");
        card.className = "space-card";

        card.innerHTML = `
            <div class="card-banner">
                ${space.icon}
            </div>

            <div class="card-content">
                <h3>${space.name}</h3>

                <p>${space.description}</p>

                <div class="card-tags">
                    <span class="tag">${space.noise}</span>
                    <span class="tag">${space.capacity} Seats</span>
                    <span class="tag">${space.hours}</span>
                </div>

                <div class="card-actions">
                    <button
                        class="details-button"
                        onclick="openDetails(${space.id})">
                        View Details
                    </button>

                    <button
                        class="favorite-button ${isFavorite ? "saved" : ""}"
                        onclick="toggleFavorite(${space.id})">
                        ${isFavorite ? "❤️ Saved" : "♡ Favorite"}
                    </button>
                </div>
            </div>
        `;

        spaceGrid.appendChild(card);
    });
}

// Search and filter study spaces

function filterSpaces() {
    const keyword = searchInput.value.toLowerCase().trim();

    let filteredSpaces = studySpaces.filter(space => {

        const matchesSearch =
            space.name.toLowerCase().includes(keyword) ||
            space.description.toLowerCase().includes(keyword) ||
            space.location.toLowerCase().includes(keyword);

        const matchesNoise =
            !noiseFilter.value ||
            space.noise === noiseFilter.value;

        let matchesCapacity = true;

        if (capacityFilter.value === "small") {
            matchesCapacity = space.capacity >= 1 && space.capacity <= 5;
        }

        if (capacityFilter.value === "medium") {
            matchesCapacity = space.capacity >= 6 && space.capacity <= 15;
        }

        if (capacityFilter.value === "large") {
            matchesCapacity = space.capacity >= 16;
        }

        const matchesHours =
            !hoursFilter.value ||
            space.hours === hoursFilter.value;

        const matchesWifi =
            !wifiFilter.checked || space.wifi;

        const matchesOutlet =
            !outletFilter.checked || space.outlets;

        const matchesSeating =
            !seatingFilter.checked || space.seating;

        return matchesSearch &&
            matchesNoise &&
            matchesCapacity &&
            matchesHours &&
            matchesWifi &&
            matchesOutlet &&
            matchesSeating;
    });

    if (currentView === "favorites") {
        filteredSpaces = filteredSpaces.filter(space =>
            favorites.includes(space.id)
        );
    }

    displaySpaces(filteredSpaces);
}

// Reset all filters

function clearFilters() {
    searchInput.value = "";
    noiseFilter.value = "";
    capacityFilter.value = "";
    hoursFilter.value = "";

    wifiFilter.checked = false;
    outletFilter.checked = false;
    seatingFilter.checked = false;

    filterSpaces();
}

// Change between directory and favorites

function showView(view) {
    currentView = view;

    const spacesNav = document.getElementById("spacesNav");
    const favoritesNav = document.getElementById("favoritesNav");

    const searchSection = document.getElementById("searchSection");
    const viewTitle = document.getElementById("viewTitle");
    const viewDescription = document.getElementById("viewDescription");
    const resultsTitle = document.getElementById("resultsTitle");

    spacesNav.classList.toggle("active", view === "spaces");
    favoritesNav.classList.toggle("active", view === "favorites");

    if (view === "favorites") {
        searchSection.style.display = "none";

        viewTitle.textContent = "My Favorite Study Spaces";
        viewDescription.textContent =
            "Your saved study locations are listed here.";

        resultsTitle.textContent = "Saved Study Spaces";

    } else {
        searchSection.style.display = "block";

        viewTitle.textContent = "Find Your Study Space";
        viewDescription.textContent =
            "Discover a comfortable place that matches your study needs.";

        resultsTitle.textContent = "Available Study Spaces";
    }

    filterSpaces();
}

// Save favorites

function toggleFavorite(id) {
    if (favorites.includes(id)) {
        favorites = favorites.filter(favoriteId => favoriteId !== id);
    } else {
        favorites.push(id);
    }

    localStorage.setItem(
        "studyFavorites",
        JSON.stringify(favorites)
    );

    updateFavoriteCount();

    if (selectedSpace && selectedSpace.id === id) {
        updateModalFavoriteButton();
    }

    filterSpaces();
}

// Update favorite counter

function updateFavoriteCount() {
    favoriteCount.textContent = favorites.length;
}

// Open study space details

function openDetails(id) {
    selectedSpace = studySpaces.find(space => space.id === id);

    if (!selectedSpace) return;

    document.getElementById("modalIcon").textContent =
        selectedSpace.icon;

    document.getElementById("modalTitle").textContent =
        selectedSpace.name;

    document.getElementById("modalDescription").textContent =
        selectedSpace.description;

    document.getElementById("modalNoise").textContent =
        selectedSpace.noise;

    document.getElementById("modalCapacity").textContent =
        `${selectedSpace.capacity} seats`;

    document.getElementById("modalHours").textContent =
        selectedSpace.schedule;

    document.getElementById("modalLocation").textContent =
        selectedSpace.location;

    const amenities = document.getElementById("modalAmenities");

    amenities.innerHTML = "";

    const facilities = [
        { name: "Wi-Fi", available: selectedSpace.wifi },
        { name: "Power Outlets", available: selectedSpace.outlets },
        { name: "Comfortable Seating", available: selectedSpace.seating }
    ];

    facilities.forEach(facility => {
        const tag = document.createElement("span");

        tag.className = "tag";

        tag.textContent = facility.available
            ? `✓ ${facility.name}`
            : `✕ ${facility.name}`;

        amenities.appendChild(tag);
    });

    updateModalFavoriteButton();

    detailsModal.hidden = false;

    document.body.style.overflow = "hidden";

    closeModal.focus();
}

// Update favorite button inside modal

function updateModalFavoriteButton() {
    const modalFavorite = document.getElementById("modalFavorite");

    if (!selectedSpace) return;

    const isFavorite = favorites.includes(selectedSpace.id);

    modalFavorite.textContent = isFavorite
        ? "❤️ Remove from Favorites"
        : "❤️ Add to Favorites";
}

// Close modal

function hideModal() {
    detailsModal.hidden = true;
    document.body.style.overflow = "";
    selectedSpace = null;
}

// Toggle dark mode

function toggleTheme() {
    document.body.classList.toggle("dark-mode");

    const isDarkMode =
        document.body.classList.contains("dark-mode");

    localStorage.setItem("studyTheme", isDarkMode ? "dark" : "light");

    themeToggle.textContent = isDarkMode ? "☀️" : "🌙";
}

// Load saved theme

function loadTheme() {
    const savedTheme = localStorage.getItem("studyTheme");

    if (savedTheme === "dark") {
        document.body.classList.add("dark-mode");
        themeToggle.textContent = "☀️";
    } else {
        themeToggle.textContent = "🌙";
    }
}

// Event Listeners

searchInput.addEventListener("input", filterSpaces);

noiseFilter.addEventListener("change", filterSpaces);

capacityFilter.addEventListener("change", filterSpaces);

hoursFilter.addEventListener("change", filterSpaces);

wifiFilter.addEventListener("change", filterSpaces);

outletFilter.addEventListener("change", filterSpaces);

seatingFilter.addEventListener("change", filterSpaces);

resetFilters.addEventListener("click", clearFilters);

closeModal.addEventListener("click", hideModal);

detailsModal.addEventListener("click", function(event) {
    if (event.target === detailsModal) {
        hideModal();
    }
});

document.addEventListener("keydown", function(event) {
    if (event.key === "Escape" && !detailsModal.hidden) {
        hideModal();
    }
});

document.getElementById("modalFavorite").addEventListener("click", function() {
    if (selectedSpace) {
        toggleFavorite(selectedSpace.id);
    }
});

themeToggle.addEventListener("click", toggleTheme);

// Initialize application

loadTheme();
updateFavoriteCount();
displaySpaces(studySpaces);
