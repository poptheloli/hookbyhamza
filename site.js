const $ = (selector) => document.querySelector(selector);
const menu = $(".menu");
function toggleMenu(open) {
  menu.setAttribute("aria-expanded", String(open));
  menu.textContent = open ? "Close" : "Menu";
}
menu.onclick = () => toggleMenu(menu.getAttribute("aria-expanded") !== "true");
document.addEventListener("click", (e) => {
  if (e.target !== menu) toggleMenu(false);
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && menu.getAttribute("aria-expanded") === "true") {
    toggleMenu(false);
    menu.focus();
  }
});

const cards = [...document.querySelectorAll("[data-video]")];
const cover = $(".cover");
const first = {
  badge: "Studio concept",
  src: cover.src,
  srcset: cover.srcset,
  alt: cover.alt,
};
const shots = [
  first,
  ...cards.slice(1).map((card) => ({
    badge: card.querySelector(".badge").textContent,
    src: card.querySelector("img").src,
    srcset: "",
    alt: card.querySelector("h3").textContent + " concept",
  })),
];
let current = 0;
document.querySelectorAll(".controls button").forEach((button, i) => {
  button.onclick = () => {
    current = (current + (i ? 1 : -1) + shots.length) % shots.length;
    const { badge, ...shot } = shots[current];
    Object.assign(cover, shot);
    $(".finder .badge").textContent = badge;
    cover.classList.remove("switch");
    void cover.offsetWidth;
    cover.classList.add("switch");
    $("output b").textContent = String(current + 1).padStart(2, "0");
  };
});

const player = $("#player");
for (const card of cards) {
  const id = card.dataset.video;
  const youtube = /^[\w-]{11}$/.test(id);
  if (!youtube && !card.dataset.file) continue;
  const button = document.createElement("button");
  const title = card.querySelector("h3").textContent;
  button.className = "play";
  button.innerHTML = "<span>▶ Play</span>";
  button.setAttribute("aria-label", "Play " + title);
  card.querySelector(".status").replaceWith(button);
  button.onclick = () => {
    if (!youtube) {
      const clip = document.createElement("video");
      clip.src = card.dataset.file;
      clip.controls = true;
      clip.playsInline = true;
      clip.setAttribute("aria-label", title);
      player.append(clip);
      player.showModal();
      clip.play().catch(() => {});
      return;
    }
    const video = document.createElement("iframe");
    video.src = "https://www.youtube-nocookie.com/embed/" + id + "?autoplay=1";
    video.title = title;
    video.allow = "autoplay; encrypted-media; picture-in-picture; fullscreen";
    video.referrerPolicy = "strict-origin-when-cross-origin";
    player.append(video);
    player.showModal();
  };
}
player.onclose = () => player.querySelector("iframe, video")?.remove();
document.querySelectorAll("dialog").forEach((dialog) => {
  dialog.querySelector(".close").onclick = () => dialog.close();
  dialog.onclick = (e) => {
    if (e.target === dialog && !dialog.matches(":hover")) dialog.close();
  };
});
const email = "hamzamagsi02@gmail.com";
document.querySelectorAll("[data-idea]").forEach((link) => {
  link.onclick = (e) => {
    e.preventDefault();
    $("#idea").showModal();
    $("input").focus();
  };
});
$("form").onsubmit = (e) => {
  e.preventDefault();
  const data = new FormData(e.target);
  const audience = data.get("audience").trim();
  const message = [
    "Hi Hamza,",
    "",
    "I’d love a free sample idea for " + data.get("project").trim(),
    audience ? "Audience: " + audience : "",
    "",
    "Thanks!",
  ].join("\r\n");
  location.href =
    "mailto:" +
    email +
    "?subject=Free%20sample%20idea&body=" +
    encodeURIComponent(message);
};
$("#copy").onclick = async (e) => {
  const button = e.currentTarget;
  try {
    await navigator.clipboard.writeText(email);
    button.textContent = "Copied " + email;
  } catch {
    button.textContent = email;
  }
};
