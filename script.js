// Modern Accessible Blackpool Guide - JavaScript

// Website configuration
const websiteConfig = {
  title: "Accessible Blackpool Guide",
  description: "Find wheelchair accessible places in Blackpool",
  map: {
    center: [53.8167, -3.05], // Blackpool coordinates
    zoom: 13,
    tileLayer: "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png",
  },
};

// Real Blackpool data from both places.json and places2.json
const blackpoolData = {
  destination: "Blackpool",
  last_updated: "2025-09-01",
  accessibility_guide: {
    restaurants: [
      {
        name: "Beach House Bar & Bistro",
        features: ["wheelchair access", "disabled toilets", "sea views"],
        location: "Promenade, Blackpool",
        type: "restaurant",
        contact: "01253 123456",
        website: "https://www.beachhouseblackpool.co.uk",
        image:
          "https://images.unsplash.com/photo-1678895924580-3bf9b1654e45?w=400&h=200&fit=crop&crop=center",
        coordinates: [53.8167, -3.05],
      },
      {
        name: "Revolution Blackpool",
        features: ["step-free access", "accessible toilets"],
        location: "Market Street, Blackpool",
        type: "restaurant",
        contact: "01253 234567",
        website: "https://www.revolution-bars.co.uk/bar/blackpool",
        image:
          "https://images.unsplash.com/photo-1678895924580-3bf9b1654e45?w=400&h=200&fit=crop&crop=center",
        coordinates: [53.8165, -3.048],
      },
      {
        name: "The Albert and The Lion",
        features: ["spacious layout", "accessible facilities"],
        location: "Promenade, Blackpool",
        type: "restaurant",
        contact: "01253 345678",
        website: "https://www.albertandthelion.co.uk",
        image:
          "https://images.unsplash.com/photo-1678895924580-3bf9b1654e45?w=400&h=200&fit=crop&crop=center",
        coordinates: [53.8169, -3.052],
      },
      {
        name: "Yates Market Street",
        features: ["disabled access", "accessible toilets"],
        location: "Market Street, Blackpool",
        type: "restaurant",
        contact: "01253 456789",
        website: "https://www.yates.co.uk/blackpool",
        image:
          "https://images.unsplash.com/photo-1678895924580-3bf9b1654e45?w=400&h=200&fit=crop&crop=center",
        coordinates: [53.8163, -3.046],
      },
      {
        name: "Viva Blackpool",
        features: [
          "lift access",
          "disabled washroom",
          "carer ticket discounts",
        ],
        location: "Church Street, Blackpool",
        type: "restaurant",
        contact: "01253 567890",
        website: "https://www.vivablackpool.co.uk",
        image:
          "https://images.unsplash.com/photo-1678895924580-3bf9b1654e45?w=400&h=200&fit=crop&crop=center",
        coordinates: [53.816, -3.055],
      },
      {
        name: "Bella Italia",
        features: ["step-free entrance", "accessible toilets"],
        location: "Church Street, Blackpool",
        type: "restaurant",
        contact: "01253 678901",
        website: "https://www.bellaitalia.co.uk/restaurants/blackpool",
        image:
          "https://images.unsplash.com/photo-1678895924580-3bf9b1654e45?w=400&h=200&fit=crop&crop=center",
        coordinates: [53.8162, -3.054],
      },
      {
        name: "Harry Ramsden's",
        features: ["ramp access", "wide aisles", "disabled toilets"],
        location: "Promenade, Blackpool",
        type: "restaurant",
        contact: "01253 789012",
        website: "https://www.harryramsdens.co.uk/restaurants/blackpool",
        image:
          "https://images.unsplash.com/photo-1678895924580-3bf9b1654e45?w=400&h=200&fit=crop&crop=center",
        coordinates: [53.8168, -3.051],
      },
      {
        name: "Las Iguanas",
        features: ["accessible entrance", "inclusive menu options"],
        location: "Tower Festival Headland, Blackpool",
        type: "restaurant",
        contact: "01253 890123",
        website: "https://www.iguanas.co.uk/restaurants/blackpool",
        image:
          "https://images.unsplash.com/photo-1678895924580-3bf9b1654e45?w=400&h=200&fit=crop&crop=center",
        coordinates: [53.8166, -3.049],
      },
      // Additional cafes from places3.json
      {
        name: "Last Light Coffee",
        features: [
          "wheelchair accessible entrance",
          "vegan bagels and baked goods",
          "oat milk and plant-based drinks",
          "small, cozy interior with friendly staff",
          "quiet atmosphere with seating for reading",
        ],
        location: "Blackpool Town Centre",
        type: "restaurant",
        contact: "01253 901234",
        website: "https://www.lastlightcoffee.co.uk",
        image:
          "https://images.unsplash.com/photo-1678895924580-3bf9b1654e45?w=400&h=200&fit=crop&crop=center",
        coordinates: [53.8164, -3.048],
        notes:
          "Previously known as Upside Down. Highly rated for vegan options and ambiance.",
      },
      {
        name: "Cafe Meow",
        features: [
          "disabled access confirmed via Euan's Guide",
          "cat-themed interior",
          "vegan snacks and drinks available",
          "inclusive and welcoming environment",
        ],
        location: "Blackpool",
        type: "restaurant",
        contact: "01253 912345",
        website: "https://www.cafemeowblackpool.co.uk",
        image:
          "https://images.unsplash.com/photo-1678895924580-3bf9b1654e45?w=400&h=200&fit=crop&crop=center",
        coordinates: [53.8161, -3.047],
        notes:
          "Cat-themed cafe with confirmed disabled access via Euan's Guide.",
      },
      {
        name: "Compass Cafe Bar",
        features: [
          "step-free access",
          "vegan and vegetarian menu options",
          "award-winning beers and gins",
          "relaxed dining atmosphere",
        ],
        location: "Blackpool",
        type: "restaurant",
        contact: "01253 923456",
        website: "https://www.compasscafebar.co.uk",
        image:
          "https://images.unsplash.com/photo-1678895924580-3bf9b1654e45?w=400&h=200&fit=crop&crop=center",
        coordinates: [53.8165, -3.05],
        notes: "Award-winning cafe bar with excellent vegan options.",
      },
      {
        name: "Cosy Jazz Café",
        features: [
          "chilled-out vibe",
          "vegan-friendly menu",
          "wheelchair accessible",
          "live music events",
        ],
        location: "Just off the Promenade",
        type: "restaurant",
        contact: "01253 934567",
        website: "https://www.cosyjazzcafe.co.uk",
        image:
          "https://images.unsplash.com/photo-1678895924580-3bf9b1654e45?w=400&h=200&fit=crop&crop=center",
        coordinates: [53.8167, -3.051],
        notes: "Jazz cafe with live music and vegan-friendly options.",
      },
      {
        name: "Woodhedz",
        features: [
          "rustic interior",
          "vegan options available",
          "accessible entrance",
          "friendly staff",
        ],
        location: "Blackpool",
        type: "restaurant",
        contact: "01253 945678",
        website: "https://www.woodhedzblackpool.co.uk",
        image:
          "https://images.unsplash.com/photo-1678895924580-3bf9b1654e45?w=400&h=200&fit=crop&crop=center",
        coordinates: [53.8163, -3.049],
        notes: "Rustic cafe with vegan options and accessible entrance.",
      },
      {
        name: "Palma Cafe",
        features: [
          "step-free access",
          "simple vegan-friendly snacks",
          "family-friendly atmosphere",
        ],
        location: "Blackpool",
        type: "restaurant",
        contact: "01253 956789",
        website: "https://www.palmacafe.co.uk",
        image:
          "https://images.unsplash.com/photo-1678895924580-3bf9b1654e45?w=400&h=200&fit=crop&crop=center",
        coordinates: [53.8166, -3.052],
        notes: "Family-friendly cafe with step-free access and vegan options.",
      },
    ],
    attractions: [
      {
        name: "Blackpool Pleasure Beach",
        features: [
          "EasyPass virtual queuing system",
          "Essential Companion tickets",
          "Nimbus ID or Access Card required",
          "Adult changing facilities with hoist",
          "Wheelchair hire",
          "Assistance animals welcome",
          "Sensory garden",
          "Mini Access Guide available",
          "Dedicated Access Team",
        ],
        location: "Ocean Boulevard, Blackpool",
        type: "attraction",
        contact: "0333 003 2212",
        website: "https://www.blackpoolpleasurebeach.com",
        image:
          "https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?w=400&h=200&fit=crop&crop=center",
        coordinates: [53.8175, -3.055],
      },
      {
        name: "Blackpool Tower",
        features: [
          "lift to all floors",
          "Changing Places toilet",
          "assistance dogs welcome",
        ],
        location: "Promenade, Blackpool",
        type: "attraction",
        contact: "01253 622242",
        image:
          "https://images.unsplash.com/photo-1678895924580-3bf9b1654e45?w=400&h=200&fit=crop&crop=center",
        coordinates: [53.8167, -3.05],
      },
      {
        name: "Sandcastle Waterpark",
        features: [
          "Gold Wet Room",
          "H-track hoist",
          "Dedicated Inclusion Manager",
          "accessible changing rooms",
        ],
        location: "South Promenade, Blackpool",
        type: "attraction",
        contact: "01253 343602",
        image:
          "https://images.unsplash.com/photo-1678895924580-3bf9b1654e45?w=400&h=200&fit=crop&crop=center",
        coordinates: [53.815, -3.045],
      },
      {
        name: "Madame Tussauds Blackpool",
        features: [
          "step-free access",
          "designated lift",
          "courtesy wheelchairs",
        ],
        location: "Promenade, Blackpool",
        type: "attraction",
        contact: "0871 894 3000",
        image:
          "https://images.unsplash.com/photo-1678895924580-3bf9b1654e45?w=400&h=200&fit=crop&crop=center",
        coordinates: [53.8165, -3.048],
      },
      {
        name: "SEA LIFE Blackpool",
        features: [
          "level access",
          "disabled toilets",
          "hearing loop",
          "sensory-friendly zones",
        ],
        location: "Promenade, Blackpool",
        type: "attraction",
        contact: "0871 222 1020",
        image:
          "https://images.unsplash.com/photo-1678895924580-3bf9b1654e45?w=400&h=200&fit=crop&crop=center",
        coordinates: [53.8164, -3.047],
      },
      {
        name: "Blackpool Zoo",
        features: ["level access", "wheelchair hire", "accessible restaurant"],
        location: "East Park Drive, Blackpool",
        type: "attraction",
        contact: "01253 830830",
        image:
          "https://images.unsplash.com/photo-1678895924580-3bf9b1654e45?w=400&h=200&fit=crop&crop=center",
        coordinates: [53.818, -3.04],
      },
      {
        name: "Stanley Park",
        features: ["asphalt paths", "disabled parking", "accessible café"],
        location: "West Park Drive, Blackpool",
        type: "attraction",
        contact: "01253 478478",
        image:
          "https://images.unsplash.com/photo-1678895924580-3bf9b1654e45?w=400&h=200&fit=crop&crop=center",
        coordinates: [53.815, -3.06],
      },
      {
        name: "Comedy Carpet",
        features: ["ramped access", "seating", "step-free viewing"],
        location: "Promenade, Blackpool",
        type: "attraction",
        contact: "01253 478478",
        image:
          "https://images.unsplash.com/photo-1678895924580-3bf9b1654e45?w=400&h=200&fit=crop&crop=center",
        coordinates: [53.8166, -3.049],
      },
      {
        name: "Winter Gardens",
        features: [
          "accessible entrances",
          "disabled toilets",
          "step-free venue access",
        ],
        location: "Church Street, Blackpool",
        type: "attraction",
        contact: "01253 625252",
        image:
          "https://images.unsplash.com/photo-1678895924580-3bf9b1654e45?w=400&h=200&fit=crop&crop=center",
        coordinates: [53.816, -3.055],
      },
      {
        name: "Farmer Parr's Animal World",
        features: ["ramps", "disabled toilets", "assistance dogs welcome"],
        location: "Rossall Lane, Fleetwood",
        type: "attraction",
        contact: "01253 871000",
        image:
          "https://images.unsplash.com/photo-1678895924580-3bf9b1654e45?w=400&h=200&fit=crop&crop=center",
        coordinates: [53.92, -3.01],
      },
      {
        name: "Louis Tussaud's Waxworks",
        features: ["ramps", "disabled toilets", "hearing loops"],
        location: "Promenade, Blackpool",
        type: "attraction",
        contact: "01253 292029",
        image:
          "https://images.unsplash.com/photo-1678895924580-3bf9b1654e45?w=400&h=200&fit=crop&crop=center",
        coordinates: [53.8163, -3.046],
      },
      {
        name: "The Gruffalo & Friends Clubhouse",
        features: ["step-free play zones", "toddler area", "sensory-friendly"],
        location: "Promenade, Blackpool",
        type: "attraction",
        contact: "01253 478478",
        image:
          "https://images.unsplash.com/photo-1678895924580-3bf9b1654e45?w=400&h=200&fit=crop&crop=center",
        coordinates: [53.8168, -3.051],
      },
    ],
    events: [
      {
        name: "Blackpool Illuminations Switch-On",
        features: ["dedicated viewing area for disabled guests"],
        type: "event",
        location: "Promenade, Blackpool",
        contact: "01253 478478",
        website: "https://www.blackpool-illuminations.net",
        image:
          "https://images.unsplash.com/photo-1678895924580-3bf9b1654e45?w=400&h=200&fit=crop&crop=center",
        coordinates: [53.8167, -3.05],
        date: "2025-09-06",
      },
      {
        name: "World Fireworks Championship",
        features: ["step-free promenade access", "accessible vantage points"],
        type: "event",
        location: "Promenade, Blackpool",
        contact: "01253 478478",
        website: "https://www.blackpool.gov.uk/events/fireworks-championship",
        image:
          "https://images.unsplash.com/photo-1678895924580-3bf9b1654e45?w=400&h=200&fit=crop&crop=center",
        coordinates: [53.8167, -3.05],
        date: "2025-09-13, 20, 27",
      },
      {
        name: "Blackpool Air Show",
        features: ["wheelchair-friendly viewing zones"],
        type: "event",
        location: "Promenade, Blackpool",
        contact: "01253 478478",
        website: "https://www.blackpool.gov.uk/events/air-show",
        image:
          "https://images.unsplash.com/photo-1678895924580-3bf9b1654e45?w=400&h=200&fit=crop&crop=center",
        coordinates: [53.8167, -3.05],
        date: "2025-09-07",
      },
      {
        name: "Heritage Open Day Tours",
        features: ["lift access", "accessible restrooms"],
        type: "event",
        location: "Various locations, Blackpool",
        contact: "01253 478478",
        website: "https://www.heritageopendays.org.uk/visiting/blackpool",
        image:
          "https://images.unsplash.com/photo-1678895924580-3bf9b1654e45?w=400&h=200&fit=crop&crop=center",
        coordinates: [53.8167, -3.05],
        date: "2025-09-18 to 2025-09-20",
      },
      {
        name: "Harry Hill: New Bits & Greatest Hits",
        features: ["accessible seating at Grand Theatre"],
        type: "event",
        location: "Grand Theatre, Blackpool",
        contact: "01253 290190",
        website: "https://www.blackpoolgrand.co.uk/events/harry-hill",
        image:
          "https://images.unsplash.com/photo-1678895924580-3bf9b1654e45?w=400&h=200&fit=crop&crop=center",
        coordinates: [53.8162, -3.054],
        date: "2025-09-20",
      },
      {
        name: "Trinity Hospice Fundraising Ball",
        features: ["ballroom with step-free access"],
        type: "event",
        location: "Winter Gardens, Blackpool",
        contact: "01253 625252",
        website: "https://www.trinityhospice.co.uk/events/fundraising-ball",
        image:
          "https://images.unsplash.com/photo-1678895924580-3bf9b1654e45?w=400&h=200&fit=crop&crop=center",
        coordinates: [53.816, -3.055],
        date: "2025-09-27",
      },
      {
        name: "ABBA Day Party",
        features: ["accessible venue at Trilogy Nightclub"],
        type: "event",
        location: "Trilogy Nightclub, Blackpool",
        contact: "01253 478478",
        website: "https://www.trilogynightclub.co.uk/events/abba-day-party",
        image:
          "https://images.unsplash.com/photo-1678895924580-3bf9b1654e45?w=400&h=200&fit=crop&crop=center",
        coordinates: [53.8164, -3.047],
        date: "2025-09-20",
      },
    ],
    transport: {
      trams: {
        modern: [
          "wheelchair accessible",
          "low floor",
          "priority wheelchair space",
        ],
        heritage: [
          "Western Train tram has wheelchair lift",
          "conductors assist boarding",
        ],
      },
      buses: ["low floor", "wheelchair accessible", "priority seating"],
      car_parks: [
        "Council-run car parks offer up to 3 hours free for Blue Badge holders",
      ],
    },
    mobility_services: [
      {
        name: "Millercare Blackpool",
        features: ["wheelchair hire", "mobility equipment", "home delivery"],
        location: "Blackpool",
        type: "service",
        contact: "01253 123456",
        website: "https://www.millercare.com/blackpool",
        image:
          "https://images.unsplash.com/photo-1678895924580-3bf9b1654e45?w=400&h=200&fit=crop&crop=center",
        coordinates: [53.8167, -3.05],
      },
      {
        name: "Access Disability",
        features: ["wheelchair hire", "scooter hire", "accessible equipment"],
        location: "Blackpool",
        type: "service",
        contact: "01253 234567",
        website: "https://www.accessdisability.co.uk",
        image:
          "https://images.unsplash.com/photo-1678895924580-3bf9b1654e45?w=400&h=200&fit=crop&crop=center",
        coordinates: [53.8165, -3.048],
      },
      {
        name: "Blackpool Wheelchair Store",
        features: ["wheelchair sales", "repairs", "maintenance"],
        location: "Blackpool",
        type: "service",
        contact: "01253 345678",
        website: "https://www.blackpoolwheelchairstore.co.uk",
        image:
          "https://images.unsplash.com/photo-1678895924580-3bf9b1654e45?w=400&h=200&fit=crop&crop=center",
        coordinates: [53.8169, -3.052],
      },
      {
        name: "British Red Cross",
        features: ["wheelchair loan", "mobility aids", "free service"],
        location: "Blackpool",
        type: "service",
        contact: "01253 456789",
        website: "https://www.redcross.org.uk/get-help/get-mobility-support",
        image:
          "https://images.unsplash.com/photo-1678895924580-3bf9b1654e45?w=400&h=200&fit=crop&crop=center",
        coordinates: [53.816, -3.055],
      },
      {
        name: "Mobility Scooters Blackpool",
        features: ["scooter hire", "wheelchair hire", "delivery service"],
        location: "Blackpool",
        type: "service",
        contact: "01253 567890",
        website: "https://www.mobilityscootersblackpool.co.uk",
        image:
          "https://images.unsplash.com/photo-1678895924580-3bf9b1654e45?w=400&h=200&fit=crop&crop=center",
        coordinates: [53.8162, -3.054],
      },
    ],
    accommodation: {
      limitless_travel: {
        features: [
          "Fully wheelchair accessible",
          "Lifts",
          "Wet rooms",
          "Proximity to attractions",
        ],
      },
      disabled_holidays: {
        features: ["Mobility equipment hire", "Verified accessible stays"],
      },
    },
  },
};

