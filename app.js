/**
 * Christmas Celebration Gift App
 * Interactive 30-Day / 30-Gift Christmas Celebration Box
 * Each gift contains a unique positive wish and holiday affirmation.
 */

// 30 Handcrafted Festive Positive Wishes
const CHRISTMAS_WISHES = [
  {
    id: 1,
    title: "The Gift of Inner Peace",
    icon: "🕊️",
    wish: "May a deep, serene peace quiet all your worries this Christmas. In the quiet beauty of the season, may your heart find sweet stillness and comfort.",
    affirmation: "I release stress and invite tranquility, grace, and calmness into my soul.",
    theme: "theme-green"
  },
  {
    id: 2,
    title: "The Gift of Boundless Joy",
    icon: "✨",
    wish: "May your holidays sparkle with infectious laughter, unexpected moments of delight, and a joyful spirit that brightens every room you enter.",
    affirmation: "Joy is my natural state, and I open my arms to all happy surprises.",
    theme: "theme-red"
  },
  {
    id: 3,
    title: "The Gift of Radiant Health",
    icon: "🌱",
    wish: "May vibrant energy, restorative healing, and flourishing wellness fill every cell of your body, granting you strength for wonderful new adventures.",
    affirmation: "My body is strong, my mind is clear, and I nurture my health with love.",
    theme: "theme-gold"
  },
  {
    id: 4,
    title: "The Gift of Warm Belonging",
    icon: "🫂",
    wish: "May you always feel deeply loved, valued, and embraced by kindred spirits who cherish your true self exactly as you are.",
    affirmation: "I am surrounded by meaningful bonds and genuine connection.",
    theme: "theme-rose"
  },
  {
    id: 5,
    title: "The Gift of Bold Dreams",
    icon: "🚀",
    wish: "May this holiday ignite the courage to pursue your highest ambitions. Never doubt the boundless potential waiting to bloom within you.",
    affirmation: "I am capable of extraordinary things and brave enough to follow my dreams.",
    theme: "theme-blue"
  },
  {
    id: 6,
    title: "The Gift of Cozy Comfort",
    icon: "☕",
    wish: "May your winter evenings be wrapped in soft blankets, soothing warm drinks, sweet carols, and the comforting feeling of being right where you belong.",
    affirmation: "I cherish the simple luxuries of rest, warmth, and gentle ease.",
    theme: "theme-purple"
  },
  {
    id: 7,
    title: "The Gift of Unshakable Hope",
    icon: "⭐",
    wish: "Even in moments of uncertainty, may a steady star of optimism illuminate your path, reminding you that brighter dawns are always on their way.",
    affirmation: "Hope is an anchor for my soul; the best of my life is yet to unfold.",
    theme: "theme-gold"
  },
  {
    id: 8,
    title: "The Gift of Loving Kindness",
    icon: "💖",
    wish: "May the tenderness you give to the world return to you magnified a hundredfold, filling your days with kindness, empathy, and goodwill.",
    affirmation: "I share love generously and receive unconditional love with an open heart.",
    theme: "theme-red"
  },
  {
    id: 9,
    title: "The Gift of Grace & Forgiveness",
    icon: "🌸",
    wish: "May you be blessed with the freedom of letting go. May past weights lift from your shoulders, making room for new blessings and peace.",
    affirmation: "I forgive the past, honor my growth, and step forward unburdened.",
    theme: "theme-green"
  },
  {
    id: 10,
    title: "The Gift of Abundant Prosperity",
    icon: "💎",
    wish: "May bountiful opportunities, creative ideas, and prosperity flow effortlessly into your life and career throughout this coming year.",
    affirmation: "I am aligned with the infinite abundance and generosity of life.",
    theme: "theme-gold"
  },
  {
    id: 11,
    title: "The Gift of Childlike Wonder",
    icon: "🎠",
    wish: "May you never lose your curiosity and sparkle. May the holiday lights, snowflakes, and festive magic remind you of how miraculous life truly is.",
    affirmation: "I see wonder and beauty in the everyday moments around me.",
    theme: "theme-blue"
  },
  {
    id: 12,
    title: "The Gift of Resilient Strength",
    icon: "🛡️",
    wish: "May you recognize your own heroic endurance. You have weathered storms and grown wiser; may that strength carry you gracefully anywhere you go.",
    affirmation: "I am stronger than my challenges, resilient in faith, and steadfast.",
    theme: "theme-green"
  },
  {
    id: 13,
    title: "The Gift of Inspiring Wisdom",
    icon: "🦉",
    wish: "May your intuition be sharp and your mind discerning. May you make choices that align with your deepest purpose and bring lasting fulfillment.",
    affirmation: "I trust my inner guidance and choose with clarity and purpose.",
    theme: "theme-purple"
  },
  {
    id: 14,
    title: "The Gift of Serendipity",
    icon: "🍀",
    wish: "May delightful coincidences, fortuitous encounters, and pleasant surprises meet you at every corner this holiday season.",
    affirmation: "Good things are aligning for me right now in expected and unexpected ways.",
    theme: "theme-gold"
  },
  {
    id: 15,
    title: "The Gift of Pure Gratitude",
    icon: "🙏",
    wish: "May your heart brim with thankfulness for both grand triumphs and subtle wonders—a friendly smile, a cozy meal, and life's simple gifts.",
    affirmation: "Gratitude turns what I have into more than enough.",
    theme: "theme-rose"
  },
  {
    id: 16,
    title: "The Gift of Family Harmony",
    icon: "🏡",
    wish: "May your home be a sanctuary of understanding, laughter, mutual respect, and warm gatherings that make lasting memories.",
    affirmation: "I nurture harmony, patience, and compassion within my home and relationships.",
    theme: "theme-green"
  },
  {
    id: 17,
    title: "The Gift of Creative Magic",
    icon: "🎨",
    wish: "May fresh inspiration ignite your imagination. May your unique talents, artistry, and ideas blossom into creations that inspire others.",
    affirmation: "Creativity flows through me freely, joyfully, and without limitation.",
    theme: "theme-purple"
  },
  {
    id: 18,
    title: "The Gift of Gentle Self-Love",
    icon: "🪞",
    wish: "May you celebrate your worth, accept your imperfections, and treat yourself with the same patience and deep compassion you offer to others.",
    affirmation: "I am deserving of love, patience, rest, and all good things.",
    theme: "theme-red"
  },
  {
    id: 19,
    title: "The Gift of Exciting Horizons",
    icon: "🧭",
    wish: "May the year ahead invite you to discover new places, meet inspiring people, and embark on journeys that broaden your perspective and spirit.",
    affirmation: "I look forward to tomorrow with enthusiasm and an adventurous spirit.",
    theme: "theme-blue"
  },
  {
    id: 20,
    title: "The Gift of Gentle Patience",
    icon: "⏳",
    wish: "May you trust the divine timing of your life. Like seeds resting under winter snow, know that beautiful things are preparing to bloom for you.",
    affirmation: "I breathe deeply and trust that everything is unfolding right on time.",
    theme: "theme-gold"
  },
  {
    id: 21,
    title: "The Gift of True Friendship",
    icon: "🤝",
    wish: "May you be blessed with loyal, honest, and uplifting friends who stand beside you in triumphs and offer a steady hand in difficult times.",
    affirmation: "I attract and cherish authentic, loyal, and supportive friendships.",
    theme: "theme-rose"
  },
  {
    id: 22,
    title: "The Gift of Pure Laughter",
    icon: "😄",
    wish: "May hearty chuckles, silly holiday moments, and uninhibited giggles ease your worries and fill your days with sweet lightheartedness.",
    affirmation: "Laughter heals, connects, and brings sunshine into my days.",
    theme: "theme-gold"
  },
  {
    id: 23,
    title: "The Gift of Heartfelt Compassion",
    icon: "🕯️",
    wish: "May you be a beacon of light and empathy for those in need, making our world a softer, warmer, and more welcoming place.",
    affirmation: "My kindness makes a meaningful difference in the lives I touch.",
    theme: "theme-green"
  },
  {
    id: 24,
    title: "The Gift of Financial Freedom",
    icon: "💰",
    wish: "May financial stability, wise management, and worry-free prosperity grant you security, freedom, and the joy of sharing with others.",
    affirmation: "I am blessed with financial security and continuous prosperity.",
    theme: "theme-gold"
  },
  {
    id: 25,
    title: "The Gift of Rejuvenating Rest",
    icon: "🌙",
    wish: "May sweet slumber refresh your mind and restore your body each night, so you awake each morning recharged and brimming with enthusiasm.",
    affirmation: "I give myself permission to rest deeply and replenish my vitality.",
    theme: "theme-blue"
  },
  {
    id: 26,
    title: "The Gift of Unwavering Faith",
    icon: "⚓",
    wish: "May you remain confident that you are held, guided, and loved. Trust that every stepping stone is leading you toward goodness.",
    affirmation: "I walk forward in faith, knowing goodness and mercy follow me.",
    theme: "theme-purple"
  },
  {
    id: 27,
    title: "The Gift of Passionate Purpose",
    icon: "🎯",
    wish: "May your daily work, passions, and creative endeavors fill you with profound meaning, pride, and the knowledge that your presence matters.",
    affirmation: "My life is rich with purpose, and my contribution is unique and precious.",
    theme: "theme-red"
  },
  {
    id: 28,
    title: "The Gift of Golden Memories",
    icon: "📸",
    wish: "May this Christmas season weave golden moments of love and joy that you will cherish and smile upon for many years to come.",
    affirmation: "I am fully present, creating memories of gratitude and love.",
    theme: "theme-gold"
  },
  {
    id: 29,
    title: "The Gift of New Beginnings",
    icon: "🌅",
    wish: "May old doors close gently and grand new gateways swing wide open for you, inaugurating a season of fresh inspiration and triumphs.",
    affirmation: "I welcome new opportunities and celebrate the beauty of starting anew.",
    theme: "theme-rose"
  },
  {
    id: 30,
    title: "The Gift of Everlasting Light",
    icon: "🌟",
    wish: "May the divine light of Christmas illuminate your heart with eternal warmth, everlasting hope, and profound love that never fades.",
    affirmation: "I carry the bright holiday light within me everywhere I go, always.",
    theme: "theme-gold"
  }
];

