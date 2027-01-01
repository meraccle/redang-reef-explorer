(function () {
  const arena = document.getElementById("quiz-arena");
  if (!arena) return;

  const SPECIES = [
    { slug: "clownfish", sci: "Amphiprion ocellaris", common: "Ocellaris Clownfish",
      role: "Defends host anemones against predatory butterflyfish, fans water to oxygenate tentacles, and excretes ammonia providing vital nitrogenous nourishment to zooxanthellae." },
    { slug: "moray-eel", sci: "Muraenidae", common: "Moray Eel",
      role: "Nocturnal crevice hunter that keeps populations of small reef fishes, crabs and octopus in balance." },
    { slug: "titan-triggerfish", sci: "Balistoides viridescens", common: "Titan Triggerfish",
      role: "Powerful-jawed predator that crunches sea urchins, crabs and molluscs, limiting numbers of reef-eroding grazers." },
    { slug: "barracuda", sci: "Sphyraena barracuda", common: "Great Barracuda",
      role: "Open-water apex hunter that culls weak and sick fish, keeping prey schools healthy and the food web balanced." },
    { slug: "goatfish", sci: "Upeneus sulphureus", common: "Sulphur Goatfish",
      role: "Probes sandy bottoms with chin barbels, turning over sediment and exposing buried invertebrates to other feeders." },
    { slug: "blacktip-reef-shark", sci: "Carcharhinus melanopterus", common: "Blacktip Reef Shark",
      role: "Shallow-reef mesopredator that regulates fish populations and keeps the reef food web balanced." },
    { slug: "damselfish", sci: "Pomacentridae", common: "Damselfish",
      role: "Tends and fiercely defends algal gardens on dead coral, shaping algal diversity and reef space." },
    { slug: "butterflyfish", sci: "Chaetodontidae", common: "Butterflyfish",
      role: "Picks at coral polyps and small invertebrates; healthy pairs are a classic indicator of a thriving coral reef." },
    { slug: "angelfish", sci: "Pomacanthidae", common: "Angelfish",
      role: "Grazes on sponges and tunicates, preventing them from overgrowing and smothering corals." },
    { slug: "parrotfish", sci: "Scaridae", common: "Parrotfish",
      role: "Scrapes algae off reef surfaces so corals can grow, and excretes fine white sand." }
  ];

  const PROMPT = "Identify this iconic Redang specimen and select its primary ecological contribution in preserving coral biodiversity:";
  const $ = (id) => document.getElementById(id);
  const shuffle = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const CHECK = '<svg class="opt__check" width="18" height="18" viewBox="0 0 18 18"><circle cx="9" cy="9" r="9" fill="currentColor"/><path d="M5.200 9.200l2.500 2.500 5-5.200" fill="none" stroke="#003731" stroke-width="1.800" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  const RING  = '<svg class="opt__ring" width="17" height="17" viewBox="0 0 17 17" fill="none" stroke="currentColor" stroke-width="1.300"><circle cx="8.500" cy="8.500" r="7.500"/></svg>';

  let questions, index, picked, score;

  function build() {
    questions = shuffle(SPECIES).map((sp) => {
      const wrong = shuffle(SPECIES.filter((o) => o !== sp)).slice(0, 3);
      return { sp, options: shuffle([sp].concat(wrong)) };
    });
    index = 0; picked = null; score = 0;
    $("q-total").textContent = questions.length;
    $("quiz-result").hidden = true; arena.hidden = false;
    render();
  }

  function render() {
    const q = questions[index], letters = "ABCD";
    picked = null;
    $("q-num").textContent = index + 1;
    $("q-fill").style.width = ((index + 1) / questions.length * 100) + "%";
    $("q-track").setAttribute("aria-valuenow", Math.round((index + 1) / questions.length * 100));
    $("q-prompt").textContent = PROMPT;
    $("quiz-img").src = "../static/images/species-" + q.sp.slug + ".png";
    $("btn-next").disabled = true;
    $("btn-next-label").textContent = index === questions.length - 1 ? "Finish" : "Next";
    $("q-options").innerHTML = q.options.map((o, i) =>
      '<button type="button" class="opt" role="radio" aria-checked="false" data-i="' + i + '">' +
        '<span class="opt__letter">' + letters[i] + '</span>' +
        '<span class="opt__body"><span class="opt__head"><span class="opt__head-text"><b>' + o.sci + '</b> <i>(' + o.common + ')</i></span>' + RING + CHECK + '</span>' +
        '<span class="opt__desc">' + o.role + '</span></span></button>').join("");
  }

  $("q-options").addEventListener("click", (e) => {
    const btn = e.target.closest(".opt"); if (!btn) return;
    picked = +btn.dataset.i;
    $("q-options").querySelectorAll(".opt").forEach((b) => {
      const on = b === btn; b.classList.toggle("opt--selected", on); b.setAttribute("aria-checked", on);
    });
    $("btn-next").disabled = false;
  });

  function advance() {
    if (picked !== null && questions[index].options[picked] === questions[index].sp) score++;
    if (index < questions.length - 1) { index++; render(); return; }
    finish();
  }
  $("btn-next").addEventListener("click", advance);
  $("btn-skip").addEventListener("click", () => { picked = null; advance(); });
  $("btn-restart").addEventListener("click", build);

  function finish() {
    arena.hidden = true; $("quiz-result").hidden = false;
    $("res-score").textContent = score; $("res-total").textContent = questions.length;
    const pct = score / questions.length;
    $("res-msg").textContent = pct >= 0.8 ? "Outstanding! You're ready to be a Digital Reef Ranger."
      : pct >= 0.5 ? "Nice work. Revisit the Species Directory and try again for a higher rank."
      : "Good start. Explore the Species Directory, then give the quiz another go.";
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  build();
})();
