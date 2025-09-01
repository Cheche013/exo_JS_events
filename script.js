document.addEventListener('DOMContentLoaded', () => {
  feature1bis_footerClickCounter();
});

function feature1bis_footerClickCounter() {
  const footer = document.querySelector('footer');
  let count = 0; // compteur de clics

  if (!footer) {
    console.warn(' Footer introuvable.');
    return;
  }

  footer.addEventListener('click', () => {
    count += 1; // on ajoute +1
    console.log(`clic numéro ${count}`);
  });
}

document.addEventListener('DOMContentLoaded', () => {
  feature2_toggleNavbar();
});

function feature2_toggleNavbar() {
  const btn = document.querySelector('.navbar .navbar-toggler');
  const header = document.getElementById('navbarHeader');

  if (!btn || !header) {
    console.warn(' Impossible de trouver le bouton ou le header.');
    return;
  }

  btn.addEventListener('click', () => {
    header.classList.toggle('collapse');
  });
}

// carte 1 deviens rouge 
document.addEventListener('DOMContentLoaded', () => {
  feature3_firstCardEditRed();
});

function feature3_firstCardEditRed() {
  const cards = document.querySelectorAll('.card');
  const firstCard = cards[0]; 

  if (!firstCard) {
    console.warn(' Pas de card trouvée.');
    return;
  }

  const editBtn = firstCard.querySelector('.btn-group .btn:nth-child(2)');
  const text = firstCard.querySelector('.card-text');

  if (!editBtn || !text) {
    console.warn(' Pas trouvé bouton Edit ou texte.');
    return;
  }

  editBtn.addEventListener('click', () => {
    text.style.color = 'red';
  });
}

// carte 2 deviens verte
document.addEventListener('DOMContentLoaded', () => {
  feature4_secondCardEditGreenToggle();
});

function feature4_secondCardEditGreenToggle() {
  const cards = document.querySelectorAll('.card');
  const secondCard = cards[1]; // la deuxième card

  if (!secondCard) {
    console.warn(' Pas de deuxième card trouvée.');
    return;
  }

  const editBtn = secondCard.querySelector('.btn-group .btn:nth-child(2)');
  const text = secondCard.querySelector('.card-text');

  if (!editBtn || !text) {
    console.warn(' Pas trouvé bouton Edit ou texte pour la 2ème card.');
    return;
  }

  editBtn.addEventListener('click', () => {
    if (text.style.color === 'green') {
      text.style.color = ''; // revient à la couleur par défaut
    } else {
      text.style.color = 'green';
    }
  });
}

// plus de design
document.addEventListener('DOMContentLoaded', () => {
  feature5_toggleBootstrapOnNavbarDblclick();
});

function feature5_toggleBootstrapOnNavbarDblclick() {
  const navbar = document.querySelector('.navbar');
  let bootstrapLink = document.querySelector('link[rel="stylesheet"][href*="bootstrap"]');

  // si jamais on ne trouve pas par href, on prend le premier <link rel="stylesheet">
  if (!bootstrapLink) {
    bootstrapLink = document.querySelector('link[rel="stylesheet"]');
  }

  if (!navbar || !bootstrapLink) {
    console.warn(' Navbar ou lien Bootstrap introuvable.');
    return;
  }

  navbar.addEventListener('dblclick', () => {
    bootstrapLink.disabled = !bootstrapLink.disabled;
    console.log(`Bootstrap ${bootstrapLink.disabled ? 'désactivé' : 'activé'}`);
  });
}

// effet "bug" sur la touche view sur la carte 1
document.addEventListener('DOMContentLoaded', () => {
  feature6_viewHoverShrink();
});

function feature6_viewHoverShrink() {
  const firstCard = document.querySelector('.card');
  if (!firstCard) return;

  const viewBtn = firstCard.querySelector('.btn-group .btn:nth-child(1)');
  const text = firstCard.querySelector('.card-text');
  const img = firstCard.querySelector('.card-img-top');

  if (!viewBtn || !text || !img) {
    console.warn(' Bouton View, texte ou image introuvable.');
    return;
  }

  const toggleShrink = () => {
    text.classList.toggle('collapse');
    img.style.width = (img.style.width === '20%') ? '' : '20%';
  };

  viewBtn.addEventListener('mouseenter', toggleShrink);
  viewBtn.addEventListener('mouseleave', toggleShrink);
}

