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
    { name: "Bit Life (No img yet)", url: "https://ubg365.github.io/bitlife-life-simulator/play.html", image: "https://gameimage.com" },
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
// 4. "COMING SOON" OVERLAY & POLL (EDIT THIS ANYTIME!)
//             This took me a while to do lol..
// =========================================================
const comingSoonConfig = {
    // 1. Edit your upcoming plans list here:
    plannedFeatures: [
        "Ready-to-play Homebrew ROM shelf (Dec 4–5)",
        "Tab Cloak & Panic Key button in the navbar",
        "Favorites & Recently Played row on the homepage"
    ],

    // 2. Makes it so i can edit the Yes/No poll question & ID here:
    // (Tip: Change pollId to "poll-2", "poll-3", etc. whenever you make a new poll so everyone can vote again!)
    pollId: "poll-1",
    pollQuestion: "I was thinking about adding a Tab Cloak & Panic Key next, Yes or No? This will basicly have a overlay of IXL or smth whenever your teacher is looking at goguardian.",
    yesLabel: "Yes",
    noLabel: "No"
};

// Automatically builds the floating tab & overlay drawer on every page
(function buildRoadmapOverlay() {
    // Floating trigger tab pinned to the right edge of the screen
    const triggerBtn = document.createElement('button');
    triggerBtn.className = 'roadmap-tab-btn';
    triggerBtn.innerHTML = 'Next Up';
    document.body.appendChild(triggerBtn);

    // Overlay panel that slides over everything on the right
    const panel = document.createElement('div');
    panel.className = 'roadmap-overlay-panel';
    panel.innerHTML = `
        <div class="roadmap-header">
            <h3>🚀 What's Coming Next</h3>
            <button class="roadmap-close-btn" id="close-roadmap-btn">×</button>
        </div>
        <ul class="roadmap-list" id="roadmap-items-list"></ul>
        <div class="roadmap-poll-box">
            <div class="poll-tag">📊 COMMUNITY POLL</div>
            <p class="poll-question">${comingSoonConfig.pollQuestion}</p>
            <div class="poll-buttons">
                <button class="poll-choice-btn yes" id="poll-yes-btn">${comingSoonConfig.yesLabel}</button>
                <button class="poll-choice-btn no" id="poll-no-btn">${comingSoonConfig.noLabel}</button>
            </div>
            <div class="poll-status" id="poll-status-text"></div>
        </div>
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

    // Yes/No Poll Voting Logic (Saved per pollId in localStorage)
        // Live Yes/No Poll Voting & Percentage Calculator
    const namespace = "skippers-arcade-polls";
    const yesKey = `${comingSoonConfig.pollId}-yes`;
    const noKey = `${comingSoonConfig.pollId}-no`;
    const storageKey = `skipper_vote_${comingSoonConfig.pollId}`;

    const yesBtn = document.getElementById('poll-yes-btn');
    const noBtn = document.getElementById('poll-no-btn');
    const statusText = document.getElementById('poll-status-text');

    let yesCount = 0;
    let noCount = 0;

    function renderPercentages(userChoice) {
        const total = yesCount + noCount;
        const yesPct = total === 0 ? 0 : Math.round((yesCount / total) * 100);
        const noPct = total === 0 ? 0 : 100 - yesPct;

        yesBtn.textContent = `${comingSoonConfig.yesLabel} (${yesPct}%)`;
        noBtn.textContent = `${comingSoonConfig.noLabel} (${noPct}%)`;

        if (userChoice) {
            yesBtn.classList.toggle('selected', userChoice === 'yes');
            noBtn.classList.toggle('selected', userChoice === 'no');
            statusText.textContent = `Total votes: ${total} • You voted ${userChoice.toUpperCase()}`;
        } else {
            statusText.textContent = `Total votes: ${total} • Click to vote!`;
        }
    }

    // Fetch current global counts when the page opens
    async function loadLiveVotes() {
        try {
            const [resYes, resNo] = await Promise.all([
                fetch(`https://counterapi.dev{namespace}/${yesKey}/`),
                fetch(`https://counterapi.dev{namespace}/${noKey}/`)
            ]);
            const dataYes = resYes.ok ? await resYes.json() : { count: 0 };
            const dataNo = resNo.ok ? await resNo.json() : { count: 0 };
            yesCount = dataYes.count || 0;
            noCount = dataNo.count || 0;
        } catch (e) {
            // Falls back gracefully if a school filter blocks external APIs
        }
        renderPercentages(localStorage.getItem(storageKey));
    }

    async function submitVote(choice) {
        if (localStorage.getItem(storageKey)) {
            statusText.textContent = "You already voted on this poll!";
            return;
        }

        localStorage.setItem(storageKey, choice);
        if (choice === 'yes') yesCount++;
        if (choice === 'no') noCount++;
        renderPercentages(choice);

        try {
            const targetKey = choice === 'yes' ? yesKey : noKey;
            await fetch(`https://counterapi.dev{namespace}/${targetKey}/up`);
        } catch (e) {}
    }

    yesBtn.addEventListener('click', () => submitVote('yes'));
    noBtn.addEventListener('click', () => submitVote('no'));

    loadLiveVotes();
})();

// End of the voting poll logic.
    // Check if the visitor already voted on this poll
    updatePollUI(localStorage.getItem(storageKey));

    yesBtn.addEventListener('click', () => {
        localStorage.setItem(storageKey, 'yes');
        updatePollUI('yes');
    });

    noBtn.addEventListener('click', () => {
        localStorage.setItem(storageKey, 'no');
        updatePollUI('no');
    });
})();