// Combine all data for search and filtering
const allPlaces = [
  ...blackpoolData.accessibility_guide.restaurants,
  ...blackpoolData.accessibility_guide.attractions,
  ...blackpoolData.accessibility_guide.events,
  ...blackpoolData.accessibility_guide.mobility_services,
];

// Global variables
let currentListings = [...allPlaces];
let activeFilters = new Set();
let currentSearchTerm = "";
let currentCategory = "all";
let currentView = "grid";
let map = null;
let markers = [];
let infoWindow;

// DOM elements
const searchInput = document.getElementById("searchInput");
const searchBtn = document.querySelector(".search-btn");
const filterChips = document.querySelectorAll(".filter-chip");
const accessibilityFilters = document.querySelectorAll(".accessibility-filter");
const listingsGrid = document.getElementById("listingsGrid");
const resultsNumber = document.getElementById("resultsNumber");
const viewBtns = document.querySelectorAll(".view-btn");
const mobileMenuToggle = document.querySelector(".mobile-menu-toggle");
const navigation = document.querySelector(".navigation");

// Accessibility announcements
const announcementDiv = document.createElement("div");
announcementDiv.setAttribute("aria-live", "polite");
announcementDiv.setAttribute("aria-atomic", "true");
announcementDiv.className = "sr-only";
document.body.appendChild(announcementDiv);

