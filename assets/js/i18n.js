/* akaMusti — EN / TR language switcher. Default: English. */

(function () {
  "use strict";

  var STORAGE_KEY = "akamusti-lang";

  var translations = {
    en: {
      "meta.title": "akaMusti ~ personal site",
      "meta.description": "akaMusti's personal site. Projects, social media and a bit of retro nostalgia.",

      "hero.eyebrow": "your friendly neighborhood dev",
      "hero.tag": "I write code, tinker with interfaces and wander the web. A greeting from the old web, with a bit of hero energy.",
      "hero.btn1": "about me",
      "hero.btn2": "projects",
      "hero.sub": "akamusti.github.io ✦ under construction ✦ made with ♥",

      "mascot.alt": "Original pixel-art spider mascot with a red scarf",
      "mascot.caption": "// web wanderer",

      "nav.aria": "Site navigation",
      "nav.home": "⌂ home",
      "nav.about": "about",
      "nav.social": "social",
      "nav.projects": "projects",

      "about.title": "about me",
      "about.sub": "/ who I am",
      "about.p1": "I make things in my own way. ✦ I write code, tinker with interfaces and collect a bit of old-web nostalgia. This site is a small salute to 2000s personal pages.",
      "about.p2": "Hi, I'm akaMusti. I love browsing the internet, making little tools and learning things in way too much detail. Welcome, stranger!",

      "powers.aria": "My skills",
      "powers.title": "my powers",
      "powers.sub": "// power set",
      "powers.1": "Code & scripting",
      "powers.2": "Interface design",
      "powers.3": "Retro web archaeology",
      "powers.4": "Debugging with coffee",

      "social.title": "social",
      "social.sub": "/ links",

      "projects.title": "projects",
      "projects.sub": "/ selected work",
      "project.football": "Football Auction",

      "footer.signoff": "by akaMusti ✦ made with ♥, HTML & a little nostalgia",
      "footer.credits": "graphics from the earlier era:"
    },

    tr: {
      "meta.title": "akaMusti ~ kişisel site",
      "meta.description": "akaMusti'nin kişisel sitesi. Projeler, sosyal medya ve biraz retro nostalji.",

      "hero.eyebrow": "mahallenin dostu örümcek kahraman",
      "hero.tag": "Kod yazıyorum, arayüzlerle oynuyorum ve ağlar arasında geziyorum. Eski web'den bir selam, biraz da kahraman enerjisi.",
      "hero.btn1": "beni tanı",
      "hero.btn2": "projeler",
      "hero.sub": "akamusti.github.io ✦ yapım aşamasında ✦ ♥ ile yapıldı",

      "mascot.alt": "Özgün çizilmiş, kırmızı fularlı piksel örümcek maskotu",
      "mascot.caption": "// web'de gezen",

      "nav.aria": "Site navigasyonu",
      "nav.home": "⌂ ana sayfa",
      "nav.about": "hakkımda",
      "nav.social": "sosyal",
      "nav.projects": "projeler",

      "about.title": "hakkımda",
      "about.sub": "/ biraz daha",
      "about.p1": "Kendimce bir şeyler üretiyorum. ✦ Kod yazıyorum, arayüzlerle oynuyorum ve biraz da eski web' nostaljisi biriktiriyorum. Bu site, 2000'lerin kişisel sayfalarına küçük bir selam.",
      "about.p2": "Merhaba, ben akaMusti. İnternette gezinmeyi, küçük araçlar yapmayı ve gereksiz yere detaylı şeyler öğrenmeyi severim. Hoş geldin!",

      "powers.aria": "Yeteneklerim",
      "powers.title": "güçlerim",
      "powers.sub": "// güç seti",
      "powers.1": "Kod & scripting",
      "powers.2": "Arayüz tasarımı",
      "powers.3": "Retro web arkeolojisi",
      "powers.4": "Kahve ile debug",

      "social.title": "sosyal",
      "social.sub": "/ bağlantılar",

      "projects.title": "projeler",
      "projects.sub": "/ seçilmiş işler",
      "project.football": "Futbolcu Mezatı",

      "footer.signoff": "akaMusti tarafından ✦ ♥, HTML ve biraz nostalji ile yapıldı",
      "footer.credits": "önceki dönem grafikleri:"
    }
  };

  function readSavedLanguage() {
    try {
      var saved = localStorage.getItem(STORAGE_KEY);
      if (saved === "en" || saved === "tr") return saved;
    } catch (error) {
      /* localStorage kapalı olabilir; varsayılana düş. */
    }
    return "en";
  }

  function saveLanguage(lang) {
    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch (error) {
      /* Kalıcılık yoksa oturum içinde çalışmaya devam et. */
    }
  }

  function applyLanguage(lang) {
    var dictionary = translations[lang] || translations.en;
    var activeLang = translations[lang] ? lang : "en";
    var element;
    var key;

    document.documentElement.lang = activeLang;

    document.title = dictionary["meta.title"];
    element = document.querySelector('meta[name="description"]');
    if (element) element.setAttribute("content", dictionary["meta.description"]);

    var textNodes = document.querySelectorAll("[data-i18n]");
    for (var i = 0; i < textNodes.length; i++) {
      element = textNodes[i];
      key = element.getAttribute("data-i18n");
      if (Object.prototype.hasOwnProperty.call(dictionary, key)) {
        element.textContent = dictionary[key];
      }
    }

    var altNodes = document.querySelectorAll("[data-i18n-alt]");
    for (var j = 0; j < altNodes.length; j++) {
      element = altNodes[j];
      key = element.getAttribute("data-i18n-alt");
      if (Object.prototype.hasOwnProperty.call(dictionary, key)) {
        element.setAttribute("alt", dictionary[key]);
      }
    }

    var ariaNodes = document.querySelectorAll("[data-i18n-aria]");
    for (var k = 0; k < ariaNodes.length; k++) {
      element = ariaNodes[k];
      key = element.getAttribute("data-i18n-aria");
      if (Object.prototype.hasOwnProperty.call(dictionary, key)) {
        element.setAttribute("aria-label", dictionary[key]);
      }
    }

    var buttons = document.querySelectorAll("[data-lang-btn]");
    for (var n = 0; n < buttons.length; n++) {
      element = buttons[n];
      var isActive = element.getAttribute("data-lang-btn") === activeLang;
      element.classList.toggle("is-active", isActive);
      element.setAttribute("aria-pressed", isActive ? "true" : "false");
    }

    saveLanguage(activeLang);
  }

  document.addEventListener("DOMContentLoaded", function () {
    applyLanguage(readSavedLanguage());

    var buttons = document.querySelectorAll("[data-lang-btn]");
    for (var i = 0; i < buttons.length; i++) {
      buttons[i].addEventListener("click", function () {
        applyLanguage(this.getAttribute("data-lang-btn"));
      });
    }
  });
})();
