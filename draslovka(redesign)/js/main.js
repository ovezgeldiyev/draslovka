// menu start
var menu = document.getElementById("menu");
var menuBtn = document.getElementById("menuBtn");
var body = document.body;
let header = document.getElementById("header");

menuBtn.onclick = function () {
  menu.classList.toggle("active");
  menuBtn.classList.toggle("active");
  body.classList.toggle("active");
  header.classList.toggle("active");
};
window.onclick = function (event) {
  if (event.target == menu) {
    menu.classList.remove("active");
    menuBtn.classList.remove("active");
    body.classList.remove("active");
    header.classList.remove("active");
  }
};
// menu end

// scroll start
const hero = document.querySelector(".hero");

function updateHeader() {
  if (window.scrollY > 60) {
    header.classList.add("sticky");
  } else {
    header.classList.remove("sticky");
  }

  if (hero) {
    const trigger = hero.offsetHeight - header.offsetHeight;

    if (window.scrollY > trigger) {
      header.classList.add("glass");
    } else {
      header.classList.remove("glass");
    }
  } else {
    if (window.scrollY > 60) {
      header.classList.add("glass");
    } else {
      header.classList.remove("glass");
    }
  }
}

window.addEventListener("scroll", updateHeader);
window.addEventListener("resize", updateHeader);
updateHeader();
// scroll end
// drop start
const dropBtns = document.querySelectorAll(".dropBtn");
dropBtns.forEach((btn) => {
  btn.addEventListener("click", (e) => {
    e.preventDefault();
    const drop = btn.closest(".drop");
    document.querySelectorAll(".drop.active").forEach((item) => {
      if (item !== drop) item.classList.remove("active");
    });

    drop.classList.toggle("active");
  });
});
document.addEventListener("click", (e) => {
  if (!e.target.closest(".drop")) {
    document.querySelectorAll(".drop.active").forEach((drop) => {
      drop.classList.remove("active");
    });
  }
});
// drop end
// faq start
const tabBtn = document.querySelectorAll(".tabBtn");
const tabEvent = document.querySelectorAll(".tabEvent");
tabBtn.forEach((e) => {
  onTabClick(tabBtn, tabEvent, e);
});
function onTabClick(tabBtns, tabItems, item) {
  item.addEventListener("click", function (e) {
    let currentBtn = item;
    let tabId = currentBtn.getAttribute("data-tab");
    let currentTab = document.querySelector(tabId);
    if (currentBtn.classList.contains("active")) {
      console.log("now active");
      const faq = currentBtn.parentElement.querySelector(".tabEvent");
      if (faq) {
        faq.classList.remove("active");
        currentBtn.classList.remove("active");
      }
    } else if (!currentBtn.classList.contains("active")) {
      tabBtns.forEach(function (item) {
        item.classList.remove("active");
      });

      tabItems.forEach(function (item) {
        item.classList.remove("active");
      });
      currentBtn.classList.add("active");
      currentTab.classList.add("active");
    }
  });
}
// faq end