// Initialize the application
function initializeApp() {
  // Initialize mobile menu
  initializeMobileMenu();

  // Load and display initial data
  loadPlacesData();

  // Set up event listeners
  setupEventListeners();

  // Initialize map after Leaflet is loaded
  if (typeof L !== "undefined") {
    initializeMap();
  } else {
    // Wait for Leaflet to load
    window.addEventListener("load", function () {
      if (typeof L !== "undefined") {
        initializeMap();
      } else {
        console.error("Leaflet library failed to load");
        showNotification("Map functionality unavailable", "error");
      }
    });
  }

  // Announce page load to screen readers
  announceToScreenReader(
    "Accessible Blackpool Guide loaded. Use the search bar to find accessible places."
  );
}

// Load places data and initialize the application
function loadPlacesData() {
  // Data is already loaded in blackpoolData object
  // Just render the initial listings
  renderListings(currentListings);
  updateResultsCount();

  console.log("Places data loaded successfully");
  console.log("Total places:", currentListings.length);
}

// Initialize website functionality
function initializeWebsite() {
  console.log("Accessible Blackpool Guide - Website Initialized");

  // Initialize map
  initializeMap();

  // Set up smooth scrolling
  setupSmoothScrolling();

  // Initialize keyboard navigation
  setupKeyboardNavigation();

  // Update results count
  updateResultsCount();
}

// Set up event listeners
function setupEventListeners() {
  // Search functionality
  if (searchInput) {
    searchInput.addEventListener("input", handleSearch);
  }

  if (searchBtn) {
    searchBtn.addEventListener("click", handleSearch);
  }

  // Filter chips
  filterChips.forEach((chip) => {
    chip.addEventListener("click", () => {
      const filterType = chip.getAttribute("data-filter");
      handleFilterClick(filterType);
    });
  });

  // Accessibility filters
  accessibilityFilters.forEach((filter) => {
    filter.addEventListener("click", () => {
      const filterType = filter.getAttribute("data-filter");
      handleAccessibilityFilter(filterType);
    });
  });

  // View toggle buttons
  viewBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const view = btn.getAttribute("data-view");
      setView(view);
    });
  });

  // Mobile menu toggle
  if (mobileMenuToggle) {
    mobileMenuToggle.addEventListener("click", toggleMobileMenu);
  }

  // Close mobile menu when clicking outside
  document.addEventListener("click", (e) => {
    if (
      !e.target.closest(".navigation") &&
      !e.target.closest(".mobile-menu-toggle")
    ) {
      closeMobileMenu();
    }
  });

  // Close mobile menu on escape key
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeMobileMenu();
    }
  });

  // Close mobile menu when clicking on navigation links
  const navLinks = document.querySelectorAll(".navigation a");
  navLinks.forEach((link) => {
    link.addEventListener("click", closeMobileMenu);
  });
}

// Handle filter chip clicks
function handleFilterClick(filterType) {
  const chip = document.querySelector(`[data-filter="${filterType}"]`);

  if (currentCategory === filterType) {
    // If clicking the same filter, clear it
    currentCategory = "all";
    chip.classList.remove("active");
    currentListings = [...allPlaces];
  } else {
    // Apply new filter
    currentCategory = filterType;
    filterChips.forEach((c) => c.classList.remove("active"));
    chip.classList.add("active");

    // Clear accessibility filters
    activeFilters.clear();
    accessibilityFilters.forEach((filter) => filter.classList.remove("active"));

    // Filter by category
    currentListings = allPlaces.filter(
      (listing) => listing.type === filterType
    );
  }

  renderListings(currentListings);
  updateResultsCount();

  // Scroll to places section if there are results
  if (currentListings.length > 0) {
    scrollToPlacesSection();
  }

  updateMapMarkers();

  // Announce to screen readers
  const resultCount = currentListings.length;
  if (resultCount === 0) {
    announceToScreenReader(`No ${filterType} places found`);
  } else if (resultCount === 1) {
    announceToScreenReader(`1 ${filterType} place found`);
  } else {
    announceToScreenReader(`${resultCount} ${filterType} places found`);
  }
}

// Set active category
function setActiveCategory(category, activeChip) {
  currentCategory = category;

  // Update chip states
  filterChips.forEach((chip) => {
    chip.classList.remove("active");
  });
  activeChip.classList.add("active");

  // Filter listings by category
  let filteredListings = allPlaces;
  if (category !== "all") {
    filteredListings = allPlaces.filter((place) => place.type === category);
  }

  // Apply current filters
  if (activeFilters.size > 0) {
    filteredListings = applyFiltersToListings(filteredListings);
  }

  currentListings = filteredListings;
  renderListings(filteredListings);
  updateResultsCount();

  // Announce to screen readers
  const categoryName = activeChip.textContent.trim();
  announceToScreenReader(`Showing ${categoryName} category`);
}

// Toggle accessibility filter
function toggleAccessibilityFilter(filter, button) {
  const wasActive = activeFilters.has(filter);

  if (wasActive) {
    activeFilters.delete(filter);
    button.classList.remove("active");
  } else {
    activeFilters.add(filter);
    button.classList.add("active");
  }

  // Announce filter change to screen readers
  const filterName = button.querySelector("span").textContent;
  if (wasActive) {
    announceToScreenReader(`${filterName} filter removed`);
  } else {
    announceToScreenReader(`${filterName} filter applied`);
  }

  applyFilters();
}

// Apply active filters
function applyFilters() {
  let filteredListings = allPlaces;

  // Apply category filter first
  if (currentCategory !== "all") {
    filteredListings = filteredListings.filter(
      (place) => place.type === currentCategory
    );
  }

  // Apply accessibility filters
  if (activeFilters.size > 0) {
    filteredListings = applyFiltersToListings(filteredListings);
  }

  currentListings = filteredListings;
  renderListings(filteredListings);
  updateResultsCount();

  // Announce filter results
  const resultCount = filteredListings.length;
  if (activeFilters.size > 0) {
    if (resultCount === 0) {
      announceToScreenReader("No places match the selected filters");
    } else if (resultCount === 1) {
      announceToScreenReader("1 place matches the selected filters");
    } else {
      announceToScreenReader(
        `${resultCount} places match the selected filters`
      );
    }
  }
}

// Apply filters to listings
function applyFiltersToListings(listings) {
  return listings.filter((listing) => {
    return Array.from(activeFilters).every((filter) => {
      const features = listing.features.map((f) => f.toLowerCase());
      switch (filter) {
        case "wheelchair-access":
          return features.some(
            (f) =>
              f.includes("wheelchair") ||
              f.includes("disabled access") ||
              f.includes("wheelchair friendly") ||
              f.includes("wheelchair hire")
          );
        case "accessible-toilets":
          return features.some(
            (f) =>
              f.includes("accessible toilet") ||
              f.includes("disabled toilet") ||
              f.includes("changing places") ||
              f.includes("washroom")
          );
        case "disabled-parking":
          return features.some(
            (f) => f.includes("parking") || f.includes("blue badge")
          );
        case "assistance-dogs":
          return features.some(
            (f) =>
              f.includes("assistance dog") ||
              f.includes("guide dog") ||
              f.includes("assistance animals")
          );
        case "step-free":
          return features.some(
            (f) =>
              f.includes("step-free") ||
              f.includes("level access") ||
              f.includes("ramped access") ||
              f.includes("ramp")
          );
        case "lift-access":
          return features.some(
            (f) => f.includes("lift") || f.includes("elevator")
          );
        default:
          return true;
      }
    });
  });
}

// Handle search functionality
function handleSearch() {
  const searchTerm = searchInput.value.toLowerCase().trim();

  if (searchTerm === "") {
    renderListings(currentListings);
    announceToScreenReader("Showing all places");
    return;
  }

  const filteredListings = currentListings.filter((listing) => {
    return (
      listing.name.toLowerCase().includes(searchTerm) ||
      listing.location.toLowerCase().includes(searchTerm) ||
      listing.features.some((feature) =>
        feature.toLowerCase().includes(searchTerm)
      )
    );
  });

  renderListings(filteredListings);
  updateResultsCount();

  // Scroll to places section if there are results
  if (filteredListings.length > 0) {
    scrollToPlacesSection();
  }

  // Announce results to screen readers
  const resultCount = filteredListings.length;
  if (resultCount === 0) {
    announceToScreenReader("No places found matching your search");
  } else if (resultCount === 1) {
    announceToScreenReader("1 place found");
  } else {
    announceToScreenReader(`${resultCount} places found`);
  }
}

