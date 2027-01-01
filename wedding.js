document.body.classList.add("envelope-open");

const translations = {
  ne: {
    envelopeEnglish: "A Special Invitation For You", envelopeNepali: "तपाईंका लागि एउटा विशेष निमन्त्रणा", warmInvitation: "तपाईंलाई हार्दिक स्वागत!",
    touchEnvelope: "खाम छुनुहोस्", touchAnywhere: "खोल्न यहाँ ट्याप गर्नुहोस्", skipEnvelope: "एनिमेसन छोडेर खोल्नुहोस्",
    open: "निमन्त्रणा खोल्नुहोस्", tap: "खोल्न ट्याप गर्नुहोस्",
    navInvitation: "निमन्त्रणा", navCouple: "दम्पती", navStory: "हाम्रो कथा", navEvents: "कार्यक्रम", navGallery: "तस्बिरहरू", navRsvp: "उपस्थिति",
    cordially: "हार्दिक आमन्त्रण", celebration: "शुभ विवाह समारोह", tagline: "दुई आत्मा, एउटै यात्रा, जीवनभरको साथ।",
    date: "विवाह मिति", datePlaceholder: "सूचना बाँकी", venue: "स्थान", venuePlaceholder: "सूचना बाँकी",
    days: "दिन", hours: "घण्टा", minutes: "मिनेट", seconds: "सेकेन्ड", countdownMissing: "विवाह मिति चाँडै साझा गरिनेछ।",
    invitationOverline: "आशीर्वाद तथा आमन्त्रण", invitationTitle: "शुभ विवाह",
    coupleOverline: "दुई आत्मा, एउटै वाचा", coupleTitle: "दम्पती", bride: "वधू", groom: "वर",
    bridePlaceholder: "दमयन्तीको परिचय पछि साझा गरिनेछ।", groomPlaceholder: "रोशनको परिचय पछि साझा गरिनेछ।",
    storyOverline: "हरेक प्रेमकथा सुन्दर हुन्छ", storyTitle: "हाम्रो कथा", story1Title: "पहिलो भेट", story2Title: "सुन्दर मित्रता", story3Title: "सगाई", story4Title: "विवाह दिवस", storyPlaceholder: "यादगार विवरण यहाँ जोड्न सकिन्छ।",
    saveDate: "मिति सुरक्षित राख्नुहोस्", gregorian: "ईस्वी मिति", bsDate: "वि.सं. मिति", weekday: "बार", pending: "पुष्टि हुन बाँकी",
    astrologyOverline: "ताराहरूमा लेखिएको", astrologyTitle: "ज्योतिष तथा राशि", rashi: "राशि", nakshatra: "नक्षत्र", gotra: "गोत्र",
    celebrations: "मङ्गलमय समारोह", eventsTitle: "विवाह कार्यक्रम", ceremony: "विवाह संस्कार", ceremonyDescription: "समय तथा स्थान पुष्टि पछि थपिनेछ।", reception: "स्वागत समारोह", receptionDescription: "समय तथा स्थान पुष्टि पछि थपिनेछ।",
    location: "स्थान", venueTitle: "विवाह स्थल", venuePending: "पूरी ठेगाना तथा स्थल पुष्टि भएपछि यहाँ साझा गरिनेछ।", directions: "दिशा निर्देश", mapPending: "नक्सा स्थान बाँकी",
    galleryOverline: "सम्झनामा कैद भएका क्षणहरू", galleryTitle: "तस्बिर सङ्ग्रह",
    rsvpOverline: "कृपया आफ्नो जवाफ दिनुहोस्", rsvpTitle: "उपस्थितिबारे जानकारी", guestName: "अतिथिको नाम", phone: "फोन नम्बर (ऐच्छिक)", attendance: "उपस्थिति जनाउनुहोस्",
    attending: "म खुसीसाथ उपस्थित हुनेछु।", unable: "उपस्थित हुन असमर्थ छु।", maybe: "सम्भवतः उपस्थित हुनेछु।", guestCount: "अतिथिको सङ्ख्या", events: "उपस्थित हुने कार्यक्रम", eventsPlaceholder: "विवाह समारोह, स्वागत समारोह", message: "व्यक्तिगत सन्देश", sendRsvp: "जवाफ पठाउनुहोस्",
    contactOverline: "माया र कृतज्ञतासहित", closing: "यहाँको उपस्थिति, माया र शुभाशीर्वाद हाम्रा लागि अमूल्य छन्।", signature: "स्नेहसहित,<br><strong>रोशन र दमयन्ती</strong>", contactPending: "वरपक्ष, वधूपक्ष तथा विवाह संयोजकको सम्पर्क विवरण यहाँ थप्न सकिन्छ।",
    familyName: "वरपक्षको परिवार"
  },
  en: {
    envelopeEnglish: "A Special Invitation For You", envelopeNepali: "तपाईंका लागि एउटा विशेष निमन्त्रणा", warmInvitation: "You Are Warmly Invited!",
    touchEnvelope: "Touch the Envelope", touchAnywhere: "Tap anywhere to open", skipEnvelope: "Skip animation",
    open: "Open Invitation", tap: "Tap to open",
    navInvitation: "Invitation", navCouple: "Couple", navStory: "Our Story", navEvents: "Events", navGallery: "Gallery", navRsvp: "RSVP",
    cordially: "YOU ARE CORDIALLY INVITED", celebration: "THE WEDDING CELEBRATION OF", tagline: "Two Hearts, One Journey, Forever Together.",
    date: "Wedding Date", datePlaceholder: "To be announced", venue: "Venue", venuePlaceholder: "To be announced",
    days: "DAYS", hours: "HOURS", minutes: "MINUTES", seconds: "SECONDS", countdownMissing: "The wedding date will be shared soon.",
    invitationOverline: "A blessing & an invitation", invitationTitle: "Wedding Invitation",
    coupleOverline: "Two souls, one promise", coupleTitle: "The Couple", bride: "THE BRIDE", groom: "THE GROOM",
    bridePlaceholder: "A graceful introduction is waiting to be shared.", groomPlaceholder: "A heartfelt introduction is waiting to be shared.",
    storyOverline: "Every love story is beautiful", storyTitle: "Our Story", story1Title: "First Meeting", story2Title: "A Beautiful Friendship", story3Title: "Engagement", story4Title: "Wedding Day", storyPlaceholder: "A memorable detail can be added here.",
    saveDate: "Save the date", gregorian: "Gregorian Date", bsDate: "Bikram Sambat", weekday: "Weekday", pending: "Pending confirmation",
    astrologyOverline: "Written in the stars", astrologyTitle: "Astrology & Rashi", rashi: "Rashi", nakshatra: "Nakshatra", gotra: "Gotra",
    celebrations: "The celebrations", eventsTitle: "Wedding Events", ceremony: "Wedding Ceremony", ceremonyDescription: "Time and venue details will be added after confirmation.", reception: "Reception", receptionDescription: "Time and venue details will be added after confirmation.",
    location: "The location", venueTitle: "Wedding Venue", venuePending: "The full address and venue details will be shared here once confirmed.", directions: "Get Directions", mapPending: "Map location pending",
    galleryOverline: "Captured moments", galleryTitle: "Gallery",
    rsvpOverline: "Kindly respond", rsvpTitle: "RSVP", guestName: "Guest name", phone: "Phone number (optional)", attendance: "Attendance status",
    attending: "म खुसीसाथ उपस्थित हुनेछु।", unable: "उपस्थित हुन असमर्थ छु।", maybe: "सम्भवतः उपस्थित हुनेछु।", guestCount: "Number of attendees", events: "Events you plan to attend", eventsPlaceholder: "Wedding Ceremony, Reception", message: "Personal message", sendRsvp: "Send RSVP",
    contactOverline: "With love & gratitude", closing: "Your presence, love, and blessings mean the world to us.", signature: "With love,<br><strong>Roshan & Damayanti</strong>", contactPending: "Groom's family, bride's family, and coordinator contact details can be added here.", familyName: "Groom's Family"
  }
};

