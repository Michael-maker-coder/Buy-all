document.addEventListener('DOMContentLoaded', function () {
  // === Logo Switching ===
  const logo1 = document.getElementById('logo1');
  const logo2 = document.getElementById('logo2');
  let isLogo1Active = true;

  setInterval(() => {
    if (isLogo1Active) {
      logo1.classList.remove('active-logo');
      logo2.classList.add('active-logo');
    } else {
      logo2.classList.remove('active-logo');
      logo1.classList.add('active-logo');
    }
    isLogo1Active = !isLogo1Active;
  }, 5000);

  // === Hero Section Background Slideshow ===
  const heroSection = document.querySelector('.hero');
const images = [
  'images/hero1.png',
  'images/hero2.png',
  'images/hero3.png',
  'images/hero4.png',
  'images/hero5.png',
  'images/hero6.png',
  'images/hero7.png',
  'images/hero8.png'
];

images.forEach(src => {
  const img = new Image();
  img.src = src;
});

if (heroSection && images.length > 0) {
  let currentIndex = 0;

  heroSection.style.backgroundImage = `url('${images[currentIndex]}')`;

  function changeBackground() {
    currentIndex = (currentIndex + 1) % images.length;
    heroSection.style.backgroundImage = `url('${images[currentIndex]}')`;
    heroSection.classList.add('fade');
    setTimeout(() => heroSection.classList.remove('fade'), 1000);
  }

  if (images.length > 1) {
    setInterval(changeBackground, 5000);
  }
}

  // === Favicon Alternating ===
  const favicon = document.getElementById('favicon');
  let isLogo1Favicon = true;

  setInterval(() => {
    if (favicon) {
      favicon.href = isLogo1Favicon ? 'images/flogo1.png' : 'images/flogo2.png';
      isLogo1Favicon = !isLogo1Favicon;
    }
  }, 3000);
});

const categoryBackgrounds = {
  foodCard: ['images/food1.png','images/food2.png','images/food3.png'],
  clothesCard: ['images/clothing1.png', 'images/clothing2.png', 'images/clothing3.png', 'images/clothing4.png', 'images/clothing5.png', 'images/clothing6.png', 'images/clothing7.png'],
  carsCard: ['images/cars1.png', 'images/cars2.png','images/cars3.png', 'images/cars4.png'],
  propertyCard: ['images/property1.png', 'images/property2.png','images/property3.png'],
  furnitureCard: ['images/furniture1.png', 'images/furniture2.png', 'images/furniture3.png'],
  electronicsCard: ['images/electronics1.png', 'images/electronics2.png', 'images/electronics3.png', 'images/electronics4.png', 'images/electronics5.png'],
  wholesaleCard: ['images/wholesale1.png', 'images/wholesale2.png','images/wholesale3.png'],
  ticketsCard: ['images/tickets1.png', 'images/tickets2.png', 'images/tickets3.png', 'images/tickets4.png', 'images/tickets5.png'],
  booksCard: ['images/books1.png', 'images/books2.png', 'images/books3.png'],
};

Object.values(categoryBackgrounds).flat().forEach(src => {
  const img = new Image();
  img.src = src;
});

Object.keys(categoryBackgrounds).forEach(cardId => {
  const card = document.getElementById(cardId);
  if (card) {
    let index = 0;

    // Set first image immediately
    card.style.backgroundImage = `url('${categoryBackgrounds[cardId][index]}')`;

    // Change every 5 seconds
    setInterval(() => {
      index = (index + 1) % categoryBackgrounds[cardId].length;
      card.style.backgroundImage = `url('${categoryBackgrounds[cardId][index]}')`;
    }, 5000);
  }
});