// Maintenant sur toutes
document.addEventListener('DOMContentLoaded', () => {
  feature6_viewHoverShrinkAll();
});

function feature6_viewHoverShrinkAll() {
  const cards = document.querySelectorAll('.card');

  cards.forEach((card, index) => {
    const viewBtn = card.querySelector('.btn-group .btn:nth-child(1)');
    const text = card.querySelector('.card-text');
    const img = card.querySelector('.card-img-top');

    if (!viewBtn || !text || !img) {
      console.warn(` Problème dans la card ${index + 1}`);
      return;
    }

    const toggleShrink = () => {
      text.classList.toggle('collapse');
      img.style.width = (img.style.width === '20%') ? '' : '20%';
    };

    viewBtn.addEventListener('mouseenter', toggleShrink);
    viewBtn.addEventListener('mouseleave', toggleShrink);
  });
}

// inversement des cartes 
document.addEventListener('DOMContentLoaded', () => {
  feature7_rotateCardsRight();
});

function feature7_rotateCardsRight() {
  // 1) conteneur des cards (la grille)
  const cardsContainer =
    document.querySelector('.album .row') || document.querySelector('.row');

  // 2) bouton gris ==> (généralement .btn.btn-secondary)
  // Si jamais il y en a plusieurs, on prend le premier
  const btnRight = document.querySelector('.btn.btn-secondary')
                 || document.querySelectorAll('.btn.btn-secondary')[0];

  if (!cardsContainer || !btnRight) {
    console.warn(' Impossible de trouver le container des cards ou le bouton ==>.');
    return;
  }

  btnRight.addEventListener('click', () => {
    // On relit la liste à chaque clic (elle change quand on déplace)
    const cards = cardsContainer.querySelectorAll('.col-md-4');
    const last = cards[cards.length - 1];
    const first = cards[0];

    if (last && first) {
      // 3) déplacer la dernière avant la première
      cardsContainer.insertBefore(last, first);
    }
  });
}

// autre sens 
document.addEventListener('DOMContentLoaded', () => {
  feature8_rotateCardsLeft();
});

function feature8_rotateCardsLeft() {
  const cardsContainer =
    document.querySelector('.album .row') || document.querySelector('.row');

  const btnLeft = document.querySelector('.btn.btn-primary')
                || document.querySelectorAll('.btn.btn-primary')[0];

  if (!cardsContainer || !btnLeft) {
    console.warn(' Impossible de trouver le container des cards ou le bouton <==.');
    return;
  }

  btnLeft.addEventListener('click', (event) => {
    event.preventDefault(); // bloque l’ouverture du lien

    const first = cardsContainer.querySelector('.col-md-4');

    if (first) {
      cardsContainer.appendChild(first); // déplace la 1ère card à la fin
    }
  });
}

// a,y,p,b
document.addEventListener('DOMContentLoaded', () => {
  feature9_keyboardLayoutOnLogo();
});

function feature9_keyboardLayoutOnLogo() {
  const logo = document.querySelector('.navbar-brand');
  const body = document.querySelector('body');

  if (!logo) {
    console.warn('⚠️ Logo introuvable.');
    return;
  }

  // rendre le logo focusable sans toucher au HTML
  logo.setAttribute('tabindex', '0');

  logo.addEventListener('keypress', (event) => {
    body.className = ''; // reset des classes

    switch (event.key) {
      case 'a':
        body.classList.add('container', 'row', 'col-4');
        console.log('⌨️ a → 4 colonnes à gauche');
        break;
      case 'y':
        body.classList.add('container', 'row', 'col-4', 'offset-md-4');
        console.log('⌨️ y → 4 colonnes au milieu');
        break;
      case 'p':
        body.classList.add('container', 'row', 'col-4', 'offset-md-8');
        console.log('⌨️ p → 4 colonnes à droite');
        break;
      case 'b':
        console.log('⌨️ b → reset normal');
        break;
      default:
        console.log(`⌨️ touche "${event.key}" ignorée`);
    }
  });
}
