// ===== Crazy Calories – script.js =====

// 1. WhatsApp number (country code + number, no + or spaces)
const WHATSAPP_NUMBER = "919704496118";

function greeting() {
  var h = new Date().getHours();
  return h < 12 ? "Good morning" : h < 17 ? "Good afternoon" : "Good evening";
}
function waURL(msg) {
  var text = "Hello Crazy Calories team! 🌿 " + greeting() + "! " + (msg || "I would like to know more about your oats bowls.") + " Thank you! 😊";
  return "https://wa.me/" + WHATSAPP_NUMBER + "?text=" + encodeURIComponent(text);
}

// every element with class "wa-link" opens WhatsApp directly
document.querySelectorAll(".wa-link").forEach(function (el) {
  el.setAttribute("href", waURL(el.dataset.msg));
  el.setAttribute("target", "_blank");
  el.setAttribute("rel", "noopener");
});

// 2. Falling green leaves background
(function makeLeaves() {
  var box = document.getElementById("leaves");
  var colors = ["#2e8b3d", "#3fa34d", "#5cb85c", "#7ac143", "#1f6f33", "#9bd45b"];
  var count = window.innerWidth < 600 ? 16 : 30;
  var path = "M50 5 C85 25 95 60 50 95 C5 60 15 25 50 5 Z";
  for (var i = 0; i < count; i++) {
    var size = 24 + Math.random() * 40;
    var c = colors[Math.floor(Math.random() * colors.length)];
    var leaf = document.createElement("div");
    leaf.className = "leaf";
    leaf.innerHTML =
      '<svg viewBox="0 0 100 100" width="' + size + '" height="' + size + '">' +
      '<path d="' + path + '" fill="' + c + '"/>' +
      '<path d="M50 12 L50 92" stroke="rgba(255,255,255,.35)" stroke-width="3" fill="none"/></svg>';
    leaf.style.left = Math.random() * 100 + "%";
    leaf.style.setProperty("--rot", (Math.random() > 0.5 ? 1 : -1) * (360 + Math.random() * 360) + "deg");
    var dur = 9 + Math.random() * 12;
    leaf.style.animationDuration = dur + "s, " + (3 + Math.random() * 3) + "s";
    leaf.style.animationDelay = -Math.random() * dur + "s, 0s";
    box.appendChild(leaf);
  }
})();

// 3. Mobile nav
var burger = document.getElementById("burger");
var navlinks = document.getElementById("navlinks");
burger.addEventListener("click", function () { navlinks.classList.toggle("open"); });
navlinks.querySelectorAll("a").forEach(function (a) {
  a.addEventListener("click", function () { navlinks.classList.remove("open"); });
});

// 4. Scroll reveal
var io = new IntersectionObserver(function (entries) {
  entries.forEach(function (e) {
    if (e.isIntersecting) { e.target.classList.add("show"); io.unobserve(e.target); }
  });
}, { threshold: 0.12 });
document.querySelectorAll(".reveal").forEach(function (el) { io.observe(el); });

// 5. Details modal
var modal = document.getElementById("modal");
var extra = {
  choco: ["Oats, cocoa, banana, almonds & seeds", "High in Magnesium & Iron", "Sustained Morning Stamina"],
  classic: ["Oats, banana, nuts & seeds", "Lowers Cholesterol Levels", "Essential Micronutrients & Minerals"],
  healthy: ["Whole grain bread, banana & berries", "Brain-Boosting Nutrients", "Heart-Healthy Fresh Greens"],
  protein: ["Double layer whole grain, banana & berries", "Promotes Muscle Growth & Repair", "Packed with Essential Aminos"]
};
document.querySelectorAll(".details-btn").forEach(function (btn) {
  btn.addEventListener("click", function () {
    var card = btn.closest(".card");
    var name = card.querySelector("h3").textContent.trim();
    document.getElementById("mImg").src = card.querySelector("img").src;
    document.getElementById("mTitle").textContent = name;
    document.getElementById("mTag").textContent = card.querySelector(".tag").textContent;
    var list = document.getElementById("mList");
    list.innerHTML = "";
    var items = Array.from(card.querySelectorAll("ul li")).map(function (li) { return li.textContent; })
      .concat(extra[card.dataset.id] || []);
    items.forEach(function (t) {
      var li = document.createElement("li"); li.textContent = t; list.appendChild(li);
    });
    var order = document.getElementById("mOrder");
    order.href = waURL("I would like to order " + name + " (" + card.querySelector(".price-tag").textContent + ").");
    modal.classList.add("open");
  });
});
function closeModal() { modal.classList.remove("open"); }
document.getElementById("closeModal").addEventListener("click", closeModal);
modal.addEventListener("click", function (e) { if (e.target === modal) closeModal(); });
document.addEventListener("keydown", function (e) { if (e.key === "Escape") closeModal(); });

// 6. Footer year
document.getElementById("year").textContent = new Date().getFullYear();

// 7. Cursor animation: dot + trailing ring + sparkle trail
(function cursor() {
  if (!window.matchMedia("(hover:hover) and (pointer:fine)").matches) return;
  var dot = document.createElement("div"), ring = document.createElement("div");
  dot.className = "cur-dot"; ring.className = "cur-ring";
  document.body.appendChild(dot); document.body.appendChild(ring);
  var mx = innerWidth / 2, my = innerHeight / 2, rx = mx, ry = my, last = 0;
  var bits = ["🍃", "🌾", "✨", "🍌"];
  document.addEventListener("mousemove", function (e) {
    mx = e.clientX; my = e.clientY;
    dot.style.left = mx + "px"; dot.style.top = my + "px";
    var now = Date.now();
    if (now - last > 70) {
      last = now;
      var s = document.createElement("span");
      s.className = "spark"; s.textContent = bits[Math.floor(Math.random() * bits.length)];
      s.style.left = mx + "px"; s.style.top = my + "px";
      s.style.setProperty("--dx", (Math.random() * 60 - 30) + "px");
      s.style.setProperty("--dy", (20 + Math.random() * 40) + "px");
      s.style.setProperty("--r", (Math.random() * 360 - 180) + "deg");
      document.body.appendChild(s);
      setTimeout(function () { s.remove(); }, 900);
    }
  });
  (function loop() {
    rx += (mx - rx) * 0.15; ry += (my - ry) * 0.15;
    ring.style.left = rx + "px"; ring.style.top = ry + "px";
    requestAnimationFrame(loop);
  })();
  document.addEventListener("mouseover", function (e) {
    ring.classList.toggle("big", !!e.target.closest("a,button,.card"));
  });
})();