// A separate shuffled deck keeps the wish maker fresh without changing the 30 gifts.
const RANDOM_CHRISTMAS_WISHES = [
  { icon: "🕯️", text: "May a small Christmas light guide you toward a year filled with clear answers, kind surprises, and peaceful days." },
  { icon: "🎄", text: "May your home feel as bright, welcoming, and joyfully full as a Christmas tree glowing on a winter night." },
  { icon: "🍀", text: "Good fortune is on its way: may the coming weeks bring an opportunity you are perfectly ready to welcome." },
  { icon: "🫶", text: "May the kindness you give this season return to you wrapped in friendship, laughter, and heartfelt care." },
  { icon: "🌟", text: "Wish boldly this Christmas—may your most cherished hope find a new path toward becoming real." },
  { icon: "☕", text: "May your days be warmed by good company, comforting cups, and conversations that make time stand still." },
  { icon: "🔔", text: "May the bells of this season announce happy news and open the door to a beautiful new beginning." },
  { icon: "🕊️", text: "May peace settle in every corner of your heart and leave no room for yesterday's worries." },
  { icon: "🎁", text: "An unexpected gift is hidden in the months ahead—may it arrive as a person, a chance, or a joyful discovery." },
  { icon: "✨", text: "May ordinary moments sparkle for you this Christmas, turning the simplest memories into lifelong treasures." },
  { icon: "🏡", text: "May everyone around your table feel seen, loved, safe, and grateful to belong." },
  { icon: "❄️", text: "May fresh energy find you like clean winter snow, giving every dream a bright and open beginning." },
  { icon: "💌", text: "May a message of love, thanks, or encouragement reach exactly the person who needs it this season." },
  { icon: "🌠", text: "May a wish you once set aside glow brightly again and reveal why it still belongs in your future." },
  { icon: "🍽️", text: "May your table overflow with good food, warm stories, and the kind of laughter that becomes a family legend." },
  { icon: "💪", text: "May you carry the courage of every challenge you have already overcome into a stronger, brighter year." },
  { icon: "🧣", text: "May comfort find you in the small things: soft blankets, familiar songs, and someone saving you a seat." },
  { icon: "🎶", text: "May your coming days have a joyful rhythm, with more reasons to sing than moments to sigh." },
  { icon: "🌙", text: "May your nights be restful, your mornings hopeful, and your path gently lit from one good choice to the next." },
  { icon: "🤝", text: "May a helping hand appear whenever you need one—and may you have many chances to become that hand for someone else." },
  { icon: "🌱", text: "May a patient dream take root now and grow into something far more wonderful than you first imagined." },
  { icon: "🎀", text: "May generosity decorate your year, bringing as much happiness to the gifts you give as to the ones you receive." },
  { icon: "🚀", text: "May this Christmas give you the confidence to take the first brave step toward your next grand adventure." },
  { icon: "💖", text: "May love meet you in familiar faces and surprising places, reminding you that your heart is never alone." },
  { icon: "🍊", text: "May health, sweetness, and good fortune brighten your season and remain with you throughout the new year." },
  { icon: "🧭", text: "May every turn ahead lead you closer to the people, work, and places that make you feel fully alive." },
  { icon: "😄", text: "May you laugh so freely this Christmas that the memory keeps returning whenever the year feels too serious." },
  { icon: "📖", text: "May your next chapter be filled with brave choices, generous characters, and an ending worth celebrating." },
  { icon: "🪄", text: "May a little everyday magic turn one of your current worries into a story of strength and success." },
  { icon: "🌅", text: "May every new morning remind you that beginnings are always possible and your best days are still unwritten." },
  { icon: "🕊️", text: "May old burdens grow lighter and meaningful peace become your most treasured gift this year." },
  { icon: "🎉", text: "May the year ahead hold a celebration you did not expect but will remember with a full and grateful heart." },
  { icon: "🪴", text: "May you grow at your own perfect pace, knowing that quiet progress is still powerful progress." },
  { icon: "⭐", text: "May you recognize your own bright spark and share it without hesitation wherever Christmas takes you." },
  { icon: "🤗", text: "May the hugs of this season feel warm enough to carry you through every distant day." },
  { icon: "🧸", text: "May your inner child find wonder in twinkling lights, secret surprises, and the beautiful magic of believing." },
  { icon: "💡", text: "May a fresh idea arrive at exactly the right moment and bring clarity to a question you have been carrying." },
  { icon: "🥧", text: "May sweetness follow your effort, just as a golden slice of banitsa reveals the luck waiting inside." },
  { icon: "🔑", text: "May a door that once seemed closed become the doorway to freedom, abundance, and well-earned joy." },
  { icon: "🌈", text: "May hope appear after every storm, along with a colorful reason to keep moving forward." }
];