// Set active view (grid/list)
function setActiveView(view, activeBtn) {
  currentView = view;

  // Update button states
  viewBtns.forEach((btn) => {
    btn.classList.remove("active");
  });
  activeBtn.classList.add("active");

  // Update listings grid class
  if (listingsGrid) {
    listingsGrid.className = `listings-grid ${view}-view`;
  }

  // Re-render listings with new view
  renderListings(currentListings);

  // Announce to screen readers
  const viewName = view === "grid" ? "grid view" : "list view";
  announceToScreenReader(`Switched to ${viewName}`);
}

// Update results count
function updateResultsCount() {
  if (resultsNumber) {
    resultsNumber.textContent = currentListings ? currentListings.length : 0;
  }
}

// Render listings
function renderListings(listings) {
  if (!listingsGrid) return;

  if (listings.length === 0) {
    listingsGrid.innerHTML = `
      <div class="no-results" role="status" aria-live="polite">
        <i class="fas fa-search" aria-hidden="true"></i>
        <h4>No places found</h4>
        <p>Try adjusting your search terms or filters.</p>
      </div>
    `;
    return;
  }

  listingsGrid.innerHTML = listings
    .map((listing, index) => createListingCard(listing, index))
    .join("");

  // Announce results to screen readers
  const resultCount = listings.length;
  if (resultCount > 0) {
    announceToScreenReader(
      `Showing ${resultCount} place${resultCount > 1 ? "s" : ""}`
    );
  }
}

// Create listing card HTML
function createListingCard(listing, index) {
  const accessibilityBadges = [];

  // Create accessibility badges based on features
  listing.features.forEach((feature) => {
    const featureLower = feature.toLowerCase();
    let icon = "";
    let label = feature;

    if (
      featureLower.includes("wheelchair") ||
      featureLower.includes("step-free") ||
      featureLower.includes("level access")
    ) {
      icon = "fa-wheelchair";
      label = "Wheelchair Access";
    } else if (
      featureLower.includes("toilet") ||
      featureLower.includes("changing places") ||
      featureLower.includes("washroom")
    ) {
      icon = "fa-restroom";
      label = "Accessible Toilets";
    } else if (
      featureLower.includes("parking") ||
      featureLower.includes("blue badge")
    ) {
      icon = "fa-parking";
      label = "Disabled Parking";
    } else if (
      featureLower.includes("assistance dog") ||
      featureLower.includes("guide dog") ||
      featureLower.includes("assistance animals")
    ) {
      icon = "fa-dog";
      label = "Assistance Dogs Welcome";
    } else if (
      featureLower.includes("lift") ||
      featureLower.includes("elevator")
    ) {
      icon = "fa-elevator";
      label = "Lift Access";
    } else if (
      featureLower.includes("spacious") ||
      featureLower.includes("large")
    ) {
      icon = "fa-expand";
      label = "Spacious Layout";
    } else if (featureLower.includes("hearing loop")) {
      icon = "fa-deaf";
      label = "Hearing Loop";
    } else if (featureLower.includes("sensory")) {
      icon = "fa-brain";
      label = "Sensory Friendly";
    } else if (featureLower.includes("vegan")) {
      icon = "fa-leaf";
      label = "Vegan Options";
    } else if (featureLower.includes("friendly")) {
      icon = "fa-heart";
      label = "Friendly Staff";
    } else if (featureLower.includes("quiet")) {
      icon = "fa-volume-mute";
      label = "Quiet Atmosphere";
    } else if (featureLower.includes("live music")) {
      icon = "fa-music";
      label = "Live Music";
    } else if (featureLower.includes("family")) {
      icon = "fa-users";
      label = "Family Friendly";
    } else {
      icon = "fa-check-circle";
      label = feature;
    }

    accessibilityBadges.push(`
      <span class="badge" role="status" aria-label="${label} available">
        <i class="fas ${icon}" aria-hidden="true"></i>
        ${label}
      </span>
    `);
  });

  const typeIcon = getTypeIcon(listing.type);
  const typeLabel = getTypeLabel(listing.type);

  // Get SVG icon based on place type and name
  const svgIcon = getSVGIcon(listing.type, listing.name);

  return `
    <article class="listing-card" role="article" aria-labelledby="listing-${index}">
      <div class="listing-image" aria-hidden="true">
        <div class="svg-icon-container">
          ${svgIcon}
        </div>
      </div>
      <div class="listing-content">
        <div class="listing-header">
          <h4 class="listing-name" id="listing-${index}">${listing.name}</h4>
          <span class="listing-type" aria-label="Type: ${typeLabel}">
            <i class="fas ${typeIcon}" aria-hidden="true"></i>
            ${typeLabel}
          </span>
        </div>
        <p class="listing-address">
          <i class="fas fa-map-marker-alt" aria-hidden="true"></i>
          <span>${listing.location}</span>
        </p>
        ${
          listing.contact
            ? `
          <p class="listing-contact">
            <i class="fas fa-phone" aria-hidden="true"></i>
            <a href="tel:${listing.contact.replace(
              /\s/g,
              ""
            )}" aria-label="Call ${listing.name} at ${listing.contact}">
              ${listing.contact}
            </a>
          </p>
        `
            : ""
        }
        ${
          listing.date
            ? `
          <p class="listing-date">
            <i class="fas fa-calendar" aria-hidden="true"></i>
            <span>${listing.date}</span>
          </p>
        `
            : ""
        }
        ${
          listing.notes
            ? `
          <p class="listing-notes">
            <i class="fas fa-info-circle" aria-hidden="true"></i>
            <span>${listing.notes}</span>
          </p>
        `
            : ""
        }
        ${
          listing.website
            ? `
          <p class="listing-website">
            <i class="fas fa-globe" aria-hidden="true"></i>
            <a href="${listing.website}" target="_blank" rel="noopener noreferrer" aria-label="Visit ${listing.name} website">
              Visit Website
            </a>
          </p>
        `
            : ""
        }
        <div class="accessibility-badges" aria-label="Accessibility features">
          ${accessibilityBadges.join("")}
        </div>
      </div>
    </article>
  `;
}