document.addEventListener("DOMContentLoaded", function () {
  const categoryBackgrounds = {
    groceriesCard: ['images/grocery2.png', 'images/grocery1.png'],
    fastfoodCard: ['images/restaurants1.png', 'images/restaurants2.png'],
    deliveryCard: ['images/delivery.png'],
    organicCard: ['images/organic1.png', 'images/organic2.png'],
    casualCard: ['images/clothes1.png', 'images/clothes2.png'],
    luxuryCard: ['images/luxury1.png', 'images/luxury2.png'],
    formalCard: ['images/formal1.png', 'images/formal2.png'],
    traditionalCard: ['images/traditional1.png', 'images/traditional2.png'],
    allinoneClothesCard: ['images/allclothes1.png', 'images/allclothes2.png'],
    dealershipCard: ['images/dealer1.png', 'images/dealer2.png'],
    bodypartsCard: ['images/bodyparts1.png', 'images/bodyparts2.png'],
    insuranceCard: ['images/insurance1.png', 'images/insurance2.png'],
    hireCard: ['images/hire1.png', 'images/hire2.png'],
    realestateCard: ['images/real1.png', 'images/real2.png','images/real3.png'],
    affordableCard: ['images/affordable1.png', 'images/affordable2.png'],
    staysCard: ['images/stays1.png', 'images/stays2.png'],
    propertyInsuranceCard: ['images/insurance1.png', 'images/insurance2.png'],
    homeFurnitureCard: ['images/home1.png', 'images/home2.png'],
    officeFurnitureCard: ['images/office1.png', 'images/office2.png'],
    outdoorFurnitureCard: ['images/outdoor1.png', 'images/outdoor2.png'],
    affordableFurnitureCard: ['images/affordablefurn1.png', 'images/affordablefurn2.png'],
    luxuryFurnitureCard: ['images/luxuryfurn1.png', 'images/luxuryfurn2.png'],
    allInOneFurnitureCard: ['images/allfurn1.png', 'images/allfurn2.png'],
    wholesaleGeneralCard: ['images/wholesalegeneral1.png','images/wholesalegeneral2.png'],
    wholesaleFashionCard: ['images/wholefashion.png'],
    wholesaleSuppliesCard: ['images/wholesalesupplies.png'],
    educationCard: ['images/academic1.png', 'images/academic2.png'],
    fictionCard: ['images/fiction1.png'],
    childrenCard: ['images/child1.png', 'images/child2.png'],
    religiousCard: ['images/religion1.png', 'images/religion2.png'],
    allinoneBooksCard: ['images/allbooks1.png', 'images/allbooks2.png'],
    busTicketsCard: ['images/bus1.png', 'images/bus2.png', 'images/bus3.png'],
    flightTicketsCard: ['images/flights1.png', 'images/flights2.png', 'images/flights3.png'],
    trainTicketsCard: ['images/train1.png'],
    movieTicketsCard: ['images/movies1.png','images/movies2.png'],
    concertsCard: ['images/concerts1.png', 'images/concerts2.png'],
    theatreArtsCard: ['images/theatre1.png', 'images/theatre2.png'], 
    sportsTicketsCard: ['images/sports1.png', 'images/sports2.png'],
    attractionsCard: ['images/attractions1.png', 'images/attractions2.png'],
    ticketsAllInOneCard: ['images/alltickets1.png', 'images/alltickets2.png'],
    phonesCard: ['images/phones1.png', 'images/phones2.png'],
    computersCard: ['images/computers1.png', 'images/computers2.png'],
    tvCard: ['images/tv1.png', 'images/tv2.png'],
    appliancesCard: ['images/appliances1.png', 'images/appliances2.png'],
    gamingCard: ['images/gaming1.png', 'images/gaming2.png'], 
    allElectroCard: ['images/allelectro1.png', 'images/allelectro2.png'],
  };

  for (const [id, images] of Object.entries(categoryBackgrounds)) {
    const card = document.getElementById(id);
    if (card && images.length) {
      let index = 0;
      card.style.backgroundImage = `url('${images[index]}')`;
      setInterval(() => {
        index = (index + 1) % images.length;
        card.style.backgroundImage = `url('${images[index]}')`;
      }, 3000);
    }
  }
});

/* ==== SEARCH PAGE LOGIC ==== */
    document.addEventListener("DOMContentLoaded", () => {
    const searchInput = document.getElementById("mainSearch");
    const topSearches = document.getElementById("topSearches");
    const discoveriesContainer = document.getElementById("discoveriesContainer");

    // Show top searches on focus
    searchInput.addEventListener("focus", () => {
        topSearches.classList.remove("hidden");
        discoveriesContainer.style.marginTop = "10px";
    });

    searchInput.addEventListener("blur", () => {
        setTimeout(() => {
            topSearches.classList.add("hidden");
            discoveriesContainer.style.marginTop = "0";
        }, 200);
    });

    // Horizontal scroll with arrows
    document.querySelectorAll(".scroll-container").forEach(container => {
        const row = container.querySelector(".logo-row");
        const btnLeft = container.querySelector(".scroll-btn.left");
        const btnRight = container.querySelector(".scroll-btn.right");

        const updateButtons = () => {
            btnLeft.classList.toggle("hidden", row.scrollLeft <= 0);
            btnRight.classList.toggle("hidden", row.scrollLeft >= row.scrollWidth - row.clientWidth - 5);
        };

        btnLeft.addEventListener("click", () => {
            row.scrollBy({ left: -200, behavior: "smooth" });
        });
        btnRight.addEventListener("click", () => {
            row.scrollBy({ left: 200, behavior: "smooth" });
        });

        row.addEventListener("scroll", updateButtons);
        updateButtons();
    });

    // Fade-in effect
    const fadeItems = document.querySelectorAll(".fade-in");
    const fadeObserver = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
            }
        });
    }, { threshold: 0.1 });

    fadeItems.forEach(item => fadeObserver.observe(item));
});