// App State
let openedGifts = new Set();
let currentModalIndex = 0;
let isAudioPlaying = false;
let audioCtx = null;
let wishDeck = [];
let lastRandomWish = null;
let wishesDrawnThisCycle = 0;
let modalReturnFocus = null;

const STORAGE_KEY = "christmas_celebration_gifts_opened_v1";
const TOTAL_GIFTS = CHRISTMAS_WISHES.length;
const REDUCED_MOTION_QUERY = window.matchMedia("(prefers-reduced-motion: reduce)");

// ==========================================================================
// Initialization
// ==========================================================================
document.addEventListener("DOMContentLoaded", () => {
  loadSavedState();
  initFairyLights();
  initSnowCanvas();
  renderGifts();
  updateProgressUI();
  initWishGenerator();
  setupEventListeners();
});

function shuffleWishes(wishes) {
  const shuffled = [...wishes];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const randomIndex = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[randomIndex]] = [shuffled[randomIndex], shuffled[i]];
  }
  return shuffled;
}

function refillWishDeck() {
  wishDeck = shuffleWishes(RANDOM_CHRISTMAS_WISHES);
  wishesDrawnThisCycle = 0;

  if (wishDeck.length > 1 && wishDeck[0] === lastRandomWish) {
    const swapIndex = 1 + Math.floor(Math.random() * (wishDeck.length - 1));
    [wishDeck[0], wishDeck[swapIndex]] = [wishDeck[swapIndex], wishDeck[0]];
  }
}