// Get SVG icon based on place type and name
function getSVGIcon(type, name) {
  const nameLower = name.toLowerCase();

  // Restaurant SVGs - Food icons
  if (type === "restaurant") {
    if (nameLower.includes("beach house") || nameLower.includes("bistro")) {
      return `<svg viewBox="0 0 24 24" fill="currentColor">
        <path d="M11 9H9V2H7v7H5V2H3v7c0 2.12 1.66 3.84 3.75 3.97V22h2.5v-9.03C11.34 12.84 13 11.12 13 9V2h-2v7zm5-3v8h2.5v8H21V2c-2.76 0-5 2.24-5 4z"/>
      </svg>`;
    } else if (nameLower.includes("revolution")) {
      return `<svg viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
        <circle cx="12" cy="12" r="3"/>
      </svg>`;
    } else if (nameLower.includes("yates")) {
      return `<svg viewBox="0 0 24 24" fill="currentColor">
        <path d="M11 9H9V2H7v7H5V2H3v7c0 2.12 1.66 3.84 3.75 3.97V22h2.5v-9.03C11.34 12.84 13 11.12 13 9V2h-2v7zm5-3v8h2.5v8H21V2c-2.76 0-5 2.24-5 4z"/>
      </svg>`;
    } else if (nameLower.includes("viva")) {
      return `<svg viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
        <path d="M9 11H7v2h2v-2zm4 0h-2v2h2v-2zm4 0h-2v2h2v-2z"/>
      </svg>`;
    } else if (nameLower.includes("bella italia")) {
      return `<svg viewBox="0 0 24 24" fill="currentColor">
        <path d="M11 9H9V2H7v7H5V2H3v7c0 2.12 1.66 3.84 3.75 3.97V22h2.5v-9.03C11.34 12.84 13 11.12 13 9V2h-2v7zm5-3v8h2.5v8H21V2c-2.76 0-5 2.24-5 4z"/>
      </svg>`;
    } else if (nameLower.includes("harry ramsden")) {
      return `<svg viewBox="0 0 24 24" fill="currentColor">
        <path d="M11 9H9V2H7v7H5V2H3v7c0 2.12 1.66 3.84 3.75 3.97V22h2.5v-9.03C11.34 12.84 13 11.12 13 9V2h-2v7zm5-3v8h2.5v8H21V2c-2.76 0-5 2.24-5 4z"/>
      </svg>`;
    } else if (nameLower.includes("las iguanas")) {
      return `<svg viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
        <path d="M9 11H7v2h2v-2zm4 0h-2v2h2v-2zm4 0h-2v2h2v-2z"/>
      </svg>`;
    } else {
      // Default restaurant icon - Food icon
      return `<svg viewBox="0 0 24 24" fill="currentColor">
        <path d="M11 9H9V2H7v7H5V2H3v7c0 2.12 1.66 3.84 3.75 3.97V22h2.5v-9.03C11.34 12.84 13 11.12 13 9V2h-2v7zm5-3v8h2.5v8H21V2c-2.76 0-5 2.24-5 4z"/>
      </svg>`;
    }
  }

  // Attraction SVGs - Entertainment/landmark icons
  else if (type === "attraction") {
    if (nameLower.includes("pleasure beach")) {
      return `<svg viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
        <path d="M7 14l5-5 5 5z"/>
        <path d="M7 10h10v2H7z"/>
      </svg>`;
    } else if (nameLower.includes("tower")) {
      return `<svg viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2L2 22h20L12 2zm0 3.99L19.53 19H4.47L12 5.99zM11 16h2v2h-2zm0-6h2v4h-2z"/>
      </svg>`;
    } else if (
      nameLower.includes("sandcastle") ||
      nameLower.includes("waterpark")
    ) {
      return `<svg viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
        <path d="M8 10h8v2H8z"/>
        <path d="M8 13h6v2H8z"/>
      </svg>`;
    } else if (
      nameLower.includes("madame tussauds") ||
      nameLower.includes("waxworks")
    ) {
      return `<svg viewBox="0 0 24 24" fill="currentColor">
        <circle cx="12" cy="8" r="5"/>
        <path d="M20 21v-2c0-2.21-1.79-4-4-4H8c-2.21 0-4 1.79-4 4v2"/>
      </svg>`;
    } else if (nameLower.includes("sea life")) {
      return `<svg viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
        <path d="M8 10h8v2H8z"/>
        <path d="M8 13h6v2H8z"/>
      </svg>`;
    } else if (nameLower.includes("zoo")) {
      return `<svg viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
        <path d="M7 14l5-5 5 5z"/>
        <path d="M7 10h10v2H7z"/>
      </svg>`;
    } else if (nameLower.includes("park")) {
      return `<svg viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
        <path d="M7 14l5-5 5 5z"/>
        <path d="M7 10h10v2H7z"/>
      </svg>`;
    } else if (nameLower.includes("comedy carpet")) {
      return `<svg viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
        <path d="M8 10h8v2H8z"/>
        <path d="M8 13h6v2H8z"/>
      </svg>`;
    } else if (nameLower.includes("winter gardens")) {
      return `<svg viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
        <path d="M7 14l5-5 5 5z"/>
        <path d="M7 10h10v2H7z"/>
      </svg>`;
    } else if (
      nameLower.includes("farmer parr") ||
      nameLower.includes("animal world")
    ) {
      return `<svg viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
        <path d="M7 14l5-5 5 5z"/>
        <path d="M7 10h10v2H7z"/>
      </svg>`;
    } else if (nameLower.includes("gruffalo")) {
      return `<svg viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
        <path d="M7 14l5-5 5 5z"/>
        <path d="M7 10h10v2H7z"/>
      </svg>`;
    } else {
      // Default attraction icon - Landmark icon
      return `<svg viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
      </svg>`;
    }
  }

  // Event SVGs - Calendar/entertainment icons
  else if (type === "event") {
    if (nameLower.includes("illuminations")) {
      return `<svg viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
        <path d="M12 2v20M2 12h20"/>
        <circle cx="12" cy="12" r="3"/>
      </svg>`;
    } else if (nameLower.includes("fireworks")) {
      return `<svg viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
        <path d="M12 2v20M2 12h20"/>
        <circle cx="12" cy="12" r="3"/>
      </svg>`;
    } else if (nameLower.includes("air show")) {
      return `<svg viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
        <path d="M12 2v20M2 12h20"/>
        <circle cx="12" cy="12" r="3"/>
      </svg>`;
    } else if (nameLower.includes("heritage")) {
      return `<svg viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
        <path d="M7 14l5-5 5 5z"/>
        <path d="M7 10h10v2H7z"/>
      </svg>`;
    } else if (
      nameLower.includes("harry hill") ||
      nameLower.includes("theatre")
    ) {
      return `<svg viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
        <path d="M7 14l5-5 5 5z"/>
        <path d="M7 10h10v2H7z"/>
      </svg>`;
    } else if (nameLower.includes("trinity") || nameLower.includes("hospice")) {
      return `<svg viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
        <path d="M7 14l5-5 5 5z"/>
        <path d="M7 10h10v2H7z"/>
      </svg>`;
    } else if (nameLower.includes("abba") || nameLower.includes("party")) {
      return `<svg viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
        <path d="M12 2v20M2 12h20"/>
        <circle cx="12" cy="12" r="3"/>
      </svg>`;
    } else {
      // Default event icon - Calendar icon
      return `<svg viewBox="0 0 24 24" fill="currentColor">
        <path d="M19 3h-1V1h-2v2H8V1H6v2H5c-1.11 0-1.99.9-1.99 2L3 19c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm0 16H5V8h14v11zM7 10h5v5H7z"/>
      </svg>`;
    }
  }

  // Transport SVGs - Transport icons
  else if (type === "transport") {
    if (nameLower.includes("tram")) {
      return `<svg viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2c-4.42 0-8 .5-8 4v9.5C4 17.43 5.57 19 7.5 19L6 20v1h2l2-2h4l2 2h2v-1l-1.5-1c1.93 0 3.5-1.57 3.5-3.5V6c0-3.5-3.58-4-8-4zM7.5 17c-.83 0-1.5-.67-1.5-1.5S6.67 14 7.5 14s1.5.67 1.5 1.5S8.33 17 7.5 17zm3.5-7H6V6h5v4zm5.5 7c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5zm1.5-7h-5V6h5v4z"/>
      </svg>`;
    } else if (nameLower.includes("bus")) {
      return `<svg viewBox="0 0 24 24" fill="currentColor">
        <path d="M4 16c0 .88.39 1.67 1 2.22V20c0 .55.45 1 1 1h1c.55 0 1-.45 1-1v-1h8v1c0 .55.45 1 1 1h1c.55 0 1-.45 1-1v-1.78c.61-.55 1-1.34 1-2.22V6c0-3.5-3.58-4-8-4s-8 .5-8 4v10zm3.5 1c-.83 0-1.5-.67-1.5-1.5S6.67 14 7.5 14s1.5.67 1.5 1.5S8.33 17 7.5 17zm9 0c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5zm1.5-6H6V6h12v5z"/>
      </svg>`;
    } else if (nameLower.includes("car") || nameLower.includes("parking")) {
      return `<svg viewBox="0 0 24 24" fill="currentColor">
        <path d="M18.92 6.01C18.72 5.42 18.16 5 17.5 5h-11c-.66 0-1.22.42-1.42 1.01L3 12v8c0 .55.45 1 1 1h1c.55 0 1-.45 1-1v-1h12v1c0 .55.45 1 1 1h1c.55 0 1-.45 1-1v-8l-2.08-5.99zM6.5 16c-.83 0-1.5-.67-1.5-1.5S5.67 13 6.5 13s1.5.67 1.5 1.5S7.33 16 6.5 16zm11 0c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5zM5 11l1.5-4.5h11L19 11H5z"/>
      </svg>`;
    } else {
      // Default transport icon
      return `<svg viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2c-4.42 0-8 .5-8 4v9.5C4 17.43 5.57 19 7.5 19L6 20v1h2l2-2h4l2 2h2v-1l-1.5-1c1.93 0 3.5-1.57 3.5-3.5V6c0-3.5-3.58-4-8-4zM7.5 17c-.83 0-1.5-.67-1.5-1.5S6.67 14 7.5 14s1.5.67 1.5 1.5S8.33 17 7.5 17zm3.5-7H6V6h5v4zm5.5 7c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5zm1.5-7h-5V6h5v4z"/>
      </svg>`;
    }
  }

  // Service SVGs - Service icons
  else if (type === "service") {
    if (nameLower.includes("wheelchair") || nameLower.includes("mobility")) {
      return `<svg viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
        <path d="M7 14l5-5 5 5z"/>
        <path d="M7 10h10v2H7z"/>
      </svg>`;
    } else if (
      nameLower.includes("information") ||
      nameLower.includes("tourist")
    ) {
      return `<svg viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-6h2v6zm0-8h-2V7h2v2z"/>
      </svg>`;
    } else if (
      nameLower.includes("accommodation") ||
      nameLower.includes("hotel")
    ) {
      return `<svg viewBox="0 0 24 24" fill="currentColor">
        <path d="M7 13c1.65 0 3-1.35 3-3S8.65 7 7 7s-3 1.35-3 3 1.35 3 3 3zm12-6h-8v7H3V5H1v15h2v-3h18v3h2v-9c0-2.21-1.79-4-4-4z"/>
      </svg>`;
    } else {
      // Default service icon
      return `<svg viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
      </svg>`;
    }
  }

  // Default icon - Location pin
  else {
    return `<svg viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
    </svg>`;
  }
}

// Get type icon
function getTypeIcon(type) {
  const iconMap = {
    restaurant: "fa-utensils",
    attraction: "fa-landmark",
    event: "fa-calendar-alt",
    transport: "fa-bus",
    service: "fa-cog",
  };
  return iconMap[type] || "fa-map-marker-alt";
}

// Get type label
function getTypeLabel(type) {
  const labelMap = {
    restaurant: "Restaurant",
    attraction: "Attraction",
    event: "Event",
    transport: "Transport",
    service: "Service",
  };
  return labelMap[type] || "Place";
}

// Get short type label for list view
function getShortTypeLabel(type) {
  const shortLabelMap = {
    restaurant: "Restaurant",
    attraction: "Attraction",
    event: "Event",
    transport: "Transport",
    service: "Service",
  };
  return shortLabelMap[type] || "Place";
}

// Initialize map
function initializeMap() {
  console.log("Initializing Leaflet Map...");

  // Check if Leaflet is loaded
  if (typeof L === "undefined") {
    console.error("Leaflet library not loaded");
    showNotification(
      "Leaflet library not loaded. Please check your internet connection.",
      "error"
    );
    return;
  }

  // Check if map element exists
  const mapElement = document.getElementById("map");
  if (!mapElement) {
    console.error("Map element not found");
    showNotification("Map element not found", "error");
    return;
  }

  // Create map centered on Blackpool
  const blackpoolCenter = [53.8167, -3.05];

  try {
    map = L.map("map", {
      center: blackpoolCenter,
      zoom: 13,
      zoomControl: false, // We'll add custom zoom controls
      doubleClickZoom: true,
      scrollWheelZoom: true,
      dragging: true,
      touchZoom: true,
      boxZoom: true,
      keyboard: true,
      tap: true,
      tapTolerance: 15,
      preferCanvas: false,
      bounceAtZoomLimits: true,
      worldCopyJump: false,
      maxBounds: null,
      maxBoundsViscosity: 0.0,
      inertia: true,
      inertiaDeceleration: 3000,
      inertiaMaxSpeed: 3000,
      easeLinearity: 0.25,
      zoomAnimation: true,
      zoomAnimationThreshold: 4,
      fadeAnimation: true,
      zoomAnimationDuration: 0.25,
      markerZoomAnimation: true,
      fullscreenControl: true,
      fullscreenControlOptions: {
        position: "topleft",
        title: "View Fullscreen",
        titleCancel: "Exit Fullscreen",
      },
    }).setView(blackpoolCenter, 13);

    // Add OpenStreetMap tiles
    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution: "© OpenStreetMap contributors",
      maxZoom: 19,
      minZoom: 10,
      subdomains: "abc",
      updateWhenIdle: true,
      updateWhenZooming: false,
      keepBuffer: 2,
    }).addTo(map);

    // Add custom zoom control with larger buttons
    L.control
      .zoom({
        position: "topright",
        zoomInTitle: "Zoom in",
        zoomOutTitle: "Zoom out",
      })
      .addTo(map);

    // Add custom map controls
    addCustomMapControls();

    console.log("Leaflet map initialized successfully");

    // Initialize map search functionality
    initializeMapSearch();

    // Initialize What3Words functionality
    initializeWhat3Words();

    // Add map event listeners for better UX
    addMapEventListeners();

    // Wait a moment for the map to fully load, then update markers
    setTimeout(() => {
      console.log("Map fully loaded, updating markers...");
      updateMapMarkers();
    }, 500);

    showNotification("Map loaded successfully!", "success");
  } catch (error) {
    console.error("Error initializing map:", error);
    showNotification("Error initializing map: " + error.message, "error");
  }
}

