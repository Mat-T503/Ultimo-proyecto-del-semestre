const gameData = {
  metalSlug: {
    title: 'Metal Slug',
    description: 'Acción frenética en un clásico run-and-gun de arcade. Enfrenta oleadas de enemigos, rescata prisioneros y usa vehículos blindados para avanzar.',
    features: [
      'Cooperativo local 2 jugadores',
      'Pixel art con explosiones épicas',
      'Jefes legendarios y armas especiales'
    ],
    image: 'img/Metal Slug Super Vehicle-001.png',
    playUrl: 'https://store.steampowered.com/search/?term=Metal+Slug'
  },
  mortalKombat: {
    title: 'Mortal Kombat 1',
    description: 'Pelea icónica de los 90 con personajes inolvidables y fatalidades brutales. Siente el combate clásico en su máxima expresión.',
    features: [
      'Combate 1 contra 1 intenso',
      'Personajes emblemáticos',
      'Movimientos especiales y fatalities'
    ],
    image: 'img/Mortalkombat1.png',
    playUrl: 'https://store.steampowered.com/search/?term=Mortal+Kombat+1'
  },
  streetFighter: {
    title: 'Street Fighter II',
    description: 'Un estándar de los juegos de lucha. Domina combos, contraataques y rivales de todo el mundo para convertirte en campeón.',
    features: [
      'Control preciso y táctico',
      'Rivales clásicos como Ryu y Chun-Li',
      'Modo versus retro'
    ],
    image: 'img/Street Fighter II El guerrero del mundo.png',
    playUrl: 'https://store.steampowered.com/search/?term=Street+Fighter+II'
  },
  superMario: {
    title: 'Super Mario Bros.',
    description: 'Salta, corre y rescata a la princesa en uno de los videojuegos más queridos. Un viaje clásico por mundos llenos de diversión.',
    features: [
      'Plataformas atemporales',
      'Power-ups memorables',
      'Diseño de niveles ingenioso'
    ],
    image: 'img/Super_Mario_Bros._box.png',
    playUrl: 'https://store.steampowered.com/search/?term=Super+Mario+Bros'
  },
  kingOfDragons: {
    title: 'The King of Dragons',
    description: 'Aventura de acción y fantasía con héroes legendarios. Enfrenta dragones, magos y bestias en un mundo épico.',
    features: [
      'Varios héroes jugables',
      'Magia y combate cuerpo a cuerpo',
      'Jefes épicos de fantasía'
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