// ---------- Rasa chat integration ----------
const RASA_URL = "http://localhost:5005/webhooks/rest/webhook"; // adjust if different host/port
const aiButton = document.getElementById("aiButton");
const aiPanel = document.getElementById("aiPanel");
const closeAiPanel = document.getElementById("closeAiPanel");
const chatBody = document.getElementById("chatBody");
const userInput = document.getElementById("userInput");
const sendBtn = document.getElementById("sendBtn");
const micBtn = document.getElementById("micBtn");

// open/close panel
aiButton?.addEventListener("click", () => {
  aiPanel.style.right = "0";
  // initial greeting only once when opening
  if (!aiPanel.dataset.greeted) {
    addMessage("Hi, welcome to Buy-all! How can I help you?", "ai");
    aiPanel.dataset.greeted = "1";
  }
  userInput.focus();
});
closeAiPanel?.addEventListener("click", () => {
  aiPanel.style.right = "-420px";
  // optional: keep messages or clear:
  // chatBody.innerHTML = "";
});

// send handlers
sendBtn?.addEventListener("click", () => submitUserMessage());
userInput?.addEventListener("keypress", (e) => { if (e.key === "Enter") submitUserMessage(); });

async function submitUserMessage() {
  const text = userInput.value.trim();
  if (!text) return;
  addMessage(text, "user");
  userInput.value = "";
  userInput.disabled = true;
  sendBtn.disabled = true;

  const senderId = "web_user_" + (new Date().getTime()); // unique per message or reuse a session ID
  addTyping(); // show typing indicator

  try {
    const resp = await sendToRasa(text, senderId);
    removeTyping();
    userInput.disabled = false;
    sendBtn.disabled = false;
    handleRasaResponses(resp);
  } catch (err) {
    removeTyping();
    userInput.disabled = false;
    sendBtn.disabled = false;
    console.error("Rasa error", err);
    addMessage("Sorry, something went wrong. Try again later.", "ai");
  }
}

// call Rasa REST webhook
async function sendToRasa(messageText, sender="web_user") {
  const body = {
    sender,
    message: messageText,
    // optional metadata: page where they clicked the AI banner
    metadata: { page: window.location.pathname }
  };
  const res = await fetch(RASA_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body)
  });
  if (!res.ok) throw new Error("Network response was not ok: " + res.status);
  return await res.json(); // returns an array of messages from Rasa
}

// parse and render Rasa replies (array)
function handleRasaResponses(messages) {
  // messages is an array like:
  // [{ "recipient_id":"user", "text":"some text" }, {"recipient_id":"...","custom":{...}}]
  messages.forEach(msg => {
    if (msg.text) {
      addMessage(msg.text, "ai");
    }
    // Rasa custom payloads (your action might send stores)
    if (msg.custom) {
      // Example: custom.stores => array of {name, url, category, tags}
      if (msg.custom.stores) renderStores(msg.custom.stores);
      // handle other custom keys (buttons, images) if your actions send them
      if (msg.custom.buttons) renderButtons(msg.custom.buttons);
    }
    // Rasa can also return "buttons" or "image" fields
    if (msg.buttons) renderButtons(msg.buttons);
    if (msg.image) renderImage(msg.image);
  });
  chatBody.scrollTop = chatBody.scrollHeight;
}

// ---------- UI helper functions ----------
function addMessage(text, who="ai") {
  const el = document.createElement("div");
  el.className = `message ${who === "ai" ? "ai" : "user"}`;
  el.textContent = text;
  chatBody.appendChild(el);
  chatBody.scrollTop = chatBody.scrollHeight;
}

let typingEl = null;
function addTyping() {
  if (typingEl) return;
  typingEl = document.createElement("div");
  typingEl.className = "message ai typing";
  typingEl.innerHTML = `<div class="dots"><span></span><span></span><span></span></div>`;
  chatBody.appendChild(typingEl);
  chatBody.scrollTop = chatBody.scrollHeight;
}
function removeTyping() {
  if (typingEl && typingEl.parentNode) typingEl.parentNode.removeChild(typingEl);
  typingEl = null;
}

