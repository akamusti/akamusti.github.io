/* akaMusti — EN / TR language switcher. Default: English. */

(function () {
  "use strict";

  var STORAGE_KEY = "akamusti-lang";

  var translations = {
    en: {
      "meta.title": "akaMusti ~ personal site",
      "meta.description": "akaMusti's personal site. Projects, social media and a bit of retro nostalgia.",

      "hero.eyebrow": "your friendly neighborhood dev",
      "hero.tag": "I build desktop and web tools, experiment with interfaces, and wander the wider web—one project at a time.",
      "hero.btn1": "projects",
      "hero.btn2": "about me",
      "hero.sub": "akamusti.github.io ✦ a small corner of the web ✦ made with ♥",

      "mascot.alt": "Original pixel-art spider mascot with a red scarf",
      "mascot.caption": "// web wanderer",

      "nav.aria": "Site navigation",
      "nav.home": "⌂ home",
      "nav.about": "about",
      "nav.social": "social",
      "nav.projects": "projects",
      "nav.menu": "Menu",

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
      "project.kestrel.description": "A Raycast-inspired keyboard command palette for KDE Plasma.",
      "project.pomodoro.description": "A sleek, distraction-free Pomodoro timer for desktop.",
      "project.soundsniff.description": "Recognize music playing in your browser.",
      "project.letterboxd.description": "Pick a film at random from your Letterboxd watchlist.",
      "project.flowsharp.description": "A browser-based flowchart editor and step-by-step interpreter for learning C# and algorithms.",
      "project.football.description": "Auction for an 11-player team, followed by a match simulation.",
      "project.tag.firefox": "Firefox add-on",
      "project.tag.web": "Web app",
      "project.tag.game": "Game",

      "footer.signoff": "by akaMusti ✦ made with ♥, HTML & a little nostalgia",
      "footer.credits": "graphics from the earlier era:"
    },

    tr: {
      "meta.title": "akaMusti ~ kişisel site",
      "meta.description": "akaMusti'nin kişisel sitesi. Projeler, sosyal medya ve biraz retro nostalji.",

      "hero.eyebrow": "mahallenin dostu geliştirici",
      "hero.tag": "Masaüstü ve web için araçlar geliştiriyor, arayüzlerle deney yapıyor ve interneti keşfediyorum.",
      "hero.btn1": "projeler",
      "hero.btn2": "hakkımda",
      "hero.sub": "akamusti.github.io ✦ web'deki küçük köşem ✦ ♥ ile yapıldı",

      "mascot.alt": "Özgün çizilmiş, kırmızı fularlı piksel örümcek maskotu",
      "mascot.caption": "// web'de gezen",

      "nav.aria": "Site navigasyonu",
      "nav.home": "⌂ ana sayfa",
      "nav.about": "hakkımda",
      "nav.social": "sosyal",
      "nav.projects": "projeler",
      "nav.menu": "Menü",

      "about.title": "hakkımda",
      "about.sub": "/ biraz daha",
      "about.p1": "Kendimce bir şeyler üretiyorum. ✦ Kod yazıyor, arayüzleri kurcalıyor ve eski web nostaljisini biriktiriyorum. Bu site, 2000'lerin kişisel sayfalarına küçük bir selam.",
      "about.p2": "Merhaba, ben akaMusti. İnternette gezinmeyi, küçük araçlar yapmayı ve gereksiz yere detaylı şeyler öğrenmeyi severim. Hoş geldin!",

      "powers.aria": "Yeteneklerim",
      "powers.title": "güçlerim",
      "powers.sub": "// güç seti",
      "powers.1": "Kod ve betik",
      "powers.2": "Arayüz tasarımı",
      "powers.3": "Retro web arkeolojisi",
      "powers.4": "Kahve eşliğinde hata ayıklama",

      "social.title": "sosyal",
      "social.sub": "/ bağlantılar",

      "projects.title": "projeler",
      "projects.sub": "/ seçilmiş işler",
      "project.football": "Futbolcu Mezatı",
      "project.kestrel.description": "KDE Plasma için, Raycast'ten esinlenen klavye komut paleti.",
      "project.pomodoro.description": "Masaüstü için sade ve dikkat dağıtmayan Pomodoro sayacı.",
      "project.soundsniff.description": "Tarayıcıda çalan müziği tanıyan Firefox eklentisi.",
      "project.letterboxd.description": "Letterboxd izleme listenizden rastgele bir film seçin.",
      "project.flowsharp.description": "C# ve algoritma öğrenimi için tarayıcı tabanlı akış şeması editörü ve adım adım yorumlayıcı.",
      "project.football.description": "11 kişilik takımınızı açık artırmayla kurun, ardından maç simülasyonunu izleyin.",
      "project.tag.firefox": "Firefox eklentisi",
      "project.tag.web": "Web uygulaması",
      "project.tag.game": "Oyun",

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

    var menuToggle = document.querySelector("[data-nav-toggle]");
    var navLinks = document.getElementById("site-nav-links");
    if (menuToggle && navLinks) {
      function setMenuOpen(isOpen) {
        navLinks.classList.toggle("is-open", isOpen);
        menuToggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
      }

      menuToggle.addEventListener("click", function () {
        setMenuOpen(menuToggle.getAttribute("aria-expanded") !== "true");
      });

      navLinks.addEventListener("click", function (event) {
        if (event.target.closest("a")) setMenuOpen(false);
      });

      document.addEventListener("keydown", function (event) {
        if (event.key === "Escape" && menuToggle.getAttribute("aria-expanded") === "true") {
          setMenuOpen(false);
          menuToggle.focus();
        }
      });
    }

    var buttons = document.querySelectorAll("[data-lang-btn]");
    for (var i = 0; i < buttons.length; i++) {
      buttons[i].addEventListener("click", function () {
        applyLanguage(this.getAttribute("data-lang-btn"));
      });
    }
  });
})();