function initWishGenerator() {
  refillWishDeck();
  const count = document.getElementById("randomWishNumber");
  if (count) {
    count.textContent = `${RANDOM_CHRISTMAS_WISHES.length} festive wishes in the deck`;
  }
}

function drawRandomWish() {
  if (wishDeck.length === 0) {
    refillWishDeck();
  }

  const selectedWish = wishDeck.shift();
  const wishText = document.getElementById("randomWishText");
  const wishIcon = document.getElementById("randomWishIcon");
  const wishNumber = document.getElementById("randomWishNumber");
  const buttonText = document.getElementById("drawWishBtnText");

  if (!selectedWish || !wishText) return;

  lastRandomWish = selectedWish;
  wishesDrawnThisCycle += 1;
  wishText.textContent = `“${selectedWish.text}”`;
  if (wishIcon) wishIcon.textContent = selectedWish.icon;
  if (wishNumber) {
    wishNumber.textContent = `Wish ${wishesDrawnThisCycle} of ${RANDOM_CHRISTMAS_WISHES.length} this cycle`;
  }
  if (buttonText) buttonText.textContent = "Draw Another Christmas Wish";

  wishText.classList.remove("is-drawing");
  void wishText.offsetWidth;
  wishText.classList.add("is-drawing");
  playSoftChime();
}

// Load state from localStorage
function loadSavedState() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      const arr = JSON.parse(saved);
      if (Array.isArray(arr)) {
        // Ignore malformed entries left by older or manually edited local data.
        const validIds = new Set(CHRISTMAS_WISHES.map((gift) => gift.id));
        openedGifts = new Set(
          arr.filter((id) => Number.isInteger(id) && validIds.has(id))
        );
      }
    }
  } catch (err) {
    console.warn("Storage loading failed:", err);
  }
}

function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify([...openedGifts]));
  } catch (err) {
    console.warn("Storage saving failed:", err);
  }
}

// ==========================================================================
// Fairy Lights Generation
// ==========================================================================
function initFairyLights() {
  const container = document.getElementById("fairyLights");
  if (!container) return;
  const count = Math.min(32, Math.max(16, Math.floor(window.innerWidth / 35)));
  const colors = ["bulb-red", "bulb-green", "bulb-gold", "bulb-blue"];

  container.innerHTML = "";
  for (let i = 0; i < count; i++) {
    const bulb = document.createElement("div");
    bulb.className = `light-strand-bulb ${colors[i % colors.length]}`;
    bulb.style.animationDelay = `${(i * 0.15) % 1.5}s`;
    container.appendChild(bulb);
  }
}

window.addEventListener("resize", () => {
  initFairyLights();
});

// ==========================================================================
// Render 30 Gifts
// ==========================================================================
function renderGifts() {
  const container = document.getElementById("giftsContainer");
  if (!container) return;
  container.innerHTML = "";

  CHRISTMAS_WISHES.forEach((gift, index) => {
    const isOpened = openedGifts.has(gift.id);

    const card = document.createElement("button");
    card.type = "button";
    card.className = `gift-card ${isOpened ? "is-opened" : ""}`;
    card.setAttribute("aria-label", `Gift #${gift.id}: ${gift.title}${isOpened ? " (Opened)" : " (Unopened)"}`);
    card.dataset.id = gift.id;
    card.dataset.index = index;

    card.innerHTML = `
      <span class="gift-number-tag" aria-hidden="true">Day ${gift.id}</span>
      ${isOpened ? '<span class="opened-badge" aria-hidden="true">✓ Unwrapped</span>' : ''}
      <span class="box-wrapper" aria-hidden="true">
        <span class="gift-box-visual ${gift.theme}">
          <span class="box-bow">
            <span class="bow-left"></span>
            <span class="bow-right"></span>
            <span class="bow-center"></span>
          </span>
          <span class="box-lid"></span>
          <span class="ribbon-vertical"></span>
          <span class="ribbon-horizontal"></span>
        </span>
      </span>
      <span class="gift-preview-title" aria-hidden="true">${gift.title}</span>
      <span class="gift-cta" aria-hidden="true">${isOpened ? "Read Wish again ✨" : "Click to Unwrap 🎁"}</span>
    `;

    card.addEventListener("click", () => handleGiftClick(index));

    container.appendChild(card);
  });
}