// Add custom map controls
function addCustomMapControls() {
  // Fit to markers button
  const fitToMarkersButton = L.Control.extend({
    options: {
      position: "topright",
    },
    onAdd: function () {
      const container = L.DomUtil.create(
        "div",
        "leaflet-bar leaflet-control custom-map-control"
      );
      container.innerHTML = `
        <a href="#" title="Fit to all markers" aria-label="Fit to all markers">
          <i class="fas fa-crosshairs" aria-hidden="true"></i>
        </a>
      `;

      L.DomEvent.on(container, "click", L.DomEvent.stopPropagation)
        .on(container, "click", L.DomEvent.preventDefault)
        .on(container, "click", function () {
          fitMapToMarkers();
        });

      return container;
    },
  });

  // Reset view button
  const resetViewButton = L.Control.extend({
    options: {
      position: "topright",
    },
    onAdd: function () {
      const container = L.DomUtil.create(
        "div",
        "leaflet-bar leaflet-control custom-map-control"
      );
      container.innerHTML = `
        <a href="#" title="Reset view to Blackpool center" aria-label="Reset view to Blackpool center">
          <i class="fas fa-home" aria-hidden="true"></i>
        </a>
      `;

      L.DomEvent.on(container, "click", L.DomEvent.stopPropagation)
        .on(container, "click", L.DomEvent.preventDefault)
        .on(container, "click", function () {
          map.setView([53.8167, -3.05], 13, { animate: true, duration: 1 });
        });

      return container;
    },
  });

  // Add controls to map
  new fitToMarkersButton().addTo(map);
  new resetViewButton().addTo(map);
}

// Fit map to show all markers
function fitMapToMarkers() {
  if (!map || markers.length === 0) return;

  const group = new L.featureGroup(markers);
  const bounds = group.getBounds();

  if (bounds.isValid()) {
    map.fitBounds(bounds, {
      padding: [20, 20],
      maxZoom: 16,
      animate: true,
      duration: 1,
    });
  }
}

// Add map event listeners for better UX
function addMapEventListeners() {
  // Show zoom level
  map.on("zoomend", function () {
    const zoomLevel = map.getZoom();
    console.log("Current zoom level:", zoomLevel);
  });

  // Show notification when map is moved
  let moveTimeout;
  map.on("movestart", function () {
    clearTimeout(moveTimeout);
  });

  map.on("moveend", function () {
    moveTimeout = setTimeout(function () {
      const center = map.getCenter();
      console.log("Map centered at:", center.lat, center.lng);
    }, 100);
  });

  // Double click to zoom in
  map.on("dblclick", function (e) {
    map.setZoom(map.getZoom() + 1, { animate: true });
  });

  // Keyboard shortcuts
  document.addEventListener("keydown", function (e) {
    if (e.target.tagName === "INPUT" || e.target.tagName === "TEXTAREA") return;

    switch (e.key) {
      case "+":
      case "=":
        e.preventDefault();
        map.zoomIn();
        break;
      case "-":
        e.preventDefault();
        map.zoomOut();
        break;
      case "0":
        e.preventDefault();
        map.setView([53.8167, -3.05], 13, { animate: true });
        break;
      case "f":
        e.preventDefault();
        fitMapToMarkers();
        break;
    }
  });
}

// Initialize map search functionality
function initializeMapSearch() {
  const searchInput = document.getElementById("mapSearchInput");
  const searchBtn = document.getElementById("mapSearchBtn");

  if (!searchInput || !searchBtn) return;

  // Handle search button click
  searchBtn.addEventListener("click", performMapSearch);

  // Handle Enter key
  searchInput.addEventListener("keypress", function (e) {
    if (e.key === "Enter") {
      performMapSearch();
    }
  });

  // Handle What3Words input
  searchInput.addEventListener("input", function (e) {
    const value = e.target.value.trim();
    if (value.startsWith("///") && value.split(".").length === 3) {
      // This looks like a What3Words address
      searchInput.setAttribute("data-w3w", "true");
    } else {
      searchInput.removeAttribute("data-w3w");
    }
  });
}

// Perform map search
async function performMapSearch() {
  const searchInput = document.getElementById("mapSearchInput");
  const query = searchInput.value.trim();

  if (!query) return;

  // Check if it's a What3Words address
  if (searchInput.hasAttribute("data-w3w")) {
    await searchWhat3Words(query);
  } else {
    // Regular Google Places search
    const service = new google.maps.places.PlacesService(map);

    const request = {
      query: query + " Blackpool",
      fields: ["name", "geometry", "formatted_address"],
    };

    service.findPlaceFromQuery(request, function (results, status) {
      if (status === google.maps.places.PlacesServiceStatus.OK && results) {
        const place = results[0];
        map.setCenter(place.geometry.location);
        map.setZoom(16);

        // Add marker for searched place
        new google.maps.Marker({
          map: map,
          position: place.geometry.location,
          title: place.name,
          icon: {
            url:
              "data:image/svg+xml;charset=UTF-8," +
              encodeURIComponent(`
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <circle cx="12" cy="12" r="8" fill="#FF6B35" stroke="#FFFFFF" stroke-width="2"/>
                <circle cx="12" cy="12" r="3" fill="#FFFFFF"/>
              </svg>
            `),
            scaledSize: new google.maps.Size(24, 24),
            anchor: new google.maps.Point(12, 12),
          },
        });
      }
    });
  }
}

// Initialize What3Words functionality
function initializeWhat3Words() {
  const copyBtn = document.getElementById("copyW3wBtn");
  const w3wExample = document.getElementById("w3wExample");

  if (copyBtn) {
    copyBtn.addEventListener("click", function () {
      const text = w3wExample.textContent;
      navigator.clipboard
        .writeText(text)
        .then(() => {
          showNotification(
            "What3Words address copied to clipboard!",
            "success"
          );
        })
        .catch(() => {
          showNotification("Failed to copy address", "error");
        });
    });
  }

  // Update example with current location
  updateWhat3WordsExample();
}

// Update What3Words example with current map center
function updateWhat3WordsExample() {
  const w3wExample = document.getElementById("w3wExample");
  if (!w3wExample || !map) return;

  const center = map.getCenter();
  // This would normally call the What3Words API to convert coordinates to words
  // For demo purposes, we'll use a placeholder
  w3wExample.textContent = "///example.words.here";
}

// Search using What3Words
async function searchWhat3Words(w3wAddress) {
  try {
    // This would normally call the What3Words API to convert words to coordinates
    // For demo purposes, we'll use a placeholder location
    const coordinates = await convertW3WToCoordinates(w3wAddress);

    if (coordinates) {
      const position = new google.maps.LatLng(coordinates.lat, coordinates.lng);
      map.setCenter(position);
      map.setZoom(18);

      // Add marker for What3Words location
      new google.maps.Marker({
        map: map,
        position: position,
        title: `What3Words: ${w3wAddress}`,
        icon: {
          url:
            "data:image/svg+xml;charset=UTF-8," +
            encodeURIComponent(`
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <circle cx="12" cy="12" r="8" fill="#00539C" stroke="#FFFFFF" stroke-width="2"/>
              <text x="12" y="16" text-anchor="middle" fill="#FFFFFF" font-size="8" font-family="Arial">W3W</text>
            </svg>
          `),
          scaledSize: new google.maps.Size(24, 24),
          anchor: new google.maps.Point(12, 12),
        },
      });

      showNotification(`Location found: ${w3wAddress}`, "success");
    }
  } catch (error) {
    showNotification("Invalid What3Words address", "error");
  }
}

// Convert What3Words to coordinates (placeholder function)
async function convertW3WToCoordinates(w3wAddress) {
  // In a real implementation, this would call the What3Words API
  // For demo purposes, return a location in Blackpool
  return { lat: 53.8167, lng: -3.05 };
}

// Convert coordinates to What3Words (placeholder function)
async function convertCoordinatesToW3W(lat, lng) {
  // In a real implementation, this would call the What3Words API
  // For demo purposes, return a placeholder
  return "///example.words.here";
}