// lang start
document.addEventListener("DOMContentLoaded", () => {
  const langComponents = document.querySelectorAll(".lang");

  function setLanguage(langCode) {
    langComponents.forEach((comp) => {
      comp.querySelector(".lang__btn b").textContent = langCode;
      comp.classList.remove("open");
    });

    localStorage.setItem("siteLang", langCode);
  }

  langComponents.forEach((comp) => {
    const btn = comp.querySelector(".lang__btn");

    btn.addEventListener("click", () => {
      comp.classList.toggle("open");
    });

    comp.querySelectorAll(".lang__menu button").forEach((option) => {
      option.addEventListener("click", () => {
        setLanguage(option.dataset.lang);
      });
    });
  });

  document.addEventListener("click", (e) => {
    langComponents.forEach((comp) => {
      if (!comp.contains(e.target)) {
        comp.classList.remove("open");
      }
    });
  });

  const savedLang = localStorage.getItem("siteLang") || "ENG";
  setLanguage(savedLang);
});
// lang end
// video start
const playBtn = document.getElementById("videoPlay");
if (playBtn) {
  const banner = document.getElementById("banner");
  const video = document.getElementById("video");

  playBtn.addEventListener("click", function () {
    if (video.paused == true) {
      video.play();

      playBtn.classList.toggle("active");
      banner.classList.toggle("active");
    } else {
      video.pause();

      playBtn.classList.remove("active");
      banner.classList.remove("active");
    }
  });

  video.onclick = function () {
    if (video.paused == true) {
      video.play();

      playBtn.classList.toggle("active");
      banner.classList.toggle("active");
    } else {
      video.pause();

      playBtn.classList.remove("active");
      banner.classList.remove("active");
    }
  };
}
// video end
// news start
document.querySelectorAll(".news").forEach((section) => {
  const filter = section.querySelector(".newsFilter");
  const searchInput = section.querySelector(".search input");
  const tagButtons = section.querySelectorAll(".newsTop__tag");

  const items = section.querySelectorAll(".newsItem, .resourcesItem");

  let activeCategory = "all";
  let activeTag = "";
  let searchTerm = "";

  function filterItems() {
    items.forEach((item) => {
      const category = item.dataset.category || "";
      const tags = item.dataset.tags || "";
      const text = item.textContent.toLowerCase();

      const categoryMatch =
        activeCategory === "all" || category === activeCategory;

      const tagMatch = !activeTag || tags.split(" ").includes(activeTag);

      const searchMatch = !searchTerm || text.includes(searchTerm);

      item.style.display =
        categoryMatch && tagMatch && searchMatch ? "" : "none";
    });
  }

  filter?.addEventListener("click", (e) => {
    const btn = e.target.closest("button");

    if (!btn) return;

    filter.querySelector(".active")?.classList.remove("active");
    btn.classList.add("active");

    activeCategory = btn.dataset.filter;
    filterItems();
  });

  tagButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      if (btn.classList.contains("active")) {
        btn.classList.remove("active");
        activeTag = "";
      } else {
        tagButtons.forEach((b) => b.classList.remove("active"));

        btn.classList.add("active");
        activeTag = btn.dataset.tag;
      }

      filterItems();
    });
  });

  searchInput?.addEventListener("input", (e) => {
    searchTerm = e.target.value.trim().toLowerCase();
    filterItems();
  });
});
// news end

// forms start
const tabs = document.querySelectorAll(".system__inner-tabs button");
const forms = document.querySelectorAll(".systemForm");

tabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    const target = tab.dataset.form;

    tabs.forEach((btn) => btn.classList.remove("active"));
    forms.forEach((form) => form.classList.remove("active"));

    tab.classList.add("active");

    document
      .querySelector(`.systemForm[data-form="${target}"]`)
      ?.classList.add("active");
  });
});
// forms end
// modal start
const modals = document.querySelectorAll(".modall");

document.addEventListener("click", (e) => {
  const btn = e.target.closest(".modallBtn");

  if (btn) {
    const modal = document.querySelector(btn.dataset.tab);

    modals.forEach((m) => m.classList.remove("active"));

    modal.classList.add("active");
    document.body.classList.add("active");
    return;
  }
  const close = e.target.closest(".modallClose");
  if (close) {
    document
      .querySelector("#" + close.dataset.modal)
      .classList.remove("active");
    document.body.classList.remove("active");
    return;
  }
  if (e.target.classList.contains("modall")) {
    e.target.classList.remove("active");
    document.body.classList.remove("active");
  }
});
// modal end
// search start

const search = document.getElementById("searchModal");
if (search) {
  const searchBtns = document.querySelectorAll(".searchBtn");
  const searchClose = document.querySelector(".searchHead__close");

  searchBtns.forEach((searchBtn) => {
    searchBtn.addEventListener("click", () => {
      search.classList.add("active");
      document.body.classList.add("active");
    });
  });

  function closeSearch() {
    search.classList.remove("active");
    document.body.classList.remove("active");
  }

  searchClose.addEventListener("click", closeSearch);

  search.addEventListener("click", (e) => {
    if (e.target === search) {
      closeSearch();
    }
  });
  const input = document.querySelector(".searchInput input");
  const sections = document.querySelectorAll(".searchBody__inner");

  input.addEventListener("input", () => {
    sections.forEach((section) => section.classList.remove("active"));

    if (input.value.trim()) {
      sections[1].classList.add("active");
    } else {
      sections[0].classList.add("active");
    }
  });
}

// search end
