const navSearch = document.getElementById("species-search");
if (navSearch) {
  navSearch.addEventListener("keydown", (event) => {
    if (event.key === "Enter" && navSearch.value.trim() !== "") {
      window.location.href = "species.html?q=" + encodeURIComponent(navSearch.value.trim());
    }
  });
}

document.querySelectorAll(".fish[data-species]").forEach((fish) => {
  fish.addEventListener("click", () => {
    window.location.href = "species-detail.html?name=" + encodeURIComponent(fish.dataset.species);
  });
});

const catalogSearch = document.getElementById("catalog-search");
const speciesGrid = document.getElementById("species-grid");

if (catalogSearch && speciesGrid) {
  const cards = Array.from(speciesGrid.querySelectorAll(".species-card"));
  const countLabel = document.getElementById("catalog-count");

  function filterCards() {
    const query = catalogSearch.value.trim().toLowerCase();
    let shown = 0;
    cards.forEach((card) => {
      const haystack = (card.textContent + " " + (card.dataset.aliases || "")).toLowerCase();
      const match = haystack.includes(query);
      card.hidden = !match;
      if (match) shown += 1;
    });
    if (countLabel) countLabel.textContent = shown + " cataloged";
  }

  catalogSearch.addEventListener("input", filterCards);

  const sortSelect = document.getElementById("sort-select");
  const text = (card, selector) => card.querySelector(selector).textContent.trim();
  const sorters = {
    "depth-asc":  (a, b) => (a.dataset.depthMin - b.dataset.depthMin) || (a.dataset.depthMax - b.dataset.depthMax),
    "depth-desc": (a, b) => (b.dataset.depthMin - a.dataset.depthMin) || (b.dataset.depthMax - a.dataset.depthMax),
    "name":       (a, b) => text(a, ".species-card__name").localeCompare(text(b, ".species-card__name")),
    "malay":      (a, b) => a.dataset.malay.replace(/^Ikan /, "").localeCompare(b.dataset.malay.replace(/^Ikan /, ""), "ms"),
    "latin":      (a, b) => a.dataset.sciSort.localeCompare(b.dataset.sciSort),
    "family":     (a, b) => text(a, ".species-card__family").localeCompare(text(b, ".species-card__family"))
                            || text(a, ".species-card__name").localeCompare(text(b, ".species-card__name")),
  };

  function sortCards() {
    const compare = sorters[sortSelect.value];
    if (!compare) return;
    cards.sort(compare).forEach((card) => speciesGrid.appendChild(card));
  }

  if (sortSelect) {
    sortSelect.addEventListener("change", sortCards);
    sortCards();
  }

  const startQuery = new URLSearchParams(window.location.search).get("q");
  if (startQuery) {
    catalogSearch.value = startQuery;
    filterCards();
  }

  const chips = document.querySelectorAll("#zone-chips .chip");
  chips.forEach((chip) => {
    chip.addEventListener("click", () => {
      chips.forEach((c) => c.classList.remove("chip--active"));
      chip.classList.add("chip--active");
    });
  });
}

(function () {
  const root = document.getElementById("detail");
  if (!root || !window.SPECIES) return;

  const slug = new URLSearchParams(location.search).get("name") || "clownfish";
  const s = window.SPECIES[slug] || window.SPECIES.clownfish;
  const imgSlug = window.SPECIES[slug] ? slug : "clownfish";

  document.title = s.name + " | Redang Reef Explorer";
  root.querySelectorAll("[data-field]").forEach((el) => {
    let v = s[el.dataset.field];
    if (el.dataset.field === "audioTime") v = "[" + (s.audio || "0:03") + "]";
    el.textContent = v == null ? "" : v;
  });
  document.getElementById("intro").innerHTML = s.intro || "";
  document.getElementById("specimen-family").textContent =
    "Family " + s.family + (s.subfamily ? " • Subfamily " + s.subfamily : "");

  const photo = "../static/images/species-" + imgSlug + ".png";
  const img = document.getElementById("specimen-img");
  img.src = photo; img.alt = s.name;
  document.getElementById("video-thumb").src = photo;

  const v = s.video || { title: "Watch " + s.name + " in Motion", text: "Field footage from the reefs of Redang." };
  document.getElementById("video-title").textContent = v.title;
  document.getElementById("video-text").textContent = v.text;
  document.getElementById("video-card").addEventListener("click", (e) => e.preventDefault());

  document.getElementById("listen-btn").addEventListener("click", () => {
    if (!("speechSynthesis" in window)) return;
    speechSynthesis.cancel();
    speechSynthesis.speak(new SpeechSynthesisUtterance(s.scientific));
  });

  const icons = [
    '<svg width="13" height="18" viewBox="0 0 13 18" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M6.500 16.500s5-4.600 5-9A5 5 0 0 0 1.500 7.500c0 4.400 5 9 5 9Z"/><circle cx="6.500" cy="7.500" r="1.800"/></svg>',
    '<svg width="19" height="20" viewBox="0 0 19 20" fill="none" stroke="currentColor" stroke-width="1.500" stroke-linecap="round"><path d="M5 10V4.500M8 9V2.500M11 9V3.500M14 10V5.500M5 10l-2-2.500c-.8-1 .5-2 1.300-1L6 9M14 10c0 4-2 7-5 7s-4-2-4-4.500"/></svg>',
    '<svg width="15" height="18" viewBox="0 0 15 18" fill="none" stroke="currentColor" stroke-width="1.500" stroke-linejoin="round"><path d="M7.500 1.500S2 7.500 2 11.200a5.500 5.500 0 0 0 11 0C13 7.500 7.500 1.500 7.500 1.500Z"/></svg>'
  ];
  document.getElementById("conduct-grid").innerHTML = (s.conduct || window.DEFAULT_CONDUCT)
    .map((r, i) => '<div class="conduct-rule"><div class="conduct-rule__icon">' + icons[i % 3] + '</div><h3>' + r.title + '</h3><p>' + r.text + '</p></div>').join("");
})();
