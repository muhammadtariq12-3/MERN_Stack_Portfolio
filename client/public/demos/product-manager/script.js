const initialProducts = [
  ["Laptop", 45000, "Lightweight laptop for work and study."],
  ["Mobile", 28500, "A reliable smartphone with a bright display."],
  ["Headphones", 4200, "Comfortable wireless audio for everyday use."],
  ["Keyboard", 2500, "Compact keyboard with responsive keys."],
  ["Mouse", 1500, "Ergonomic mouse with adjustable sensitivity."],
  ["Monitor", 32000, "Crisp display for work, design, and gaming."],
  ["Tablet", 22000, "Portable touchscreen for notes and media."],
  ["Smart Watch", 7800, "Track activity and notifications on the go."],
  ["Speaker", 3600, "Clear, room-filling sound in a compact size."],
  ["Camera", 39000, "Capture detailed photos and video."],
  ["Backpack", 3200, "Everyday bag with a padded laptop pocket."],
  ["Power Bank", 1800, "Portable charging for your devices."],
];

let products = initialProducts.map(([name, price, desc], index) => ({
  id: index + 1,
  name,
  price,
  desc,
}));
let selected = new Set();
let filters = { search: "", min: "", max: "", sort: "" };

const container = document.querySelector("#container");
const count = document.querySelector("#count");
const selectAll = document.querySelector("#select-all");
const deleteButton = document.querySelector("#delete-selected");
const selectedCount = document.querySelector("#selected-count");
const modal = document.querySelector("#modal");
const form = document.querySelector("#product-form");
const priceInput = document.querySelector("#price");
const priceError = document.querySelector("#price-error");

function visibleProducts() {
  const term = filters.search.toLocaleLowerCase();
  const min = filters.min === "" ? null : Number(filters.min);
  const max = filters.max === "" ? null : Number(filters.max);
  const result = products.filter((product) =>
    product.name.toLocaleLowerCase().includes(term)
    && (min === null || product.price >= min)
    && (max === null || product.price <= max)
  );

  if (filters.sort === "low") result.sort((a, b) => a.price - b.price);
  if (filters.sort === "high") result.sort((a, b) => b.price - a.price);
  return result;
}

function render() {
  const shown = visibleProducts();
  container.replaceChildren();
  count.textContent = String(shown.length);

  if (shown.length === 0) {
    const empty = document.createElement("p");
    empty.className = "empty-state";
    empty.textContent = products.length ? "No products match these filters." : "No products yet. Add one to get started.";
    container.append(empty);
  } else {
    for (const product of shown) {
      const card = document.createElement("article");
      card.className = `product-card${selected.has(product.id) ? " selected" : ""}`;

      const checkbox = document.createElement("input");
      checkbox.type = "checkbox";
      checkbox.checked = selected.has(product.id);
      checkbox.setAttribute("aria-label", `Select ${product.name}`);
      checkbox.addEventListener("change", () => {
        if (checkbox.checked) selected.add(product.id);
        else selected.delete(product.id);
        render();
      });

      const icon = document.createElement("div");
      icon.className = "product-icon";
      icon.setAttribute("aria-hidden", "true");
      icon.textContent = product.name.charAt(0).toUpperCase();

      const title = document.createElement("h2");
      title.textContent = product.name;

      const description = document.createElement("p");
      description.textContent = product.desc;

      const price = document.createElement("p");
      price.className = "product-price";
      price.textContent = new Intl.NumberFormat("en-US", {
        style: "currency",
        currency: "USD",
        maximumFractionDigits: 0,
      }).format(product.price);

      card.append(checkbox, icon, title, description, price);
      container.append(card);
    }
  }

  const visibleIds = shown.map((product) => product.id);
  const selectedVisible = visibleIds.filter((id) => selected.has(id)).length;
  selectAll.checked = visibleIds.length > 0 && selectedVisible === visibleIds.length;
  selectAll.indeterminate = selectedVisible > 0 && selectedVisible < visibleIds.length;
  deleteButton.disabled = selected.size === 0;
  selectedCount.textContent = selected.size ? `(${selected.size})` : "";
}

function applyFilters() {
  const min = document.querySelector("#min").value.trim();
  const max = document.querySelector("#max").value.trim();
  if ((min && Number(min) < 0) || (max && Number(max) < 0)) {
    window.alert("Prices must be zero or higher.");
    return;
  }
  if (min && max && Number(min) > Number(max)) {
    window.alert("Minimum price cannot be greater than maximum price.");
    return;
  }

  filters = {
    search: document.querySelector("#search").value.trim(),
    min,
    max,
    sort: document.querySelector("#sort").value,
  };
  render();
}

function validatePrice() {
  const price = Number(priceInput.value);
  const valid = priceInput.value !== "" && Number.isInteger(price) && price >= 1000 && price <= 50000;
  priceInput.setCustomValidity(valid || priceInput.value === "" ? "" : "Enter a whole-number price from 1,000 to 50,000.");
  priceError.textContent = valid || priceInput.value === "" ? "" : "Enter a whole-number price from 1,000 to 50,000.";
  return valid;
}

document.querySelector("#filter").addEventListener("click", applyFilters);
document.querySelector("#search").addEventListener("keydown", (event) => {
  if (event.key === "Enter") applyFilters();
});
document.querySelector("#min").addEventListener("keydown", (event) => {
  if (event.key === "Enter") applyFilters();
});
document.querySelector("#max").addEventListener("keydown", (event) => {
  if (event.key === "Enter") applyFilters();
});
document.querySelector("#sort").addEventListener("change", applyFilters);
selectAll.addEventListener("change", () => {
  for (const product of visibleProducts()) {
    if (selectAll.checked) selected.add(product.id);
    else selected.delete(product.id);
  }
  render();
});
deleteButton.addEventListener("click", () => {
  products = products.filter((product) => !selected.has(product.id));
  selected.clear();
  render();
});

function openModal() {
  form.reset();
  priceError.textContent = "";
  priceInput.setCustomValidity("");
  modal.showModal();
  document.querySelector("#name").focus();
}

document.querySelector("#open-modal").addEventListener("click", openModal);
document.querySelector("#close-modal").addEventListener("click", () => modal.close());
document.querySelector("#cancel-modal").addEventListener("click", () => modal.close());
priceInput.addEventListener("input", validatePrice);

form.addEventListener("submit", (event) => {
  event.preventDefault();
  if (!form.reportValidity() || !validatePrice()) return;

  products.unshift({
    id: Date.now(),
    name: document.querySelector("#name").value.trim(),
    price: Number(priceInput.value),
    desc: document.querySelector("#desc").value.trim(),
  });
  form.reset();
  filters = { search: "", min: "", max: "", sort: "" };
  document.querySelector("#search").value = "";
  document.querySelector("#min").value = "";
  document.querySelector("#max").value = "";
  document.querySelector("#sort").value = "";
  modal.close();
  render();
});

modal.addEventListener("click", (event) => {
  if (event.target === modal) modal.close();
});

render();