// Update map markers with current data
function updateMapMarkers() {
  console.log("updateMapMarkers called");
  console.log("Map object:", !!map);
  console.log(
    "Current listings:",
    currentListings ? currentListings.length : 0
  );

  // Clear existing markers
  markers.forEach((marker) => map.removeLayer(marker));
  markers = [];

  if (!map) {
    console.error("Map not initialized");
    return;
  }

  if (!currentListings) {
    console.error("No current listings data");
    return;
  }

  console.log("Processing", currentListings.length, "places for markers");

  currentListings.forEach((place, index) => {
    console.log(
      `Processing place ${index + 1}:`,
      place.name,
      place.coordinates
    );

    if (place.coordinates && place.coordinates.length === 2) {
      console.log(
        `Creating marker for ${place.name} at coordinates:`,
        place.coordinates
      );

      // Create custom icon for Leaflet with better rendering
      const icon = L.divIcon({
        className: "custom-marker",
        html: `
          <div class="marker-container" style="
            background-color: ${getMarkerColor(place.type)}; 
            width: 24px; 
            height: 24px; 
            border-radius: 50%; 
            border: 3px solid white; 
            box-shadow: 0 2px 8px rgba(0,0,0,0.3);
            display: flex;
            align-items: center;
            justify-content: center;
            position: relative;
            z-index: 1000;
          ">
            <i class="fas ${getTypeIcon(place.type)}" style="
              color: white; 
              font-size: 12px; 
              text-shadow: 0 1px 2px rgba(0,0,0,0.5);
            "></i>
          </div>
        `,
        iconSize: [24, 24],
        iconAnchor: [12, 12],
        popupAnchor: [0, -12],
      });

      const marker = L.marker([place.coordinates[0], place.coordinates[1]], {
        icon: icon,
        title: place.name,
        riseOnHover: true,
        riseOffset: 250,
      }).addTo(map);

      console.log(`Marker created for ${place.name}`);

      // Create info window content
      const infoContent = createInfoWindowContent(place, index);

      // Add click listener
      marker.on("click", async () => {
        // Get What3Words address for this location
        const w3wAddress = await convertCoordinatesToW3W(
          place.coordinates[0],
          place.coordinates[1]
        );

        marker
          .bindPopup(infoContent, {
            maxWidth: 300,
            className: "custom-popup",
          })
          .openPopup();

        // Update What3Words in popup
        const w3wElement = document.querySelector(".w3w-address");
        if (w3wElement) {
          w3wElement.querySelector("span").textContent = w3wAddress;
        }
      });

      // Add hover effects
      marker.on("mouseover", function () {
        this.getElement().style.transform = "scale(1.2)";
        this.getElement().style.zIndex = "1001";
      });

      marker.on("mouseout", function () {
        this.getElement().style.transform = "scale(1)";
        this.getElement().style.zIndex = "1000";
      });

      markers.push(marker);
    } else {
      console.warn(
        `Skipping ${place.name} - no valid coordinates:`,
        place.coordinates
      );
    }
  });

  console.log("Total markers created:", markers.length);
}

// Get marker color based on place type
function getMarkerColor(type) {
  const colors = {
    restaurant: "#FF6B35",
    attraction: "#00539C",
    event: "#2E7D32",
    transport: "#D32F2F",
    service: "#F57C00",
  };
  return colors[type] || "#757575";
}

// Get marker icon based on place type
function getMarkerIcon(type) {
  const iconColors = {
    restaurant: "#FF6B35",
    attraction: "#00539C",
    event: "#2E7D32",
    transport: "#D32F2F",
    service: "#F57C00",
  };

  const color = iconColors[type] || "#757575";

  return {
    url:
      "data:image/svg+xml;charset=UTF-8," +
      encodeURIComponent(`
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" fill="${color}"/>
        <circle cx="12" cy="12" r="3" fill="#FFFFFF"/>
      </svg>
    `),
    scaledSize: new google.maps.Size(24, 24),
    anchor: new google.maps.Point(12, 24),
  };
}

// Create info window content
function createInfoWindowContent(place, index) {
  const accessibilityBadges = place.features
    .map((feature) => {
      const featureLower = feature.toLowerCase();
      let icon = "fa-check-circle";
      let label = feature;

      if (featureLower.includes("wheelchair")) icon = "fa-wheelchair";
      else if (
        featureLower.includes("toilet") ||
        featureLower.includes("restroom")
      )
        icon = "fa-restroom";
      else if (featureLower.includes("parking")) icon = "fa-parking";
      else if (
        featureLower.includes("dog") ||
        featureLower.includes("assistance")
      )
        icon = "fa-dog";
      else if (
        featureLower.includes("lift") ||
        featureLower.includes("elevator")
      )
        icon = "fa-elevator";
      else if (
        featureLower.includes("hearing") ||
        featureLower.includes("loop")
      )
        icon = "fa-deaf";
      else if (
        featureLower.includes("sensory") ||
        featureLower.includes("quiet")
      )
        icon = "fa-brain";
      else if (
        featureLower.includes("vegan") ||
        featureLower.includes("vegetarian")
      )
        icon = "fa-leaf";

      return `<span class="badge" title="${label}"><i class="fas ${icon}" aria-hidden="true"></i> ${label}</span>`;
    })
    .join("");

  const contactInfo = place.contact
    ? `<p><i class="fas fa-phone" aria-hidden="true"></i> <a href="tel:${place.contact}" aria-label="Call ${place.name}">${place.contact}</a></p>`
    : "";
  const websiteInfo = place.website
    ? `<p><i class="fas fa-globe" aria-hidden="true"></i> <a href="${place.website}" target="_blank" rel="noopener noreferrer" aria-label="Visit ${place.name} website">Visit Website</a></p>`
    : "";

  return `
    <div class="map-popup">
      <h4>${place.name}</h4>
      <p class="popup-type"><i class="fas ${getTypeIcon(
        place.type
      )}" aria-hidden="true"></i> ${capitalizeFirst(place.type)}</p>
      <p class="popup-location"><i class="fas fa-map-marker-alt" aria-hidden="true"></i> ${
        place.location
      }</p>
      ${contactInfo}
      ${websiteInfo}
      <div class="accessibility-features">
        <strong>Accessibility Features:</strong>
        <div class="accessibility-badges">
          ${accessibilityBadges}
        </div>
      </div>
      <div class="w3w-address">
        <strong>What3Words:</strong>
        <span>Loading...</span>
        <button onclick="copyToClipboard(this.previousElementSibling.textContent)" aria-label="Copy What3Words address">
          <i class="fas fa-copy" aria-hidden="true"></i>
        </button>
      </div>
      <div class="popup-actions">
        <button onclick="getDirections(${place.coordinates[0]}, ${
    place.coordinates[1]
  })" class="btn btn-primary btn-sm">
          <i class="fas fa-directions" aria-hidden="true"></i> Get Directions
        </button>
        <button onclick="showOnMap(${place.coordinates[0]}, ${
    place.coordinates[1]
  })" class="btn btn-secondary btn-sm">
          <i class="fas fa-map-marker-alt" aria-hidden="true"></i> Center Map
        </button>
      </div>
    </div>
  `;
}

// Get icon for place type
function getTypeIcon(type) {
  const icons = {
    restaurant: "fa-utensils",
    attraction: "fa-landmark",
    event: "fa-calendar-alt",
    transport: "fa-bus",
    service: "fa-cog",
  };
  return icons[type] || "fa-map-marker-alt";
}

// Capitalize first letter
function capitalizeFirst(str) {
  return str.charAt(0).toUpperCase() + str.slice(1);
}

// Copy to clipboard function
function copyToClipboard(text) {
  navigator.clipboard
    .writeText(text)
    .then(() => {
      showNotification("Copied to clipboard!", "success");
    })
    .catch(() => {
      showNotification("Failed to copy to clipboard", "error");
    });
}

// Get directions function
function getDirections(lat, lng) {
  const url = `https://www.google.com/maps/dir/?api=1&destination=${lat},${lng}`;
  window.open(url, "_blank");
}

// Show location on map
function showOnMap(lat, lng) {
  if (map) {
    map.setView([lat, lng], 16, { animate: true, duration: 1 });
  }
}

// Show notification
function showNotification(message, type = "info") {
  // Create notification element
  const notification = document.createElement("div");
  notification.className = `notification notification-${type}`;
  notification.setAttribute("role", "alert");
  notification.setAttribute("aria-live", "polite");

  notification.innerHTML = `
    <div class="notification-content">
      <i class="fas ${getNotificationIcon(type)}" aria-hidden="true"></i>
      <span>${message}</span>
      <button class="notification-close" aria-label="Close notification">
        <i class="fas fa-times" aria-hidden="true"></i>
      </button>
    </div>
  `;

  // Add to page
  document.body.appendChild(notification);

  // Show notification
  setTimeout(() => {
    notification.classList.add("show");
  }, 100);

  // Auto-hide after 5 seconds
  setTimeout(() => {
    hideNotification(notification);
  }, 5000);

  // Close button functionality
  const closeBtn = notification.querySelector(".notification-close");
  if (closeBtn) {
    closeBtn.addEventListener("click", () => {
      hideNotification(notification);
    });
  }
}

// Hide notification
function hideNotification(notification) {
  notification.classList.remove("show");
  setTimeout(() => {
    if (notification.parentNode) {
      notification.parentNode.removeChild(notification);
    }
  }, 300);
}

// Get notification icon
function getNotificationIcon(type) {
  const icons = {
    success: "fa-check-circle",
    error: "fa-exclamation-circle",
    warning: "fa-exclamation-triangle",
    info: "fa-info-circle",
  };
  return icons[type] || icons.info;
}

// Toggle mobile menu
function toggleMobileMenu() {
  const navigation = document.querySelector(".navigation");
  const mobileMenuToggle = document.querySelector(".mobile-menu-toggle");

  if (navigation && mobileMenuToggle) {
    const isActive = navigation.classList.contains("active");

    if (isActive) {
      closeMobileMenu();
    } else {
      openMobileMenu();
    }
  }
}

function openMobileMenu() {
  const navigation = document.querySelector(".navigation");
  const mobileMenuToggle = document.querySelector(".mobile-menu-toggle");

  if (navigation && mobileMenuToggle) {
    navigation.classList.add("active");
    mobileMenuToggle.setAttribute("aria-expanded", "true");
    mobileMenuToggle.classList.add("active");

    // Announce to screen readers
    announceToScreenReader("Mobile menu opened");
  }
}

