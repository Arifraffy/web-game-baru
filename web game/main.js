// ambil container
const gamesGrid = document.getElementById("gamesGrid");

// render otomatis
games.forEach(game => {
  const card = document.createElement("div");
  card.className = "game-card";
  card.innerHTML = `
    <img src="${game.image}" alt="${game.name}" class="game-image">
    <div class="game-content">
      <h3 class="game-title">${game.name}</h3>
      <p class="game-genre">${game.genre}</p>
      <p class="game-description">${game.description}</p>
      <div class="game-price">
        <span class="price-original">${game.priceOriginal}</span>
        <span class="price-current">${game.priceCurrent}</span>
      </div>
      <button class="buy-btn">💬 Beli Sekarang</button>
    </div>
  `;
  gamesGrid.appendChild(card);
});
