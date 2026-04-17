// menu start
var menu = document.getElementById("menu");
var menuBtn = document.getElementById("menuBtn");
var body = document.body;
let header = document.getElementById("header");
menuBtn.onclick = function () {
  menu.classList.toggle("active");
  menuBtn.classList.toggle("active");
  body.classList.toggle("active");
  body.classList.remove("hidden");
  header.classList.toggle("active");
};
window.addEventListener("click", function (e) {
  if (e.target == menu) {
    menu.classList.remove("active");
    menuBtn.classList.remove("active");
    body.classList.remove("active");
    header.classList.remove("active");
  }
});

// menu end
// scroll start
function scrollFunc() {
  if (window.scrollY >= 60) {
    header.classList.add("sticky");
  } else {
    header.classList.remove("sticky");
  }
}
window.onscroll = function () {
  scrollFunc();
};
// scroll end
const dropBtn = document.querySelectorAll(".dropBtn");
const dropEvent = document.querySelectorAll(".dropEvent");
dropBtn.forEach((e) => {
  onDropClick(dropBtn, dropEvent, e);
});
function onDropClick(dropBtns, dropItems, item) {
  item.addEventListener("click", function (e) {
    let currentBtn = item;
    let tabId = currentBtn.getAttribute("data-drop");
    let currentDrop = document.querySelector(tabId);
    if (currentBtn.classList.contains("active")) {
      if (currentDrop) {
        currentDrop.classList.remove("active");
        currentBtn.classList.remove("active");
        body.classList.remove("hidden");
      }
    } else if (!currentBtn.classList.contains("active")) {
      dropBtns.forEach(function (item) {
        item.classList.remove("active");
      });

      dropItems.forEach(function (item) {
        item.classList.remove("active");
      });
      currentBtn.classList.add("active");
      currentDrop.classList.add("active");
      body.classList.add("hidden");
    }
  });
}
const dropCloses = document.querySelectorAll(".dropClose");
dropCloses.forEach((dropClose) => {
  dropClose.onclick = () => {
    body.classList.remove("hidden");
    dropBtn.forEach((item) => {
      item.classList.remove("active");
    });
    dropEvent.forEach((item) => {
      item.classList.remove("active");
    });
  };
});

// wow start
var wow = new WOW({
  boxClass: "wow",
  animateClass: "animated",
  offset: 0,
  mobile: true,
  live: true,
  scrollContainer: null,
  resetAnimation: true,
});
wow.init();
// wow end
