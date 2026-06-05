// ===== SISTEMA DE TEMAS =====
function initTheme() {
  const html = document.documentElement;
  const themeToggle = document.getElementById('theme-toggle');
  
  // Detectar preferencia guardada o del sistema
  const savedTheme = localStorage.getItem('theme');
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  const initialTheme = savedTheme || (prefersDark ? 'dark' : 'light');
  
  function setTheme(theme) {
    if (theme === 'light') {
      html.setAttribute('data-theme', 'light');
      themeToggle.textContent = '☀️';
      localStorage.setItem('theme', 'light');
    } else {
      html.removeAttribute('data-theme');
      themeToggle.textContent = '🌙';
      localStorage.setItem('theme', 'dark');
    }
  }
  
  setTheme(initialTheme);
  
  themeToggle.addEventListener('click', () => {
    const currentTheme = html.getAttribute('data-theme');
    const newTheme = currentTheme === 'light' ? 'dark' : 'light';
    setTheme(newTheme);
  });
}

document.addEventListener('DOMContentLoaded', initTheme);

// ===== SISTEMA DE JUEGOS =====
const gameData = {
  metalSlug: {
    title: 'Metal Slug',
    description: 'El Ejército General Morden intenta conquistar el mundo. Únete a una unidad de élite para detenerlo en este épico run-and-gun. Rescata prisioneros, pilotea vehículos blindados y causa destrucción total en territorio enemigo.',
    features: [
      'Cooperativo local 2 jugadores',
      'Pixel art excelente y físicas reales',
      'Jefes legendarios y armas especiales'
    ],
    image: 'img/Metal Slug Super Vehicle-001.png',
    playUrl: 'https://store.steampowered.com/search/?term=Metal+Slug'
  },
  mortalKombat: {
    title: 'Mortal Kombat 1',
    description: 'Un torneo mortal reúne a los mejores guerreros del mundo. Liu Kang, Sonya Blade y Kano se enfrentan en combates brutales para determinar el futuro de sus dimensiones. Finalidades épicas y combate visceral.',
    features: [
      'Combate 1 contra 1 brutal',
      'Personajes emblemáticos con fatalities',
      'Modo historia y versus intenso'
    ],
    image: 'img/Mortalkombat1.png',
    playUrl: 'https://store.steampowered.com/search/?term=Mortal+Kombat+1'
  },
  streetFighter: {
    title: 'Street Fighter II',
    description: 'Ryu viaja por todo el mundo buscando rivales dignos de enfrentar. Compite contra 12 luchadores legendarios, domina combos y especiales para convertirte en campeón mundial de artes marciales.',
    features: [
      'Lucha táctica y precisa',
      'Personajes únicos: Ryu, Ken, Guile y más',
      'Modos versus y arcade desafiantes'
    ],
    image: 'img/Street Fighter II El guerrero del mundo.png',
    playUrl: 'https://store.steampowered.com/search/?term=Street+Fighter+II'
  },
  superMario: {
    title: 'Super Mario Bros.',
    description: 'La Princesa Peach es capturada por Bowser en el Castillo de Koopa. Mario y Luigi deben atravesar el reino Champiñón saltando sobre enemigos, evitando trampas y derrotando jefes para rescatar a la princesa.',
    features: [
      'Plataformas revolucionarias',
      'Power-ups icónicos y secretos',
      'Ocho mundos cada vez más desafiantes'
    ],
    image: 'img/Super_Mario_Bros._box.png',
    playUrl: 'https://store.steampowered.com/search/?term=Super+Mario+Bros'
  },
  kingOfDragons: {
    title: 'The King of Dragons',
    description: 'El Rey de los Dragones esclaviza el reino. Cuatro héroes legendarios emprenden una cruzada épica contra dragones, magos y bestias. Cooperativo para 4 jugadores en un mundo fantástico lleno de peligros.',
    features: [
      'Cuatro héroes jugables únicos',
      'Magia y armas medievales',
      'Modo cooperativo arcade clásico'
    ],
    image: 'img/The King of Dragons.png',
    playUrl: 'https://store.steampowered.com/search/?term=King+of+Dragons'
  }
};

const gameCards = document.querySelectorAll('.game-card');
const detailsPanel = document.querySelector('.game-details-panel');
const detailsImage = document.querySelector('.game-details-image');
const detailsTitle = document.querySelector('.game-details-title');
const detailsDescription = document.querySelector('.game-details-description');
const detailsList = document.querySelector('.game-details-list');
const playButton = document.querySelector('.game-play-btn');

function selectGame(gameKey) {
  const game = gameData[gameKey];
  if (!game) return;

  gameCards.forEach((card) => {
    card.classList.toggle('active', card.dataset.game === gameKey);
  });

  detailsPanel.hidden = false;
  detailsImage.src = game.image;
  detailsImage.alt = game.title;
  detailsTitle.textContent = game.title;
  detailsDescription.textContent = game.description;
  detailsList.innerHTML = game.features
    .map((feature) => `<li>${feature}</li>`)
    .join('');
  playButton.href = game.playUrl;
}

if (gameCards.length > 0) {
  gameCards.forEach((card) => {
    card.addEventListener('click', () => selectGame(card.dataset.game));
  });

  selectGame('metalSlug');
}
