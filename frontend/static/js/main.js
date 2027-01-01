// Frontend scripts for the home page.

// Search box: pressing Enter goes to the Species Directory with the search text.
// (The backend person can read the ?q= value to filter the species list.)
const searchInput = document.getElementById("species-search");
if (searchInput) {
  searchInput.addEventListener("keydown", (event) => {
    if (event.key === "Enter" && searchInput.value.trim() !== "") {
      window.location.href = "species.html?q=" + encodeURIComponent(searchInput.value.trim());
    }
  });
}

// Floating fish with data-species open that species' page when clicked.
document.querySelectorAll(".fish[data-species]").forEach((fish) => {
  fish.addEventListener("click", () => {
    window.location.href = "species.html?name=" + encodeURIComponent(fish.dataset.species);
  });
});

// Example of calling the backend later:
// fetch("/api/species").then((r) => r.json()).then(console.log);