// Handle opening or re-viewing gift
function handleGiftClick(index) {
  const gift = CHRISTMAS_WISHES[index];
  const isFirstTime = !openedGifts.has(gift.id);

  if (isFirstTime) {
    openedGifts.add(gift.id);
    saveState();
    updateCardElement(index);
    updateProgressUI();
    playChimeSound();
    triggerGiftBurstConfetti();

    // Check if user completed all 30!
    if (openedGifts.size === TOTAL_GIFTS) {
      setTimeout(() => {
        triggerGrandConfetti();
        showToast("🌟 Incredible! You unwrapped all 30 gifts!", "🎉");
      }, 600);
    }
  } else {
    playSoftChime();
  }

  openModal(index);
}

function updateCardElement(index) {
  const container = document.getElementById("giftsContainer");
  if (!container) return;
  const card = container.children[index];
  if (!card) return;

  const gift = CHRISTMAS_WISHES[index];
  card.classList.add("is-opened");
  card.setAttribute("aria-label", `Gift #${gift.id}: ${gift.title} (Opened)`);

  if (!card.querySelector(".opened-badge")) {
    const badge = document.createElement("span");
    badge.className = "opened-badge";
    badge.innerHTML = "✓ Unwrapped";
    card.insertBefore(badge, card.children[1]);
  }

  const cta = card.querySelector(".gift-cta");
  if (cta) cta.textContent = "Read Wish again ✨";
}

function updateProgressUI() {
  const count = openedGifts.size;
  const countEl = document.getElementById("openedCount");
  const progressBar = document.getElementById("progressBar");
  const progressTrack = progressBar?.parentElement;
  const allOpenedBanner = document.getElementById("allOpenedBanner");

  if (countEl) countEl.textContent = count;
  if (progressBar) {
    const percentage = Math.round((count / TOTAL_GIFTS) * 100);
    progressBar.style.width = `${percentage}%`;
  }
  if (progressTrack) {
    progressTrack.setAttribute("aria-valuenow", String(count));
    progressTrack.setAttribute("aria-valuemax", String(TOTAL_GIFTS));
    progressTrack.setAttribute("aria-valuetext", `${count} of ${TOTAL_GIFTS} gifts unwrapped`);
  }

  if (allOpenedBanner) {
    if (count === TOTAL_GIFTS) {
      allOpenedBanner.classList.remove("hidden");
    } else {
      allOpenedBanner.classList.add("hidden");
    }
  }
}

// ==========================================================================
// Modal Wish Display
// ==========================================================================
function openModal(index) {
  currentModalIndex = index;
  const gift = CHRISTMAS_WISHES[index];
  const modal = document.getElementById("wishModal");
  const app = document.querySelector(".app-wrapper");
  const wasHidden = modal.classList.contains("hidden");

  if (wasHidden) {
    modalReturnFocus = document.activeElement;
    // Keep the page beneath an open dialog out of keyboard navigation.
    if (app) app.inert = true;
  }

  document.getElementById("modalGiftNumber").textContent = `Gift #${gift.id} of 30`;
  document.getElementById("modalTitle").textContent = gift.title;
  document.getElementById("modalIcon").textContent = gift.icon;
  document.getElementById("modalWishText").textContent = `“${gift.wish}”`;
  document.getElementById("modalAffirmation").textContent = gift.affirmation;
  document.getElementById("modalNavIndicator").textContent = `${gift.id} / 30`;

  modal.classList.remove("hidden");
  document.body.style.overflow = "hidden";
  if (wasHidden) {
    document.getElementById("modalCloseBtn").focus();
  }
}

function closeModal() {
  const modal = document.getElementById("wishModal");
  const app = document.querySelector(".app-wrapper");
  modal.classList.add("hidden");
  document.body.style.overflow = "";
  if (app) app.inert = false;

  // Return keyboard users to the exact gift control that opened the dialog.
  if (modalReturnFocus instanceof HTMLElement && document.contains(modalReturnFocus)) {
    modalReturnFocus.focus();
  }
  modalReturnFocus = null;
}

function showPrevWish() {
  currentModalIndex = (currentModalIndex - 1 + CHRISTMAS_WISHES.length) % CHRISTMAS_WISHES.length;
  // If moving to an unopened wish, auto unwrap it!
  const targetGift = CHRISTMAS_WISHES[currentModalIndex];
  if (!openedGifts.has(targetGift.id)) {
    openedGifts.add(targetGift.id);
    saveState();
    updateCardElement(currentModalIndex);
    updateProgressUI();
  }
  openModal(currentModalIndex);
  playSoftChime();
}

