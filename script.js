const searchInputs = document.querySelectorAll("[data-search-input]");
const cards = Array.from(document.querySelectorAll("[data-search]"));
function runSearch(value) {
  const query = value.trim().toLowerCase();
  cards.forEach((card) => {
    const haystack = `${card.textContent} ${card.dataset.search}`.toLowerCase();
    card.classList.toggle("hidden", query !== "" && !haystack.includes(query));
  });
}
searchInputs.forEach((input) => {
  input.addEventListener("input", (event) => runSearch(event.target.value));
});
document.querySelectorAll("[data-search-form]").forEach((form) => {
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const input = form.querySelector("[data-search-input]");
    runSearch(input ? input.value : "");
    document.querySelector("[data-results]")?.scrollIntoView({ behavior: "smooth" });
  });
});