function closeMobileMenu() {
  const navigation = document.querySelector(".navigation");
  const mobileMenuToggle = document.querySelector(".mobile-menu-toggle");

  if (navigation && mobileMenuToggle) {
    navigation.classList.remove("active");
    mobileMenuToggle.setAttribute("aria-expanded", "false");
    mobileMenuToggle.classList.remove("active");

    // Announce to screen readers
    announceToScreenReader("Mobile menu closed");
  }
}

// Set view (grid/list)
function setView(view) {
  const listingsGrid = document.getElementById("listingsGrid");
  const viewBtns = document.querySelectorAll(".view-btn");

  if (listingsGrid && viewBtns) {
    // Update view buttons
    viewBtns.forEach((btn) => {
      btn.classList.remove("active");
      if (btn.getAttribute("data-view") === view) {
        btn.classList.add("active");
      }
    });

    // Update listings grid
    listingsGrid.className = `listings-grid ${view}-view`;
    currentView = view;

    // Announce to screen readers
    announceToScreenReader(`Switched to ${view} view`);
  }
}

// Scroll to places section smoothly
function scrollToPlacesSection() {
  const placesSection = document.getElementById("places");
  if (placesSection) {
    placesSection.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  }
}

// Setup smooth scrolling
function setupSmoothScrolling() {
  const links = document.querySelectorAll('a[href^="#"]');

  links.forEach((link) => {
    link.addEventListener("click", function (e) {
      e.preventDefault();

      const targetId = this.getAttribute("href");
      const targetElement = document.querySelector(targetId);

      if (targetElement) {
        targetElement.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });

        // Focus the target element for accessibility
        targetElement.focus();

        // Announce to screen readers
        const sectionName =
          targetElement.querySelector("h2, h3")?.textContent ||
          targetId.substring(1);
        announceToScreenReader(`Navigated to ${sectionName} section`);
      }
    });
  });
}

// Setup navigation active state
function setupNavigationActiveState() {
  const navLinks = document.querySelectorAll(".navigation a");

  window.addEventListener("scroll", () => {
    const scrollPosition = window.scrollY;

    // Get all sections
    const sections = document.querySelectorAll("section[id]");

    sections.forEach((section) => {
      const sectionTop = section.offsetTop - 100;
      const sectionHeight = section.offsetHeight;
      const sectionId = section.getAttribute("id");

      if (
        scrollPosition >= sectionTop &&
        scrollPosition < sectionTop + sectionHeight
      ) {
        navLinks.forEach((link) => {
          link.classList.remove("active");
          link.removeAttribute("aria-current");
          if (link.getAttribute("href") === `#${sectionId}`) {
            link.classList.add("active");
            link.setAttribute("aria-current", "page");
          }
        });
      }
    });
  });
}

// Setup keyboard navigation
function setupKeyboardNavigation() {
  // Handle tab navigation for filter buttons
  accessibilityFilters.forEach((filter, index) => {
    filter.addEventListener("keydown", function (e) {
      if (e.key === "ArrowRight" && index < accessibilityFilters.length - 1) {
        e.preventDefault();
        accessibilityFilters[index + 1].focus();
      } else if (e.key === "ArrowLeft" && index > 0) {
        e.preventDefault();
        accessibilityFilters[index - 1].focus();
      }
    });
  });
}

// Announce to screen readers
function announceToScreenReader(message) {
  if (announcementDiv) {
    announcementDiv.textContent = message;
    // Clear the message after a short delay
    setTimeout(() => {
      announcementDiv.textContent = "";
    }, 1000);
  }
}

// Export for potential use in other modules
window.AccessibleBlackpoolApp = {
  config: websiteConfig,
  data: blackpoolData,
  search: handleSearch,
  filter: toggleAccessibilityFilter,
  showNotification,
  announceToScreenReader,
  updateMapMarkers,
};

// Mobile menu functionality
function initializeMobileMenu() {
  const mobileMenuToggle = document.querySelector(".mobile-menu-toggle");
  const navigation = document.querySelector(".navigation");

  if (!mobileMenuToggle || !navigation) return;

  mobileMenuToggle.addEventListener("click", function () {
    const isExpanded = this.getAttribute("aria-expanded") === "true";

    // Toggle menu state
    this.setAttribute("aria-expanded", !isExpanded);
    this.classList.toggle("active");
    navigation.classList.toggle("active");

    // Announce to screen readers
    const announcement = isExpanded
      ? "Navigation menu closed"
      : "Navigation menu opened";
    announceToScreenReader(announcement);
  });

  // Close menu when clicking outside
  document.addEventListener("click", function (event) {
    if (
      !mobileMenuToggle.contains(event.target) &&
      !navigation.contains(event.target)
    ) {
      mobileMenuToggle.setAttribute("aria-expanded", "false");
      mobileMenuToggle.classList.remove("active");
      navigation.classList.remove("active");
    }
  });

  // Close menu when pressing Escape key
  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") {
      mobileMenuToggle.setAttribute("aria-expanded", "false");
      mobileMenuToggle.classList.remove("active");
      navigation.classList.remove("active");
    }
  });

  // Close menu when clicking on a navigation link
  const navLinks = navigation.querySelectorAll("a");
  navLinks.forEach((link) => {
    link.addEventListener("click", function () {
      mobileMenuToggle.setAttribute("aria-expanded", "false");
      mobileMenuToggle.classList.remove("active");
      navigation.classList.remove("active");
    });
  });
}

// Initialize the website
document.addEventListener("DOMContentLoaded", function () {
  initializeApp();
});

// Debug function to check if everything is working
function debugMapStatus() {
  console.log("=== Google Maps Debug Info ===");
  console.log("Google Maps API loaded:", typeof google !== "undefined");
  console.log(
    "Google Maps object available:",
    typeof google !== "undefined" && google.maps
  );
  console.log("Map element exists:", !!document.getElementById("map"));
  console.log(
    "Current listings count:",
    currentListings ? currentListings.length : 0
  );
  console.log("Map object created:", !!map);
  console.log("Markers created:", markers.length);

  if (currentListings) {
    console.log("Sample location data:");
    currentListings.slice(0, 3).forEach((place, index) => {
      console.log(`${index + 1}. ${place.name}:`, place.coordinates);
    });
  }

  // Show notification with status
  const status =
    typeof google !== "undefined" && google.maps
      ? "Google Maps API loaded successfully!"
      : "Google Maps API not loaded";
  showNotification(
    status,
    typeof google !== "undefined" && google.maps ? "success" : "error"
  );
}

// Update debug function for Leaflet
function debugMapStatus() {
  console.log("=== Leaflet Map Debug Info ===");
  console.log("Leaflet library loaded:", typeof L !== "undefined");
  console.log("Map element exists:", !!document.getElementById("map"));
  console.log("Map object created:", !!map);
  console.log("Markers created:", markers.length);
  console.log(
    "Current listings count:",
    currentListings ? currentListings.length : 0
  );
  console.log("All places count:", allPlaces ? allPlaces.length : 0);

  if (currentListings) {
    console.log("Sample location data:");
    currentListings.slice(0, 3).forEach((place, index) => {
      console.log(`${index + 1}. ${place.name}:`, place.coordinates);
    });
  }

  // Show notification with status
  const status =
    typeof L !== "undefined"
      ? "Leaflet map loaded successfully!"
      : "Leaflet library not loaded";
  showNotification(status, typeof L !== "undefined" ? "success" : "error");

  // Try to update markers manually
  if (map && currentListings) {
    console.log("Attempting to update markers manually...");
    updateMapMarkers();
  }
}

// Test function to create a simple marker
function createTestMarker() {
  if (!map) {
    console.error("Map not available for test marker");
    return;
  }

  console.log("Creating test marker...");

  // Create a simple default marker
  const testMarker = L.marker([53.8167, -3.05], {
    title: "Test Marker - Blackpool Center",
  }).addTo(map);

  testMarker.bindPopup("This is a test marker at Blackpool center").openPopup();

  console.log("Test marker created successfully");
  showNotification("Test marker created at Blackpool center", "success");
}

// Manual marker update function
function forceUpdateMarkers() {
  console.log("Force updating markers...");
  if (map) {
    updateMapMarkers();
  } else {
    console.error("Map not available for marker update");
  }
}

// Handle accessibility filter clicks
function handleAccessibilityFilter(filterType) {
  const filter = document.querySelector(`[data-filter="${filterType}"]`);

  if (activeFilters.has(filterType)) {
    // Remove filter
    activeFilters.delete(filterType);
    filter.classList.remove("active");
  } else {
    // Add filter
    activeFilters.add(filterType);
    filter.classList.add("active");
  }

  // Apply filters
  let filteredListings = [...allPlaces];

  // Apply category filter
  if (currentCategory !== "all") {
    filteredListings = filteredListings.filter(
      (listing) => listing.type === currentCategory
    );
  }

  // Apply accessibility filters
  if (activeFilters.size > 0) {
    filteredListings = filteredListings.filter((listing) => {
      return Array.from(activeFilters).every((filter) => {
        const searchableText = listing.features.join(" ").toLowerCase();
        return searchableText.includes(filter);
      });
    });
  }

  currentListings = filteredListings;
  renderListings(currentListings);
  updateResultsCount();

  // Scroll to places section if there are results
  if (currentListings.length > 0) {
    scrollToPlacesSection();
  }

  updateMapMarkers();

  // Announce to screen readers
  const resultCount = currentListings.length;
  if (resultCount === 0) {
    announceToScreenReader(
      "No places found with selected accessibility features"
    );
  } else if (resultCount === 1) {
    announceToScreenReader(
      "1 place found with selected accessibility features"
    );
  } else {
    announceToScreenReader(
      `${resultCount} places found with selected accessibility features`
    );
  }
}
