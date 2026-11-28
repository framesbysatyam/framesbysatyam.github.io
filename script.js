const toggle=document.querySelector('.menu-toggle');
const nav=document.querySelector('.nav');
toggle.addEventListener('click',()=>{const open=nav.classList.toggle('open');toggle.setAttribute('aria-expanded',String(open));toggle.textContent=open?'×':'☰';});
document.querySelectorAll('.nav a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');toggle.setAttribute('aria-expanded','false');toggle.textContent='☰';}));
document.querySelectorAll('.filter').forEach(button=>button.addEventListener('click',()=>{document.querySelectorAll('.filter').forEach(b=>b.classList.remove('active'));button.classList.add('active');const filter=button.dataset.filter;document.querySelectorAll('.project').forEach(card=>{card.classList.toggle('hidden',filter!=='all'&&card.dataset.category!==filter);});}));
document.getElementById('year').textContent=new Date().getFullYear();
const revealItems=document.querySelectorAll('.intro-grid,.project,.film-content,.service-list article,.quote-band,.contact h2');
const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('revealed');observer.unobserve(entry.target);}}),{threshold:.12});
revealItems.forEach(item=>{item.classList.add('reveal');observer.observe(item);});
/* FRAMES BY SATYAM - CINEMATIC PHOTO VIEWER */

const lightbox = document.getElementById("lightbox");
const viewerImage = document.getElementById("lightbox-image");
const viewerTitle = document.getElementById("lightbox-title");
const viewerCount = document.getElementById("lightbox-count");

if (lightbox && viewerImage) {
  const cards = [...document.querySelectorAll(".project-image")];
  let currentIndex = 0;
  let visibleCards = [];
  let previousFocus = null;

  function openViewer(card) {
    visibleCards = cards.filter(card =>
      !card.closest(".project").classList.contains("hidden")
    );

    currentIndex = visibleCards.indexOf(card);
    if (currentIndex < 0) return;

    previousFocus = card;
    showPhoto();
    lightbox.classList.add("open");
    lightbox.setAttribute("aria-hidden", "false");
    document.body.classList.add("lightbox-open");
    lightbox.querySelector(".lightbox-close").focus();
  }

  function showPhoto() {
    const card = visibleCards[currentIndex];
    const bg = getComputedStyle(card).backgroundImage;
    const match = bg.match(/url\(["']?(.*?)["']?\)/);

    if (!match) return;

    viewerImage.src = match[1];
    viewerTitle.textContent =
      card.closest(".project").querySelector("h3").textContent;

    viewerCount.textContent =
      `${String(currentIndex + 1).padStart(2, "0")} / ${String(visibleCards.length).padStart(2, "0")}`;
  }

  function closeViewer() {
    lightbox.classList.remove("open");
    lightbox.setAttribute("aria-hidden", "true");
    document.body.classList.remove("lightbox-open");
    viewerImage.removeAttribute("src");

    if (previousFocus) previousFocus.focus();
  }

  cards.forEach(card => {
    card.addEventListener("click", event => {
      event.preventDefault();
      openViewer(card);
    });
  });

  lightbox.querySelector(".lightbox-close")
    .addEventListener("click", closeViewer);

  lightbox.querySelector(".lightbox-prev")
    .addEventListener("click", () => {
      currentIndex = (currentIndex - 1 + visibleCards.length) % visibleCards.length;
      showPhoto();
    });

  lightbox.querySelector(".lightbox-next")
    .addEventListener("click", () => {
      currentIndex = (currentIndex + 1) % visibleCards.length;
      showPhoto();
    });

  lightbox.addEventListener("click", event => {
    if (event.target === lightbox) closeViewer();
  });

  document.addEventListener("keydown", event => {
    if (!lightbox.classList.contains("open")) return;

    if (event.key === "Escape") closeViewer();

    if (event.key === "ArrowRight") {
      currentIndex = (currentIndex + 1) % visibleCards.length;
      showPhoto();
    }

    if (event.key === "ArrowLeft") {
      currentIndex = (currentIndex - 1 + visibleCards.length) % visibleCards.length;
      showPhoto();
    }
  });
}
/* INFINITE REEL INTERACTIONS */

const reel = document.querySelector(".reel-track");

if (reel) {
  reel.addEventListener("touchstart", () => {
    reel.style.animationPlayState = "paused";
  });

  reel.addEventListener("touchend", () => {
    reel.style.animationPlayState = "running";
  });

  document.addEventListener("visibilitychange", () => {
    reel.style.animationPlayState =
      document.hidden ? "paused" : "running";
  });
}