function showNextWish() {
  currentModalIndex = (currentModalIndex + 1) % CHRISTMAS_WISHES.length;
  // If moving to an unopened wish, auto unwrap it!
  const targetGift = CHRISTMAS_WISHES[currentModalIndex];
  if (!openedGifts.has(targetGift.id)) {
    openedGifts.add(targetGift.id);
    saveState();
    updateCardElement(currentModalIndex);
    updateProgressUI();
  }
  openModal(currentModalIndex);
  playSoftChime();
}

// ==========================================================================
// Surprise Me & Reset
// ==========================================================================
function surpriseMe() {
  // Find unopened gifts
  const unopenedIndices = [];
  CHRISTMAS_WISHES.forEach((g, idx) => {
    if (!openedGifts.has(g.id)) unopenedIndices.push(idx);
  });

  let targetIndex;
  if (unopenedIndices.length > 0) {
    targetIndex = unopenedIndices[Math.floor(Math.random() * unopenedIndices.length)];
  } else {
    // If all are open, pick any random gift
    targetIndex = Math.floor(Math.random() * CHRISTMAS_WISHES.length);
  }

  // Scroll gift into view smoothly
  const container = document.getElementById("giftsContainer");
  if (container && container.children[targetIndex]) {
    container.children[targetIndex].scrollIntoView({
      behavior: REDUCED_MOTION_QUERY.matches ? "auto" : "smooth",
      block: "center"
    });
  }

  const delay = REDUCED_MOTION_QUERY.matches ? 0 : 350;
  setTimeout(() => {
    handleGiftClick(targetIndex);
  }, delay);
}

function resetAllGifts() {
  if (openedGifts.size === 0) {
    showToast("All gifts are already wrapped and waiting for you!", "🎁");
    return;
  }

  if (confirm("Would you like to rewrap all 30 gifts and celebrate from the start?")) {
    openedGifts.clear();
    saveState();
    renderGifts();
    updateProgressUI();
    showToast("All 30 gifts have been wrapped again! Happy unwrapping!", "✨");
  }
}

// ==========================================================================
// Copy Wish
// ==========================================================================
function copyCurrentWish() {
  const gift = CHRISTMAS_WISHES[currentModalIndex];
  const text = `🎄 Christmas Celebration Wish #${gift.id}: ${gift.title}\n\n"${gift.wish}"\n\n✨ Affirmation: ${gift.affirmation}\n\nWishing you a warm, wonderful Christmas season!`;

  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(text).then(() => {
      showToast("Wish copied to clipboard! Share it with loved ones.", "📋");
    }).catch(() => {
      fallbackCopy(text);
    });
  } else {
    fallbackCopy(text);
  }
}

function fallbackCopy(text) {
  const ta = document.createElement("textarea");
  ta.value = text;
  ta.setAttribute("readonly", "");
  ta.style.position = "fixed";
  ta.style.opacity = "0";
  document.body.appendChild(ta);
  ta.select();
  let copied = false;
  try {
    copied = document.execCommand("copy");
  } catch (e) {
    console.warn("Clipboard fallback failed:", e);
  }
  document.body.removeChild(ta);
  showToast(
    copied ? "Wish copied to clipboard!" : "Unable to copy automatically. Please select and copy the wish.",
    copied ? "📋" : "⚠️"
  );
}

function showToast(message, icon = "✨") {
  const toast = document.getElementById("toast");
  const msgEl = document.getElementById("toastMessage");
  const iconEl = document.getElementById("toastIcon");

  if (!toast || !msgEl) return;
  msgEl.textContent = message;
  if (iconEl) iconEl.textContent = icon;

  toast.classList.remove("hidden");

  clearTimeout(toast._timeout);
  toast._timeout = setTimeout(() => {
    toast.classList.add("hidden");
  }, 3200);
}

// ==========================================================================
// Web Audio Synthesizer (Zero External Audio Dependencies)
// ==========================================================================
function getAudioContext() {
  if (!audioCtx) {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (AudioContextClass) {
      audioCtx = new AudioContextClass();
    }
  }
  if (audioCtx && audioCtx.state === "suspended") {
    audioCtx.resume().catch((err) => {
      console.warn("Audio could not be resumed:", err);
    });
  }
  return audioCtx;
}

// Bell chime when opening gifts
function playChimeSound() {
  const ctx = getAudioContext();
  if (!ctx) return;

  const notes = [523.25, 659.25, 783.99, 1046.50]; // C5, E5, G5, C6 (Major triad sparkle)
  notes.forEach((freq, idx) => {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = "sine";
    osc.frequency.setValueAtTime(freq, ctx.currentTime + idx * 0.08);

    gain.gain.setValueAtTime(0, ctx.currentTime + idx * 0.08);
    gain.gain.linearRampToValueAtTime(0.18, ctx.currentTime + idx * 0.08 + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + idx * 0.08 + 0.9);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(ctx.currentTime + idx * 0.08);
    osc.stop(ctx.currentTime + idx * 0.08 + 0.95);
  });
}