let language = "ne";
const applyLanguage = (next) => {
  language = next;
  document.documentElement.lang = next;
  document.querySelector("#languageToggle").textContent = next === "ne" ? "EN" : "ने";
  document.querySelectorAll("[data-i18n]").forEach((element) => {
    const key = element.dataset.i18n;
    if (translations[next][key]) element.innerHTML = translations[next][key];
  });
  document.querySelectorAll("[data-i18n-placeholder]").forEach((element) => {
    const key = element.dataset.i18nPlaceholder;
    element.placeholder = translations[next][key] || element.placeholder;
  });
  document.querySelectorAll("[data-language]").forEach((element) => {
    element.hidden = element.dataset.language !== next;
  });
};

document.querySelector("#languageToggle").addEventListener("click", () => applyLanguage(language === "ne" ? "en" : "ne"));
applyLanguage("ne");

const envelope = document.querySelector("#envelopeScreen");
let envelopeOpened = false;

function openEnvelope() {
  if (envelopeOpened) return;
  envelopeOpened = true;
  envelope.classList.add("opening");
  setTimeout(() => {
    envelope.classList.add("opened");
    document.body.classList.remove("envelope-open");
    document.querySelector("#musicToggle").hidden = false;
  }, 1050);
}

document.querySelector("#openInvitation").addEventListener("click", (event) => {
  event.stopPropagation();
  openEnvelope();
});
document.querySelector("#touchEnvelopeHint").addEventListener("click", (event) => {
  event.stopPropagation();
  openEnvelope();
});
document.querySelector(".envelope").addEventListener("click", openEnvelope);
document.querySelector("#skipEnvelope").addEventListener("click", (event) => {
  event.stopPropagation();
  if (envelopeOpened) return;
  envelopeOpened = true;
  envelope.classList.add("opened");
  document.body.classList.remove("envelope-open");
  document.querySelector("#musicToggle").hidden = false;
});
envelope.addEventListener("keydown", (event) => {
  if (event.key === "Enter" || event.key === " ") openEnvelope();
});

