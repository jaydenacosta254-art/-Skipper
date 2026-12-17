// Master list of games for the website
// 1. MASTER GAMES LIST (Only add new games right here!)
//Example of what to put for a new game: { name: "Game Name", url: "https://gameurl.com", image: "https://gameimage.com" },
const masterGamesList = [
    { name: "Chicken Royale", url: "https://jaydenacosta254-art.github.io/Skipper/classroom/index.html", image: "https://chickenroyalegame.com/images/chicken-royale-hero.webp" },
    { name: "Web Dashers", url: "https://web-dashers.github.io/", image: "https://avatars.githubusercontent.com/u/273732217?s=280&v=4" },
    { name: "Poly Track", url: "https://cdn.thepolytrack.com/polytrack/0.6.3/index.html", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTyUCHrTAEhtvClfUb-sQGWBLGmdcQTCbFKKjdz56lwjlkNJkw9iJbi6MA&s=10" },
    { name: "Poxel.io", url: "https://poxel.io/", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS7t-bY0rEjLCBY3byctgK4VoYOx-TrhJD6W45p99mBYw&s=10" },
    { name: "Retro Bowl", url: "https://retro-bowl-six.vercel.app", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT3RmSjzJOn5RlRpnrh7Iq0sUZsMCLrCj2kCheq1ZVdww&s" },
    { name: "Wacky Flip", url: "https://game.azgame.io/wacky-flip/", image: "https://wacky-flip.io/data/image/wacky-flip.png" },
    { name: "Shell Shockers", url: "https://mathlete.pages.dev", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRyK8_Jlb56iBIOCcZ0hgtyzz3JncKjsfZNQM68GR3ND6Dg1N3ce1Jv4rQI4T2v8SsEYEEnBlcO-uUGGaB52Q5hisiJTzS_nlH9USIE9g&s=10" },
    { name: "Escape Road", url: "https://d1wnrmoe2jrw0g.cloudfront.net/html/escape_car/index.html", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSySzgjwAIlHNzeP5IWzOF3FDr6KdN1C57q9ZcKTCB9zg&s" },
    { name: "Crossy Road", url: "https://tataedu23.github.io/g20/class-402/", image: "https://img.poki-cdn.com/cdn-cgi/image/q=78,scq=50,width=314,height=314,fit=cover,f=auto/76fc1b000203faf71b77a75b10022142/crossy-road-logo.png" },
    { name: "Eaglercraft 1.5.2", url: "https://gnhustgames.org/eaglercraft-source/", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTGoaDk2SSBvjkwZErZeLoL3nub24VJWT9hrmrMRIEo4A&s=10" },
    { name: "Doom", url: "https://dosdeck.com/game/doom", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQqO_MS3eZB1W2YWSqLN7lewya9rCK23uwLqgc9MeN8_I8NNSzoeCvzEQxORemhFXS7zhJVngcmeQqCIfgWne82Y-h-gzrGnQxUnm9ChqKWfMIEcfo&s&ec=122259001" },
    { name: "Drive Mad", url: "https://szhong.4399.com/4399swf//upload_swf/ftp40/liuxinyu/20220928/1/index.html", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRl3ot-MlP_7m7yXX4E5EvKVZhveXDiyOgP-QTY_6CDlg&s=10"},
    { name: "Google Snake", url: "https://freeonlinegames.github.io/google-snake.html", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRvls9jzCl8WyHHtC87oSvULLnyKpspfNxROQ9d_lleNdv4rihlzifHMw5u&s=10" },
    { name: "Bit Life", url: "https://ubg365.github.io/bitlife-life-simulator/play.html", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTfSn3HaqMyZdWnYoqqOrnQGnQ_6aswcdpy6ok1-9WCkw&s=10" },
    { name: "Deltarune", url: "https://mollomm1.github.io/test/", image: "https://deltarune.com/assets/images/key-art.gif" },
    { name: "Undertale", url: "https://jcw87.github.io/c2-sans-fight/", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQBYPQpPEJU8-N0ZMZSpWuLj4MM7MTvIQj_NU0fQgjNLw&s=10" },
    { name: "Rooftop Snipers", url: "https://jasongamesdev.github.io/rooftop-snipers/", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSqt9pcXZChvmkzsSYoICD4efSdBWCE-sgr_ZV_QJ3C1A&s=10" },
    { name: "Ragdoll Hit", url: "https://jasongamesdev.github.io/ragdoll-hit/", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSWT6el1UZ5J7KyAWqVy1GGtxZhaxgNYfREVx-nZM6oxg&s=10" },
    { name: "Infinite Craft", url: "https://infinite-craft.org/infinite-craft/", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTU3tfEc8_wzwHrcuKtP9Dl1OLTzlcN1-IE6Y0aHYe36A&s" },
    { name: "Rocket Goal", url: "https://rocketgoal.io/", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQrVLNE9tPWzfFcWfsBsJ0cFTmjr_eHChqOwREN9RBM3Q&s" },
    { name: "Boxity.io", url: "https://bloxity.io/mini?czyExpClientOptable4=enabled&czyExpClientAdsDummyAA50=disabled&czyExpClientLiveIntent=enabled&czyExpClientAmazonBidRoute_2=prebid&czyExpClientBidBasedPriceFloor_CZY_21335=highest&czyExpClientAdsHolidayMode_CZY_21360=enabled&czyExpClientAdmiral_2=disabled&czyExpClientAdXFloor_1_CZY_20844=1.2&czyExpClientAutoRefreshIngameBanners=enabled&czyExpClientVerticalVideoSize_CZY_22165=disabled&czyExpClientMoreInGameBannerSizes_CZY_17692=enabled&czyExpClientBannerMinTimeInView_CZY_22047=enabled&czyExpClientGoogleH5Us_CZY_22096=enabled&czyExpClientGoogleH5IosSafari_CZY_22096=disabled&czyExpDisableInterstitialsFirst12h_CZY_18471=disabled&czyExpClientArtworkAbTesting_CZY_20701=enabled&czyExpModelApiTraffic_CZY_21907=enabled&czyExpClientDomainProbe_CZY_21425=enabled&czyExpClientInAppPurchaseAlternativeBillingAndroidValidToken=disabled&czyExpClientFrameGateAndroid=disabled&czyExpClientHappyTimeFullscreen_CZY_21067=enabled&czyExpClientConfirmLeaveGame=enabled&czyExpClientLbRankProgress_CZY_21923=enabled&czyExpClientInAppPurchaseWithGoogleBillingViaLegacyInterception=enabled&czyExpIncreasedLeaderboardProminance=enabled&czyExpClientModel=V10_history_v9_1w_C&czyExpClientModelRecommended=V10_history_v9_1w_C&czyExpClientModelGamePage=knn_v5_expl_cpu_fallback&czyExpClientInAppPurchaseAlternativeBillingAndroid=enabled&czyExpClientInAppPurchaseAlternativeBillingIOSUS=enabled", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS9Sgv5CiudPcTw6Yqgl6OtzkY2dpc1etaPLadBYsR3jUnCI1SJfVAK1jgM8NoK_MvyzPW_A5XXlaeO4TwSSwI-7DalTWcm3vTHjA0EVwb3hA&s=10" },
    { name: "Baseball Bros", url: "https://nealfun.app/game/baseball-bros/", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRO3ZdWfvO3teCcROxj6i47B9lc0N2mrVdD0kGa1Q6_uw&s=10" },
    { name: "Basketball random", url: "https://coolgamesfree.org/game/basket-random/index.html", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSmh4UmZ9P_27W4q5TP71tSuhAWEuOvSS1QTxMLU0g3XQ&s=10" },
    { name: "FNAF", url: "https://fivenightsatfreddysgame.io/play/five-nights-at-freddys/", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR-6xfv4ooIaiMEUm8MMVmAqOCwklQMA_QyhHSd1md9HRVSDCKpPek13Xqn&s=10"},
    { name: "Hotline Miami", url: "https://gnhustgames.org/class-72/hotline-miami/", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR1TfsEuezPJ5CCZeJZfJd5ItpwJ3EAcjSuW0wA7-U6XQ&s=10" },
    { name: "Ducklife 1", url: "https://www.hoodamath.com/mobile/games/duck-life/game.html", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQngyOzsNlEGSRwuQjWOlw8KoWP9VZDAovN-r2yvZ5jSQ&s=10" },
    { name: "Ducklife 2", url: "https://www.onlinegames.io/games/2024/wix/duck-life-2/index.html", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSsw3UUvTqXICx8HoLjaWrMtm6ZkgL39XYc5AAoNsDx9Q&s=10" },
    { name: "Ducklife 3", url: "https://www.hoodamath.com/mobile/games/duck-life-3-evolution/game.html?nocheckorient=1", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTBM5fEGiVxRqbyLi5UDkfNH7CLmJip3nk7GyuVyi_KqQ&s=10" },
    { name: "Ducklife 4", url: "https://www.onlinegames.io/games/2024/wix/duck-life-4/index.html", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTmyVOQ7creLS2J_KKE9Lw-V78SCbnC9Iu3izcc68ZqSQ&s=10" },
    { name: "Thorns and Balloons", url: "https://thornandballoons.com/game/index.html", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRhdwbx7XD7xvoLH5BOjUdupv3Jugk4Lfn1uJwG6ZBLIw&s=10" },
    { name: "Geo Guessr", url: "https://openguessr.com/", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTgFSTYb03pN53rHa5JZSN95ZduADWusSLeyn7VNwv79w&s=10" },
    { name: "Bendy and the Ink Machine", url: "https://gnhustgames.org/class-70/bendy/", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQV43ZA_MLr4Yf1X-XhBSqD0s5oPInVrkQYWNFT5khFKZgKCrzF8CD_dgVhihbXyehh2MNleIeyK_vG2GEGpGpfo7NG14-9yn7EbwNzZw&s=10" },
    
];



// 2. Automatically build the upgraded Top Navigation Bar on EVERY page
const navbar = document.querySelector('.arcade-navbar');
if (navbar) {
    // Keep your existing brand link ("Skipper's Arcade" or "← Back to Hub")
    const brandLink = navbar.querySelector('.nav-brand');

    // Clear the old scrolling bar to rebuild it cleanly
    navbar.innerHTML = '';

    // Left Side: Brand Heading + Suggestions Tab right next to it
    const leftGroup = document.createElement('div');
    leftGroup.className = 'nav-left-group';

    if (brandLink) {
        leftGroup.appendChild(brandLink);
    }

    const suggestLink = document.createElement('a');
    suggestLink.className = 'nav-item suggest-tab';
    suggestLink.textContent = 'Suggestions & Bugs';
    // Keep your Google Form link or 'suggestions.html' here
    suggestLink.href = 'https://forms.gle/96Vhd8dUhSae7YqaA';
    suggestLink.target = '_blank';
    leftGroup.appendChild(suggestLink);
        const romsLink = document.createElement('a');
    romsLink.className = 'nav-item';
    romsLink.textContent = '🕹️ ROMs';
    romsLink.href = 'roms.html';
    leftGroup.appendChild(romsLink);

    navbar.appendChild(leftGroup);

        // Middle: Pill Search Bar with Floating 3-Column Game Grid Dropdown
    const searchWrapper = document.createElement('div');
    searchWrapper.className = 'nav-search-wrapper';
    searchWrapper.innerHTML = `
        <div class="nav-search-pill">
            <img src="search-chicken.png" alt="Search" class="search-icon-img">
            <input type="text" id="arcade-live-search" placeholder="Search games..." autocomplete="off">
        </div>
        <div class="search-results-popup" id="search-results-popup">
            <div class="search-grid" id="search-popup-grid"></div>
            <div class="search-see-all" id="search-see-all">See all results →</div>
        </div>
    `;
    navbar.appendChild(searchWrapper);

    const searchInput = document.getElementById('arcade-live-search');
    const searchPopup = document.getElementById('search-results-popup');
    const searchGrid = document.getElementById('search-popup-grid');
    const seeAllBtn = document.getElementById('search-see-all');

    let showAllMatches = false;

    function renderSearchResults(queryText) {
        const q = queryText.trim().toLowerCase();
        if (!q) {
            searchPopup.classList.remove('active');
            showAllMatches = false;
            return;
        }

        const matches = masterGamesList.filter(g => g.name.toLowerCase().includes(q));
        searchGrid.innerHTML = '';

        if (matches.length === 0) {
            searchGrid.innerHTML = `<div class="no-search-hits">No games found for "${queryText}"</div>`;
            seeAllBtn.style.display = 'none';
        } else {
            // Shows up to 6 cards (2 rows of 3) unless "See all results" is clicked
            const visibleGames = showAllMatches ? matches : matches.slice(0, 6);

            visibleGames.forEach(game => {
                const item = document.createElement('a');
                item.className = 'popup-game-card';
                item.href = `webdashers.html?game=${encodeURIComponent(game.url)}`;
                item.innerHTML = `
                    <img src="${game.image}" alt="${game.name}" class="popup-thumb">
                    <span class="popup-title">${game.name}</span>
                `;
                searchGrid.appendChild(item);
            });

            if (matches.length > 6 && !showAllMatches) {
                seeAllBtn.style.display = 'block';
                seeAllBtn.textContent = `See all results (${matches.length}) →`;
            } else {
                seeAllBtn.style.display = 'none';
            }
        }

        searchPopup.classList.add('active');
    }

    searchInput.addEventListener('input', (e) => {
        showAllMatches = false;
        renderSearchResults(e.target.value);
    });

    searchInput.addEventListener('focus', (e) => {
        if (e.target.value.trim()) {
            searchPopup.classList.add('active');
        }
    });

    seeAllBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        showAllMatches = true;
        renderSearchResults(searchInput.value);
    });

    // Prevents closing when clicking inside the search box or popup
    searchWrapper.addEventListener('click', (e) => {
        e.stopPropagation();
    });

    // Closes the popup when clicking anywhere else on the page
    document.addEventListener('click', () => {
        searchPopup.classList.remove('active');
    });


    // Right Side: Multi-Column "Games" Dropdown Menu
    const dropdownWrapper = document.createElement('div');
    dropdownWrapper.className = 'games-dropdown';

    const dropdownBtn = document.createElement('button');
    dropdownBtn.className = 'dropdown-trigger';
    dropdownBtn.innerHTML = 'Games ▾';

    const dropdownMenu = document.createElement('div');
    dropdownMenu.className = 'dropdown-columns';

    // Fill the dropdown menu with all games from masterGamesList
    masterGamesList.forEach(game => {
        const gameLink = document.createElement('a');
        gameLink.className = 'dropdown-game-item';
        gameLink.textContent = game.name;
        gameLink.href = `webdashers.html?game=${encodeURIComponent(game.url)}`;
        dropdownMenu.appendChild(gameLink);
    });

    // Toggle menu open/closed when clicked
    dropdownBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        dropdownMenu.classList.toggle('show-menu');
    });

    // Close menu automatically when clicking anywhere else on the page
    document.addEventListener('click', () => {
        dropdownMenu.classList.remove('show-menu');
    });

    dropdownWrapper.appendChild(dropdownBtn);
    dropdownWrapper.appendChild(dropdownMenu);
    navbar.appendChild(dropdownWrapper);
}

// 3. EASY UPDATES BAR LIST (Add new updates right at the top!)
// Example on how to add new updates to the siteUpdates array
// Simply add this, "Example update message" to the siteUpdates array
const siteUpdates = [
    "Dec 10: Added a ton of new games (Thank you for the suggestions and keep them coming!)",
    "Dec 4: Added some low budget christmas images..",
    "Dec 4: Added playable ROMs to the ROMs page! (You can now upload your own ROMs or play the ones we have available.)",
    "Dec 3: Added many new games and fixed some bugs, including the ROM page not loading correctly when you load your file.",
    "Dec 3: Added a ROMs page where you can upload your own ROMs",
    "Dec 3: Added a popup on the right where you can see what features are coming next.",
    "Dec 3: A new game has been added it is called Drive Mad.",
    "Dec 2:  I've added the ROM games but you have to upload them.",
    "Dec 1: Added a Christmas background color (PLEASE start reccomending stuff I'm starting to run out of ideas!)",
    "Nov 24: Added a Gta styled loading screen for every game.",
    "Nov 14: Added a easter egg to the search bar aswell (Hint: look closely at the left part of the search bar).",
    "Nov 14: Added new games and upgraded the top Games dropdown menu.",
    "Nov 13: Fixed Fullscreen and Theater Mode scaling on smaller screens.",
    "Nov 12: Improved search bar functionality and added live search results.",
    "Nov 11: Added new features to the search bar and improved user experience.",
    "Nov 10: Added new games and improved overall performance.",
    "Nov 9: Added Chicken Royale as the first game.",
    "Nov 9: Website launch day.",
];

// Automatically creates and displays the Updates Bar below the navbar
const headerEl = document.querySelector('header');
if (headerEl && siteUpdates.length > 0) {
    const updateBar = document.createElement('div');
    updateBar.className = 'updates-bar';

    let currentIndex = 0;

    updateBar.innerHTML = `
        <span class="update-badge">UPDATES</span>
        <span class="update-text" id="update-display">${siteUpdates[0]}</span>
        <button class="update-next-btn" id="next-update-btn" title="Next update">Next ▸</button>
    `;

    // Inserts the bar directly underneath your top navigation bar
    headerEl.insertAdjacentElement('afterend', updateBar);

    const updateTextEl = document.getElementById('update-display');
    const nextBtn = document.getElementById('next-update-btn');

    function showNextUpdate() {
        currentIndex = (currentIndex + 1) % siteUpdates.length;
        updateTextEl.textContent = siteUpdates[currentIndex];
    }

    // Lets visitors click "Next ▸" to cycle through updates manually
    nextBtn.addEventListener('click', showNextUpdate);

    // Automatically cycles to the next update every 6 seconds
    setInterval(showNextUpdate, 6000);
}

// =========================================================
// 4. EASY "COMING SOON" OVERLAY (EDIT THIS ANYTIME!)
// =========================================================
const comingSoonConfig = {
    plannedFeatures: [
        "Go to suggestions tab and put in your ideas and if you want put one of the features I mentioned below so I can implement them!",
        "Tab Cloak & Panic Key button in the navbar",
        "Favorites & Recently Played row on the homepage"
    ]
};

// Automatically builds the floating tab & overlay drawer on every page
(function buildRoadmapOverlay() {
    const triggerBtn = document.createElement('button');
    triggerBtn.className = 'roadmap-tab-btn';
    triggerBtn.innerHTML = 'Next Up';
    document.body.appendChild(triggerBtn);

    const panel = document.createElement('div');
    panel.className = 'roadmap-overlay-panel';
    panel.innerHTML = `
        <div class="roadmap-header">
            <h3>What Might be Coming Next</h3>
            <button class="roadmap-close-btn" id="close-roadmap-btn">×</button>
        </div>
        <ul class="roadmap-list" id="roadmap-items-list"></ul>
    `;
    document.body.appendChild(panel);

    // Fill the planned features list
    const listEl = document.getElementById('roadmap-items-list');
    comingSoonConfig.plannedFeatures.forEach(item => {
        const li = document.createElement('li');
        li.textContent = item;
        listEl.appendChild(li);
    });

    // Open & Close drawer logic
    triggerBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        panel.classList.toggle('open');
    });

    document.getElementById('close-roadmap-btn').addEventListener('click', () => {
        panel.classList.remove('open');
    });

    panel.addEventListener('click', (e) => e.stopPropagation());
    document.addEventListener('click', () => panel.classList.remove('open'));
})();