// Subtle soft chime for browsing
function playSoftChime() {
  const ctx = getAudioContext();
  if (!ctx) return;

  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = "sine";
  osc.frequency.setValueAtTime(880, ctx.currentTime); // A5

  gain.gain.setValueAtTime(0.08, ctx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.35);

  osc.connect(gain);
  gain.connect(ctx.destination);

  osc.start(ctx.currentTime);
  osc.stop(ctx.currentTime + 0.4);
}

// Festive background melody: "Jingle Bells" Motif looping gently
function toggleMusic() {
  const ctx = getAudioContext();
  if (!ctx) {
    showToast("Audio is not supported by this browser.", "🔇");
    return;
  }

  isAudioPlaying = !isAudioPlaying;
  const soundIcon = document.getElementById("soundIcon");
  const soundText = document.getElementById("soundText");
  const soundButton = document.getElementById("soundToggleBtn");

  if (isAudioPlaying) {
    if (soundIcon) soundIcon.textContent = "🔊";
    if (soundText) soundText.textContent = "Music: On";
    if (soundButton) soundButton.setAttribute("aria-pressed", "true");
    startHolidayMelody();
    showToast("Festive holiday chimes playing 🎶", "🔔");
  } else {
    if (soundIcon) soundIcon.textContent = "🔔";
    if (soundText) soundText.textContent = "Music: Off";
    if (soundButton) soundButton.setAttribute("aria-pressed", "false");
    stopHolidayMelody();
  }
}

// Synthesized melody
const JINGLE_NOTES = [
  // E5, E5, E5, E5, E5, E5, E5, G5, C5, D5, E5
  { f: 659.25, d: 250 },
  { f: 659.25, d: 250 },
  { f: 659.25, d: 500 },
  { f: 659.25, d: 250 },
  { f: 659.25, d: 250 },
  { f: 659.25, d: 500 },
  { f: 659.25, d: 250 },
  { f: 783.99, d: 250 },
  { f: 523.25, d: 350 },
  { f: 587.33, d: 200 },
  { f: 659.25, d: 700 },
  // F5, F5, F5, F5, F5, E5, E5
  { f: 698.46, d: 250 },
  { f: 698.46, d: 250 },
  { f: 698.46, d: 350 },
  { f: 698.46, d: 200 },
  { f: 698.46, d: 250 },
  { f: 659.25, d: 250 },
  { f: 659.25, d: 500 },
  // E5, D5, D5, E5, D5, G5
  { f: 659.25, d: 250 },
  { f: 587.33, d: 250 },
  { f: 587.33, d: 250 },
  { f: 659.25, d: 250 },
  { f: 587.33, d: 500 },
  { f: 783.99, d: 600 }
];

let melodyStep = 0;
let melodyTimer = null;

function playNextMelodyNote() {
  if (!isAudioPlaying) return;
  const ctx = getAudioContext();
  if (!ctx) return;

  const note = JINGLE_NOTES[melodyStep];
  melodyStep = (melodyStep + 1) % JINGLE_NOTES.length;

  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  // Celesta-like tone (sine + gentle overtone)
  osc.type = "sine";
  osc.frequency.setValueAtTime(note.f, ctx.currentTime);

  const durationSec = note.d / 1000;
  gain.gain.setValueAtTime(0, ctx.currentTime);
  gain.gain.linearRampToValueAtTime(0.08, ctx.currentTime + 0.02);
  gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + durationSec);

  osc.connect(gain);
  gain.connect(ctx.destination);

  osc.start(ctx.currentTime);
  osc.stop(ctx.currentTime + durationSec + 0.05);

  melodyTimer = setTimeout(playNextMelodyNote, note.d + 50);
}

function startHolidayMelody() {
  melodyStep = 0;
  playNextMelodyNote();
}

function stopHolidayMelody() {
  if (melodyTimer) clearTimeout(melodyTimer);
  melodyTimer = null;
}