document.querySelector("#navToggle").addEventListener("click", (event) => {
  const open = document.querySelector("#navLinks").classList.toggle("open");
  event.currentTarget.setAttribute("aria-expanded", String(open));
});
document.querySelectorAll("#navLinks a").forEach((link) => link.addEventListener("click", () => {
  document.querySelector("#navLinks").classList.remove("open");
  document.querySelector("#navToggle").setAttribute("aria-expanded", "false");
}));

window.addEventListener("scroll", () => {
  document.querySelector(".nav-shell").classList.toggle("fixed", window.scrollY > 80);
}, { passive: true });

const countdownNote = document.querySelector("#countdownNote");
const countDownElements = document.querySelectorAll("[data-countdown]");
if (document.body.dataset.weddingDate) countdownNote.textContent = "";
const updateCountdown = () => {
  const configuredDate = document.querySelector("body").dataset.weddingDate;
  if (!configuredDate) return;
  const end = new Date(configuredDate);
  if (Number.isNaN(end.getTime())) return;
  const distance = end.getTime() - Date.now();
  if (distance <= 0) {
    countDownElements.forEach((element) => element.textContent = "00");
    countdownNote.textContent = language === "ne" ? "आज हाम्रा अनन्त यात्राको सुरुवात हो।" : "Today marks the beginning of our forever.";
    return;
  }
  const values = {
    days: Math.floor(distance / 86400000),
    hours: Math.floor((distance / 3600000) % 24),
    minutes: Math.floor((distance / 60000) % 60),
    seconds: Math.floor((distance / 1000) % 60)
  };
  countDownElements.forEach((element) => element.textContent = String(values[element.dataset.countdown]).padStart(2, "0"));
};
setInterval(updateCountdown, 1000);

const galleryItems = [...document.querySelectorAll(".gallery-item")];
const lightbox = document.querySelector("#lightbox");
let currentImage = 0;
const showImage = (index) => {
  currentImage = (index + galleryItems.length) % galleryItems.length;
  const item = galleryItems[currentImage];
  lightbox.querySelector("img").src = item.dataset.full;
  lightbox.querySelector("img").alt = item.dataset.caption;
  lightbox.querySelector("figcaption").textContent = item.dataset.caption;
};
galleryItems.forEach((item, index) => item.addEventListener("click", () => {
  showImage(index);
  lightbox.hidden = false;
  document.body.style.overflow = "hidden";
}));
const closeLightbox = () => { lightbox.hidden = true; document.body.style.overflow = ""; };
lightbox.querySelector(".lightbox-close").addEventListener("click", closeLightbox);
lightbox.querySelector(".lightbox-prev").addEventListener("click", () => showImage(currentImage - 1));
lightbox.querySelector(".lightbox-next").addEventListener("click", () => showImage(currentImage + 1));
lightbox.addEventListener("click", (event) => { if (event.target === lightbox) closeLightbox(); });
document.addEventListener("keydown", (event) => {
  if (lightbox.hidden) return;
  if (event.key === "Escape") closeLightbox();
  if (event.key === "ArrowLeft") showImage(currentImage - 1);
  if (event.key === "ArrowRight") showImage(currentImage + 1);
});

document.querySelector("#rsvpForm").addEventListener("submit", async (event) => {
  event.preventDefault();
  const form = event.currentTarget;
  if (!form.checkValidity()) {
    form.reportValidity();
    return;
  }
  const submit = form.querySelector(".submit-button");
  const status = document.querySelector("#formStatus");
  submit.disabled = true;
  status.textContent = language === "ne" ? "पठाउँदै..." : "Sending...";
  const data = Object.fromEntries(new FormData(form).entries());
  data.guestCount = Number(data.guestCount);
  data.selectedEvents = data.selectedEvents ? data.selectedEvents.split(",").map((item) => item.trim()).filter(Boolean) : [];
  try {
    const response = await fetch("/api/rsvp", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data)
    });
    const result = await response.json();
    if (!response.ok) throw new Error(result.message || "Unable to submit RSVP.");
    status.textContent = language === "ne" ? "धन्यवाद! तपाईंको जवाफ प्राप्त भयो।" : "Thank you! Your response has been received.";
    form.reset();
  } catch (error) {
    status.textContent = language === "ne"
      ? "दोहोर्याइएको जवाफ वा अस्थायी समस्या भयो। कृपया फेरि प्रयास गर्नुहोस्।"
      : "There was an issue submitting your RSVP. Please try again.";
  } finally {
    submit.disabled = false;
  }
});

document.querySelector("#year").textContent = new Date().getFullYear();

fetch("/api/wedding-details")
  .then((response) => response.ok ? response.json() : null)
  .then((details) => {
    if (!details) return;
    document.body.dataset.weddingDate = details.countdownDate;
    countdownNote.textContent = "";
    document.querySelector("#gregorianDate").textContent = new Intl.DateTimeFormat("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
      timeZone: "Asia/Kathmandu"
    }).format(new Date(details.countdownDate));
    document.querySelector("#weekday").textContent = details.weekday;
    updateCountdown();
  })
  .catch(() => {});
