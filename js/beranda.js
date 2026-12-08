"use strict";

const DATA_URL = "data/menu.json";

const highlightGrid = document.querySelector("#highlight-grid");

// Membuat kartu menu favorit
function createHighlightCard(item) {
  const card = document.createElement("article");
  card.className = "highlight-card";

  const image = document.createElement("img");
  image.src = item.image;
  image.alt = item.name;
  image.loading = "lazy";

  const body = document.createElement("div");
  body.className = "card-body";

  const category = document.createElement("span");
  category.className = "lencana";
  category.textContent = item.category;

  const name = document.createElement("h3");
  name.textContent = item.name;

  const description = document.createElement("p");
  description.textContent = item.description;

  body.append(category, name, description);
  card.append(image, body);

  return card;
}

// Membuat pesan kosong / gagal
function createEmptyState(message) {
  const empty = document.createElement("p");
  empty.className = "state-box";
  empty.textContent = message;

  return empty;
}

// Mengambil menu favorit dari menu.json
async function loadHighlights() {
  try {
    const response = await fetch(DATA_URL);

    if (!response.ok) {
      throw new Error(`HTTP status ${response.status}`);
    }

    const daftarMenu = await response.json();
    const favorit = daftarMenu.filter((item) => item.featured);

    highlightGrid.replaceChildren();

    if (favorit.length === 0) {
      highlightGrid.append(createEmptyState("Belum ada menu favorit."));
      return;
    }

    favorit.forEach((item) => {
      highlightGrid.append(createHighlightCard(item));
    });
  } catch (error) {
    highlightGrid.replaceChildren(
      createEmptyState(`Menu favorit gagal dimuat: ${error.message}`)
    );
  }
}

loadHighlights();