// ==========================================================================
// Canvas Falling Snow Animation
// ==========================================================================
function initSnowCanvas() {
  const canvas = document.getElementById("snow-canvas");
  if (!canvas || REDUCED_MOTION_QUERY.matches) return;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  let width = (canvas.width = window.innerWidth);
  let height = (canvas.height = window.innerHeight);

  window.addEventListener("resize", () => {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  });

  const flakeCount = Math.min(100, Math.floor(width / 14));
  const flakes = [];

  for (let i = 0; i < flakeCount; i++) {
    flakes.push({
      x: Math.random() * width,
      y: Math.random() * height,
      r: Math.random() * 2.8 + 1,
      speedY: Math.random() * 1.2 + 0.6,
      speedX: Math.random() * 0.8 - 0.4,
      opacity: Math.random() * 0.65 + 0.25,
      wobble: Math.random() * Math.PI * 2,
      wobbleSpeed: Math.random() * 0.03 + 0.01
    });
  }

  function renderSnow() {
    ctx.clearRect(0, 0, width, height);

    flakes.forEach((f) => {
      f.wobble += f.wobbleSpeed;
      f.y += f.speedY;
      f.x += Math.sin(f.wobble) * 0.6 + f.speedX;

      if (f.y > height + 5) {
        f.y = -5;
        f.x = Math.random() * width;
      }
      if (f.x > width + 5) f.x = -5;
      if (f.x < -5) f.x = width + 5;

      ctx.beginPath();
      ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(255, 255, 255, ${f.opacity})`;
      ctx.shadowBlur = 4;
      ctx.shadowColor = "rgba(255, 255, 255, 0.8)";
      ctx.fill();
    });

    requestAnimationFrame(renderSnow);
  }

  renderSnow();
}

// ==========================================================================
// Confetti Animation System
// ==========================================================================
let confettiParticles = [];
let confettiAnimationId = null;

function triggerGiftBurstConfetti() {
  if (REDUCED_MOTION_QUERY.matches) return;
  const colors = ["#ffd700", "#ff3355", "#28ea7b", "#ffffff", "#3bb2ff", "#ff80ab"];
  const count = 40;
  const startX = window.innerWidth / 2;
  const startY = window.innerHeight / 2;

  for (let i = 0; i < count; i++) {
    const angle = Math.random() * Math.PI * 2;
    const speed = Math.random() * 8 + 3;
    confettiParticles.push({
      x: startX,
      y: startY,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed - 2,
      size: Math.random() * 8 + 4,
      color: colors[Math.floor(Math.random() * colors.length)],
      alpha: 1,
      decay: Math.random() * 0.025 + 0.015,
      rotation: Math.random() * 360,
      vRot: Math.random() * 10 - 5
    });
  }

  if (!confettiAnimationId) {
    runConfettiLoop();
  }
}

function triggerGrandConfetti() {
  if (REDUCED_MOTION_QUERY.matches) return;
  const colors = ["#ffd700", "#ff3355", "#28ea7b", "#ffffff", "#ffd043", "#e63946"];
  const count = 160;

  for (let i = 0; i < count; i++) {
    confettiParticles.push({
      x: Math.random() * window.innerWidth,
      y: -20,
      vx: Math.random() * 4 - 2,
      vy: Math.random() * 4 + 3,
      size: Math.random() * 10 + 5,
      color: colors[Math.floor(Math.random() * colors.length)],
      alpha: 1,
      decay: Math.random() * 0.01 + 0.005,
      rotation: Math.random() * 360,
      vRot: Math.random() * 8 - 4
    });
  }

  if (!confettiAnimationId) {
    runConfettiLoop();
  }
}

function runConfettiLoop() {
  const canvas = document.getElementById("confetti-canvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;

  function step() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    for (let i = confettiParticles.length - 1; i >= 0; i--) {
      const p = confettiParticles[i];
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.15; // Gravity
      p.rotation += p.vRot;
      p.alpha -= p.decay;

      if (p.alpha <= 0 || p.y > canvas.height + 20) {
        confettiParticles.splice(i, 1);
        continue;
      }

      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate((p.rotation * Math.PI) / 180);
      ctx.fillStyle = p.color;
      ctx.globalAlpha = p.alpha;
      ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.6);
      ctx.restore();
    }

    if (confettiParticles.length > 0) {
      confettiAnimationId = requestAnimationFrame(step);
    } else {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      confettiAnimationId = null;
    }
  }

  confettiAnimationId = requestAnimationFrame(step);
}

// ==========================================================================
// Event Listeners Setup
// ==========================================================================
function setupEventListeners() {
  document.getElementById("drawWishBtn")?.addEventListener("click", drawRandomWish);

  // Modal buttons
  document.getElementById("modalCloseBtn")?.addEventListener("click", closeModal);
  document.getElementById("modalBackdrop")?.addEventListener("click", closeModal);
  document.getElementById("prevWishBtn")?.addEventListener("click", showPrevWish);
  document.getElementById("nextWishBtn")?.addEventListener("click", showNextWish);
  document.getElementById("copyWishBtn")?.addEventListener("click", copyCurrentWish);

  // Toolbar buttons
  document.getElementById("surpriseBtn")?.addEventListener("click", surpriseMe);
  document.getElementById("soundToggleBtn")?.addEventListener("click", toggleMusic);
  document.getElementById("resetBtn")?.addEventListener("click", resetAllGifts);
  document.getElementById("reopenAllBtn")?.addEventListener("click", () => {
    triggerGrandConfetti();
    playChimeSound();
  });

  // Keyboard navigation
  window.addEventListener("keydown", (e) => {
    const modal = document.getElementById("wishModal");
    if (!modal || modal.classList.contains("hidden")) return;

    if (e.key === "Escape") {
      e.preventDefault();
      closeModal();
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      showPrevWish();
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      showNextWish();
    } else if (e.key === "Tab") {
      const focusable = [...modal.querySelectorAll(
        'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
      )].filter((element) => element.offsetParent !== null);
      if (focusable.length === 0) {
        e.preventDefault();
        return;
      }

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
  });
}

