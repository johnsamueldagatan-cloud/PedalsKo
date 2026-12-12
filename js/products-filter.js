(() => {
  const form = document.querySelector("#filter-form");
  const searchInput = document.querySelector("#part-search");
  const cards = [...document.querySelectorAll(".parts-card")];
  const componentChecks = [...form.querySelectorAll("fieldset:nth-of-type(1) input[type='checkbox']")];
  const bikeTypeChecks = [...form.querySelectorAll("fieldset:nth-of-type(2) input[type='checkbox']")];
  const resultsHeading = document.querySelector(".results-topline h2");
  const resultCount = document.querySelector(".result-count");
  const productGrid = document.querySelector(".product-grid");
  if (!form || !cards.length) return;

  const normalize = value => value.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim().replace(/s$/, "");
  const selectedValues = checks => checks.filter(input => input.checked)
    .map(input => normalize(input.closest("label").textContent));

  // Keep the existing Shifters default selection, but make every option functional.
  const emptyMessage = document.createElement("p");
  emptyMessage.className = "no-products-message";
  emptyMessage.textContent = "No products match your filters. Try changing your search or selections.";
  emptyMessage.hidden = true;
  productGrid?.parentElement?.append(emptyMessage);

  function applyFilters() {
    const query = searchInput.value.trim().toLowerCase();
    const components = selectedValues(componentChecks);
    const bikeTypes = selectedValues(bikeTypeChecks);
    let visibleCount = 0;

    cards.forEach(card => {
      const category = normalize(card.querySelector(".product-category")?.textContent || "");
      const bikeType = normalize(card.querySelector(".part-tag")?.textContent || "");
      const searchableText = [
        card.querySelector("h3")?.textContent,
        card.querySelector(".product-code")?.textContent,
        card.querySelector(".product-category")?.textContent,
        card.querySelector(".part-tag")?.textContent
      ].join(" ").toLowerCase();

      const matchesComponent = !components.length || components.includes(category);
      const matchesBikeType = !bikeTypes.length || bikeTypes.includes(bikeType);
      const matchesSearch = !query || searchableText.includes(query);
      const visible = matchesComponent && matchesBikeType && matchesSearch;

      card.hidden = !visible;
      if (visible) visibleCount++;
    });

    document.querySelectorAll(".category-section").forEach(section => {
      section.hidden = !section.querySelector(".parts-card:not([hidden])");
    });

    const selectedComponentLabels = componentChecks
      .filter(input => input.checked)
      .map(input => input.closest("label").textContent.trim());
    resultsHeading.textContent = selectedComponentLabels.length === 1
      ? selectedComponentLabels[0]
      : selectedComponentLabels.length > 1 ? "Matching products" : "All products";

    resultCount.textContent = `Showing ${visibleCount} ${visibleCount === 1 ? "product" : "products"}`;
    emptyMessage.hidden = visibleCount !== 0;
  }

  form.addEventListener("input", applyFilters);
  form.addEventListener("change", applyFilters);
  form.addEventListener("reset", () => requestAnimationFrame(applyFilters));
  applyFilters();
})();