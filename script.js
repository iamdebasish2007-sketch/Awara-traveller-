const TRANSLATIONS = {
  en: {
    page_title: "Awara Traveller — Adventure & Travel Guide",
    brand_name: "AWARA TRAVELLER",
    nav_destinations: "Destinations",
    nav_guides: "Travel Guides",
    nav_about: "About Us",
    switch_label: "বাংলা",
    follow_us: "Follow us",
    hero_eyebrow: "A TRAVEL GUIDE",
    hero_title: "Be Prepared For The Mountains And Beyond",
    scroll_down: "scroll down",
    s1_eyebrow: "GET STARTED",
    s1_title: "What level of traveler are you?",
    s1_desc:
      "Determining what level of hiker or traveler you are can be an important tool when planning future trips. This hiking level guide helps you plan according to terrain, distance, and pace.",
    s1_alt: "Mountain trail view",
    s2_eyebrow: "TRAVEL ESSENTIALS",
    s2_title: "Picking the right Travel Gear!",
    s2_desc:
      "The nice thing about beginning your adventure with Awara Traveller is that we provided guidance on packing smart. You do not need heavy gear to start—just essentials suited to your route.",
    s2_alt: "Traveler backpack and outdoor gear",
    s3_eyebrow: "WHERE YOU GO IS THE KEY",
    s3_title: "Understand Your Map & Timing",
    s3_desc:
      "To start, check your route map and weather window before heading out. Knowing sunrise times, trail conditions, and seasonal shifts keeps every journey safe and memorable.",
    s3_alt: "Night sky over mountain peaks",
    read_more: "read more",
    back_to_top: "back to top",
    footer_tagline:
      "Get out there & discover your next slope, mountain & destination!",
    footer_copy: "Copyright © 2026 Awara Traveller. All rights reserved.",
    footer_col1_title: "More on The Blog",
    footer_col1_l1: "About Awara Traveller",
    footer_col1_l2: "Contributors & Writers",
    footer_col1_l3: "Write For Us",
    footer_col2_title: "More on Awara Traveller",
    footer_col2_l1: "The Team",
    footer_col2_l2: "Travel Stories",
    footer_col2_l3: "Contact",
  },
  bn: {
    page_title: "আওয়ারা ট্রাভেলার — ভ্রমণ ও অ্যাডভেঞ্চার গাইড",
    brand_name: "আওয়ারা ট্রাভেলার",
    nav_destinations: "গন্তব্য",
    nav_guides: "ভ্রমণ গাইড",
    nav_about: "আমাদের সম্পর্কে",
    switch_label: "EN",
    follow_us: "ফলো করুন",
    hero_eyebrow: "একটি ভ্রমণ গাইড",
    hero_title: "পাহাড় ও অজানা দিগন্তের ভ্রমণে প্রস্তুত হোন",
    scroll_down: "নিচে স্ক্রল করুন",
    s1_eyebrow: "শুরু করুন",
    s1_title: "আপনি কোন ধরনের ভ্রমণকারী?",
    s1_desc:
      "ভবিষ্যতের ভ্রমণ পরিকল্পনার জন্য আপনি কোন পর্যায়ের ভ্রমণকারী বা ট্রেকার তা বোঝা খুব জরুরি। পথের ধরন, দূরত্ব ও গতি অনুযায়ী পরিকল্পনা করতে এই গাইড আপনাকে সাহায্য করবে।",
    s1_alt: "পাহাড়ি পথের দৃশ্য",
    s2_eyebrow: "ভ্রমণের প্রয়োজনীয় সরঞ্জাম",
    s2_title: "সঠিক ভ্রমণ সরঞ্জাম বেছে নিন!",
    s2_desc:
      "আওয়ারা ট্রাভেলার-এর সাথে আপনার ভ্রমণ শুরু করার বড় সুবিধা হলো গোছানো প্যাকিংয়ের দিকনির্দেশনা। শুরুতেই ভারী সরঞ্জামের দরকার নেই—পথের উপযোগী দরকারি জিনিসই যথেষ্ট।",
    s2_alt: "ভ্রমণকারীর ব্যাকপ্যাক ও সরঞ্জাম",
    s3_eyebrow: "কোথায় যাচ্ছেন সেটাই মূল",
    s3_title: "ম্যাপ ও সঠিক সময় বুঝে নিন",
    s3_desc:
      "যাত্রা শুরুর আগে রুট ম্যাপ ও আবহাওয়ার অবস্থা দেখে নিন। সূর্যোদয়ের সময়, পথের অবস্থা এবং ঋতু পরিবর্তনের ধারণা প্রতিটি ভ্রমণকে নিরাপদ ও স্মরণীয় করে তোলে।",
    s3_alt: "পাহাড়ের চূড়ার ওপর রাতের আকাশ",
    read_more: "আরও পড়ুন",
    back_to_top: "উপরে ফিরে যান",
    footer_tagline:
      "বেরিয়ে পড়ুন প্রকৃতির টানে এবং খুঁজে নিন আপনার পরবর্তী পাহাড় ও গন্তব্য!",
    footer_copy: "কপিরাইট © ২০২৬ আওয়ারা ট্রাভেলার। সর্বস্বত্ব সংরক্ষিত।",
    footer_col1_title: "ব্লগের আরও তথ্য",
    footer_col1_l1: "আওয়ারা ট্রাভেলার সম্পর্কে",
    footer_col1_l2: "লেখক ও কন্ট্রিবিউটর",
    footer_col1_l3: "আমাদের সাথে লিখুন",
    footer_col2_title: "আওয়ারা ট্রাভেলার প্রসঙ্গে",
    footer_col2_l1: "আমাদের টিম",
    footer_col2_l2: "ভ্রমণের গল্প",
    footer_col2_l3: "যোগাযোগ",
  },
};

function applyLanguage(lang) {
  const chosenLang = TRANSLATIONS[lang] ? lang : "en";
  const dict = TRANSLATIONS[chosenLang];

  document.documentElement.lang = chosenLang;
  document.body.classList.toggle("lang-bn", chosenLang === "bn");

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (dict[key]) {
      el.textContent = dict[key];
    }
  });

  document.querySelectorAll("[data-i18n-alt]").forEach((el) => {
    const key = el.getAttribute("data-i18n-alt");
    if (dict[key]) {
      el.setAttribute("alt", dict[key]);
    }
  });

  const toggleBtn = document.getElementById("lang-toggle");
  if (toggleBtn) {
    toggleBtn.setAttribute("data-lang", chosenLang);
    const activeSpan = toggleBtn.querySelector(".lang-active");
    if (activeSpan) {
      activeSpan.textContent = chosenLang === "bn" ? "বাংলা" : "EN";
    }
  }

  try {
    localStorage.setItem("awara_lang", chosenLang);
  } catch (e) {
    // Ignore storage restriction errors
  }
}

document.addEventListener("DOMContentLoaded", () => {
  let savedLang = "en";
  try {
    savedLang = localStorage.getItem("awara_lang") || "en";
  } catch (e) {
    savedLang = "en";
  }
  applyLanguage(savedLang);

  const toggleBtn = document.getElementById("lang-toggle");
  if (toggleBtn) {
    toggleBtn.addEventListener("click", () => {
      const current = toggleBtn.getAttribute("data-lang") || "en";
      const next = current === "en" ? "bn" : "en";
      applyLanguage(next);
    });
  }
});