// Render store cards (custom payload)
function renderStores(stores) {
  const container = document.createElement("div");
  container.className = "store-cards";
  stores.forEach(s => {
    const a = document.createElement("a");
    a.href = s.url || "#";
    a.target = "_blank";
    a.rel = "noopener noreferrer";
    a.className = "store-card";
    a.innerHTML = `
      <div class="store-card-inner">
        <div class="store-name">${escapeHtml(s.name || "Store")}</div>
        <div class="store-meta">${escapeHtml((s.category||"") + (s.tags? " • " + s.tags.join(", "):""))}</div>
      </div>`;
    container.appendChild(a);
  });
  chatBody.appendChild(container);
  chatBody.scrollTop = chatBody.scrollHeight;
}

// Render buttons (quick replies)
function renderButtons(buttons=[]) {
  const bar = document.createElement("div");
  bar.className = "quick-replies";
  buttons.forEach(b => {
    const btn = document.createElement("button");
    btn.className = "quick-reply-btn";
    btn.textContent = b.title || b.payload || b;
    btn.addEventListener("click", () => {
      addMessage(btn.textContent, "user");
      // if payload exists, send payload to rasa; otherwise text
      submitUserTextFromQuickReply(b.payload || btn.textContent);
    });
    bar.appendChild(btn);
  });
  chatBody.appendChild(bar);
  chatBody.scrollTop = chatBody.scrollHeight;
}

function submitUserTextFromQuickReply(text) {
  userInput.value = text;
  submitUserMessage();
}

function renderImage(url) {
  const img = document.createElement("img");
  img.src = url;
  img.className = "rasa-image";
  chatBody.appendChild(img);
  chatBody.scrollTop = chatBody.scrollHeight;
}

function escapeHtml(unsafe) {
  if (typeof unsafe !== "string") return "";
  return unsafe.replace(/[&<>"']/g, m => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',      // Add this line
    '"': '&quot;',
    "'": '&#039;'
  }[m]));
}

// basic speech-to-text (Chrome)
if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
  const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  const rec = new SpeechRecognition();
  rec.lang = 'en-US';
  rec.interimResults = false;
  rec.onresult = (e) => {
    userInput.value = e.results[0][0].transcript;
    submitUserMessage();
  };
  micBtn?.addEventListener('click', () => {
    try { rec.start(); } catch(e) { console.warn(e); }
  });
} else {
  micBtn?.addEventListener('click', () => {
    alert('Speech recognition not supported in this browser.');
  });
}

// --- CONFIG ---
const API_BASE = "http://127.0.0.1:8000";

// --- SEARCH EXAMPLE ---
async function buyAllSearch(query, category = "", record = true) {
  const url = new URL(API_BASE + "/api/search");
  url.searchParams.set("q", query);
  if (category) url.searchParams.set("category", category);
  url.searchParams.set("record", record ? "1" : "0");

  const res = await fetch(url);
  const data = await res.json();
  // TODO: render data.results into your UI grid
  return data;
}

// --- TOP SEARCHES (for your Search page UI) ---
async function fetchTopSearches() {
  const res = await fetch(API_BASE + "/api/top-searches");
  return await res.json();
}

// --- FAVORITES ---
async function addFavorite(storeId, user="guest") {
  const res = await fetch(API_BASE + "/api/favorites/add", {
    method: "POST",
    headers: {"Content-Type":"application/json"},
    body: JSON.stringify({store_id: storeId, user})
  });
  return await res.json();
}

async function listFavorites(user="guest") {
  const res = await fetch(API_BASE + `/api/favorites?user=${encodeURIComponent(user)}`);
  return await res.json();
}

// --- CHAT (Rasa relay) ---
async function sendToAI(message, sender="guest") {
  const res = await fetch(API_BASE + "/api/chat", {
    method: "POST",
    headers: {"Content-Type":"application/json"},
    body: JSON.stringify({message, sender})
  });
  return await res.json();
}

// on Send button:
const input = document.querySelector("#ai-input");
const text = input.value.trim();
if (text) {
  // render user bubble right…
  sendToAI(text).then(resp => {
    if (resp.ok) {
      (resp.messages || []).forEach(m => {
        if (m.text) {
          // render bot bubble left with m.text
        }
      });
    } else {
      // render error bubble
    }
  });
}

