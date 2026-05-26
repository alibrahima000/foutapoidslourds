import React, { useState, useEffect } from 'react';

// --- DONNÉES DU CATALOGUE (10 PIÈCES DE RECHANGE ET D'ENTRETIEN POUR POIDS LOURDS) ---
const PRODUCTS_DATA = [
  {
    id: 1,
    title: "Jeu de Plaquettes de Frein WABCO - Scania / Volvo",
    ref: "OEM-29174",
    desc: "Jeu complet de 4 plaquettes de frein d'origine WABCO pour étriers à disque. Matériau de friction premium pour endurance maximale sous forte charge.",
    price: 110.0,
    category: "freinage",
    specs: {
      "Marque": "WABCO",
      "Compatibilité": "Scania R/S, Volvo FH/FM, Renault T",
      "Position": "Essieu Avant ou Arrière",
      "Inclus": "Témoins d'usure et accessoires"
    },
    image: "/assets/plaquettes.png"
  },
  {
    id: 2,
    title: "Filtre à Carburant Séparateur d'Eau - Volvo / Renault",
    ref: "OEM-21380488",
    desc: "Élément filtrant d'origine Volvo de rechange pour décanteur de carburant. Élimine l'eau et les impuretés pour protéger les injecteurs haute pression.",
    price: 45.0,
    category: "moteur",
    specs: {
      "Marque": "Purflux / Volvo",
      "Type": "Filtre à visser (Spin-on)",
      "Capacité": "Haute efficacité coalescente",
      "Compatibilité": "Moteurs D11, D13, DTI11, DTI13"
    },
    image: "/assets/filtre_carburant.png"
  },
  {
    id: 3,
    title: "Filtre à Air Moteur Haute Capacité - MAN / Mercedes",
    ref: "OEM-C331600",
    desc: "Filtre à air de rechange Mann-Filter pour moteurs de gros cylindres. Assure une filtration maximale de l'air d'admission pour préserver le moteur.",
    price: 85.0,
    category: "moteur",
    specs: {
      "Marque": "Mann-Filter",
      "Dimensions": "Hauteur 540 mm, Diamètre 300 mm",
      "Matériau": "Média filtrant ignifugé",
      "Compatibilité": "MAN TGX, Mercedes Actros Euro 6"
    },
    image: "/assets/filtre_air.png"
  },
  {
    id: 4,
    title: "Batterie Poids Lourds Varta Promotive Silver 12V 225Ah",
    ref: "OEM-725103115",
    desc: "Batterie de rechange professionnelle sans entretien. Conçue pour une puissance de démarrage de 1150A et une résistance extrême aux vibrations.",
    price: 280.0,
    category: "electricite",
    specs: {
      "Marque": "Varta (Clarios)",
      "Tension": "12 Volts (Besoin de 2 pour 24V)",
      "Capacité": "225 Ah / CCA 1150A",
      "Technologie": "Grille PowerFrame renforcée"
    },
    image: "/assets/batterie.png"
  },
  {
    id: 5,
    title: "Amortisseur de Cabine Pneumatique Sachs - Renault T",
    ref: "OEM-311394",
    desc: "Amortisseur de rechange de cabine avec ressort pneumatique intégré. Absorbe parfaitement les oscillations pour un confort de conduite exceptionnel.",
    price: 140.0,
    category: "suspension",
    specs: {
      "Marque": "Sachs / ZF",
      "Position": "Arrière Cabine",
      "Type": "Pneumatique amorti",
      "Compatibilité": "Renault Trucks T/K/C-Range, Volvo FH4"
    },
    image: "/assets/amortisseur.png"
  },
  {
    id: 6,
    title: "Optique de Projecteur Principal H7/H1 - Renault Premium/D",
    ref: "OEM-7420862038",
    desc: "Optique de phare avant gauche de rechange. Conception étanche renforcée en polycarbonate résistant aux impacts et aux projections.",
    price: 245.0,
    category: "electricite",
    specs: {
      "Marque": "Valeo / Renault",
      "Côté": "Gauche (Conducteur)",
      "Fonctions": "Feu de croisement, route, clignotant",
      "Homologation": "ECE Europe"
    },
    image: "/assets/projecteur.png"
  },
  {
    id: 7,
    title: "Courroie Poly-V d'Entraînement Moteur Gates",
    ref: "OEM-8PK1635",
    desc: "Courroie trapézoïdale nervurée de rechange pour l'entraînement de l'alternateur, de la pompe à eau et du compresseur de climatisation.",
    price: 35.0,
    category: "moteur",
    specs: {
      "Marque": "Gates Heavy Duty",
      "Profil": "8 Stries / Longueur 1635 mm",
      "Matériau": "EPDM renforcé aramide",
      "Compatibilité": "Volvo D13, Scania DC13"
    },
    image: "https://images.unsplash.com/photo-1530047625168-4b29ab7ceb46?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 8,
    title: "Cartouche de Dessiccateur d'Air Knorr-Bremse",
    ref: "OEM-II39763F",
    desc: "Cartouche de rechange coalescente d'origine pour système de traitement d'air (APM/E-APU). Filtre l'huile et l'humidité du circuit d'air comprimé.",
    price: 65.0,
    category: "electricite",
    specs: {
      "Marque": "Knorr-Bremse",
      "Type": "Coalescente (Oil Separator)",
      "Filetage": "M39 x 1.5",
      "Pression max": "14 Bar"
    },
    image: "https://images.unsplash.com/photo-1518640467707-6811f4a6ab73?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 9,
    title: "Rotule de Direction / Joint de Barre Lemförder",
    ref: "OEM-1454502",
    desc: "Rotule de direction de rechange haute résistance pour train avant. Filetage précis et soufflet de protection étanche pour une durabilité extrême.",
    price: 115.0,
    category: "suspension",
    specs: {
      "Marque": "Lemförder / ZF",
      "Position": "Barre d'accouplement avant",
      "Filetage": "M30 x 1.5 RH",
      "Garantie": "2 ans"
    },
    image: "https://images.unsplash.com/photo-155215695-3004980ad54e?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 10,
    title: "Valve de Relais de Freinage ABS / EBS WABCO",
    ref: "OEM-4721950180",
    desc: "Modulateur / valve de rechange électronique ABS/EBS pour régulation ultra-rapide de la pression de freinage des roues.",
    price: 185.0,
    category: "freinage",
    specs: {
      "Marque": "WABCO",
      "Tension": "24 Volts",
      "Pression de service": "10 Bar max",
      "Certification": "ECE R13"
    },
    image: "https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?auto=format&fit=crop&w=600&q=80"
  }
];

// Helper pour convertir et formater les prix en Franc CFA (1 EUR = 655.957 FCFA)
const formatCFA = (priceInEUR) => {
  const cfaAmount = Math.round(priceInEUR * 655.957);
  return cfaAmount.toLocaleString('fr-FR') + ' CFA';
};

function App() {
  // --- États de l'application ---
  const [splashFading, setSplashFading] = useState(false);
  const [showSplash, setShowSplash] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('tous');
  const [activeProductId, setActiveProductId] = useState(null);
  
  // Panier & Modals
  const [cart, setCart] = useState([]);
  const [activeModal, setActiveModal] = useState(null); // 'cart', 'checkout', 'success'
  const [paymentProcessing, setPaymentProcessing] = useState(false);

  // Horloge en temps réel pour la barre de statut
  const [currentTime, setCurrentTime] = useState(
    new Date().toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' })
  );

  // Toast de confirmation d'ajout au panier
  const [cartToast, setCartToast] = useState(null); // { name: string } or null

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(
        new Date().toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' })
      );
    }, 10000);
    return () => clearInterval(timer);
  }, []);

  // Gérer l'arrêt du Splash Screen après transition
  const handleContinue = () => {
    setSplashFading(true);
    setTimeout(() => {
      setShowSplash(false);
    }, 800);
  };

  // Ajouter un produit au panier
  const handleAddToCart = () => {
    if (!activeProductId) return;
    const product = PRODUCTS_DATA.find(p => p.id === activeProductId);
    if (!product) return;
    handleAddToCartFromCard(product);
  };

  // Ajouter un produit spécifique directement depuis sa carte
  const handleAddToCartFromCard = (product) => {
    setCart(prevCart => {
      const existing = prevCart.find(item => item.product.id === product.id);
      if (existing) {
        return prevCart.map(item => 
          item.product.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prevCart, { product, quantity: 1 }];
    });
    // Afficher le toast de confirmation
    setCartToast({ name: product.title });
    setTimeout(() => setCartToast(null), 1800);
  };

  // Supprimer/réduire un produit du panier
  const handleUpdateQuantity = (productId, change) => {
    setCart(prevCart => {
      return prevCart.map(item => {
        if (item.product.id === productId) {
          const newQty = item.quantity + change;
          return newQty > 0 ? { ...item, quantity: newQty } : null;
        }
        return item;
      }).filter(Boolean);
    });
  };

  // Simulation de paiement
  const handlePaySubmit = (e) => {
    e.preventDefault();
    setPaymentProcessing(true);
    setTimeout(() => {
      setPaymentProcessing(false);
      setCart([]);
      setActiveModal('success');
    }, 2000);
  };

  // Calculs du Panier
  const cartItemCount = cart.reduce((acc, curr) => acc + curr.quantity, 0);
  const cartTotal = cart.reduce((acc, curr) => acc + (curr.product.price * curr.quantity), 0);

  // Filtrer les pièces
  const filteredProducts = PRODUCTS_DATA.filter(product => {
    const matchesSearch = product.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          product.ref.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          product.desc.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'tous' || product.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="app-device-frame">
      {/* Fictive Status Bar de téléphone en haut de l'appareil (Wifi, Batterie, Heure) */}
      <div className="device-status-bar">
        <span>{currentTime}</span>
        <div className="status-bar-icons">
          <svg width="14" height="12" fill="currentColor" viewBox="0 0 24 24" style={{ opacity: 0.8 }}>
            <path d="M12 3c-4.97 0-9 4.03-9 9 0 2.12.74 4.07 1.97 5.61L4.35 19.4c-.39.39-.39 1.02 0 1.41.39.39 1.02.39 1.41 0l1.9-1.9C9.22 20.31 10.57 20.6 12 20.6c4.97 0 9-4.03 9-9 0-4.97-4.03-9-9-9zm0 15c-3.31 0-6-2.69-6-6s2.69-6 6-6 6 2.69 6 6-2.69 6-6 6z"/>
          </svg>
          <svg width="14" height="12" fill="currentColor" viewBox="0 0 24 24" style={{ opacity: 0.8 }}>
            <path d="M12 21l-12-12c3.31-3.31 8.69-3.31 12 0l12 12-12-12zm0-18c-4.97 0-9 4.03-9 9 0 2.12.74 4.07 1.97 5.61l-1.38 1.38c-1.38-1.74-2.22-3.92-2.22-6.31 0-5.83 4.73-10.56 10.56-10.56 2.64 0 5.04 1 6.89 2.62l-1.4 1.4c-1.44-1.26-3.35-2.02-5.46-2.02z"/>
          </svg>
          <svg width="18" height="12" fill="currentColor" viewBox="0 0 24 24" style={{ opacity: 0.8 }}>
            <path d="M17 5H3a2 2 0 00-2 2v10a2 2 0 002 2h14a2 2 0 002-2V7a2 2 0 00-2-2zm4 4v6h2V9h-2z"/>
          </svg>
        </div>
      </div>

      {/* 1. Splash Screen d'accueil animé */}
      {showSplash && (
        <div className={`splash-screen ${splashFading ? 'fade-out' : ''}`}>
          <div className="splash-logo-container">
            {/* Grand engrenage rotatif décoratif en arrière-plan */}
            <svg className="splash-gear-bg" viewBox="0 0 100 100" fill="currentColor">
              <path d="M50 35c-8.3 0-15 6.7-15 15s6.7 15 15 15 15-6.7 15-15-6.7-15-15-15zm0 26c-6.1 0-11-4.9-11-11s4.9-11 11-11 11 4.9 11 11-4.9 11-11 11z" />
              <path d="M90 47.5h-7.7c-.5-2.7-1.5-5.2-3-7.5l5.4-5.4c1-1 1-2.6 0-3.5L78.9 25.3c-1-1-2.6-1-3.5 0l-5.4 5.4c-2.3-1.5-4.8-2.5-7.5-3V20c0-1.4-1.1-2.5-2.5-2.5h-8.5c-1.4 0-2.5 1.1-2.5 2.5v7.7c-2.7.5-5.2 1.5-7.5 3l-5.4-5.4c-1-1-2.6-1-3.5 0L17.3 31.1c-1 1-1 2.6 0 3.5l5.4 5.4c-1.5 2.3-2.5 4.8-3 7.5H12c-1.4 0-2.5 1.1-2.5 2.5v8.5c0 1.4 1.1 2.5 2.5 2.5h7.7c.5 2.7 1.5 5.2 3 7.5l-5.4 5.4c-1 1-1 2.6 0 3.5l5.8 5.8c1 1 2.6 1 3.5 0l5.4-5.4c2.3 1.5 4.8 2.5 7.5 3V90c0 1.4 1.1 2.5 2.5 2.5h8.5c1.4 0 2.5-1.1 2.5-2.5v-7.7c2.7-.5 5.2-1.5 7.5-3l5.4 5.4c1 1 2.6 1 3.5 0l5.8-5.8c1-1 1-2.6 0-3.5l-5.4-5.4c1.5-2.3 2.5-4.8 3-7.5H90c1.4 0 2.5-1.1 2.5-2.5v-8.5c0-1.4-1.1-2.5-2.5-2.5zm-40 20c-9.7 0-17.5-7.8-17.5-17.5S40.3 32.5 50 32.5 67.5 40.3 67.5 50 59.7 67.5 50 67.5z" />
            </svg>
            {/* Logo de pièce détachée principal doré */}
            <svg className="splash-gear-fg" viewBox="0 0 100 100" fill="currentColor">
              <path d="M50 32c-9.9 0-18 8.1-18 18s8.1 18 18 18 18-8.1 18-18-8.1-18-18-18zm0 30c-6.6 0-12-5.4-12-12s5.4-12 12-12 12 5.4 12 12-5.4 12-12 12z" />
              <path d="M93.3 46.2l-6.9-2.2c-.6-2.4-1.6-4.7-3-6.8l4.4-5.7c.7-.9.6-2.2-.2-3L82 22.9c-.8-.8-2.1-.9-3-.2l-5.7 4.4c-2.1-1.4-4.4-2.4-6.8-3l-2.2-6.9c-.3-1-1.2-1.7-2.3-1.7H50.2c-1.1 0-2 0.7-2.3 1.7l-2.2 6.9c-2.4.6-4.7 1.6-6.8 3l-5.7-4.4c-.9-.7-2.2-.6-3 .2L22.4 28c-.8.8-.9 2.1-.2 3l4.4 5.7c-1.4 2.1-2.4 4.4-3 6.8l-6.9 2.2c-1 .3-1.7 1.2-1.7 2.3v11c0 1.1.7 2 1.7 2.3l6.9 2.2c.6 2.4 1.6 4.7 3 6.8l-4.4 5.7c-.7.9-.6 2.2.2 3L30 89.1c.8.8 2.1.9 3 .2l5.7-4.4c2.1 1.4 4.4 2.4 6.8 3l2.2 6.9c.3 1 1.2 1.7 2.3 1.7h11.8c1.1 0 2-.7 2.3-1.7l2.2-6.9c2.4-.6 4.7-1.6 6.8-3l5.7 4.4c.9.7 2.2.6 3-.2l5.6-5.6c.8-.8.9-2.1.2-3l-4.4-5.7c1.4-2.1 2.4-4.4 3-6.8l6.9-2.2c1-.3 1.7-1.2 1.7-2.3V50.2c0-1.1-.7-2-1.7-2.3zM50 64c-7.7 0-14-6.3-14-14s6.3-14 14-14 14 6.3 14 14-6.3 14-14 14z" />
            </svg>
          </div>
          <h1 className="splash-title">Poids Lourds</h1>
          <p className="splash-subtitle">Pièces Neuves Premium</p>
          <button className="splash-btn" type="button" onClick={handleContinue}>
            Continuer
          </button>
        </div>
      )}

      {/* 2. Interface Principale de Vente */}
      <div className={`app-container ${!showSplash ? 'visible' : ''}`}>
        <header className="premium-header">
          <div className="header-logo" onClick={() => setSelectedCategory('tous')}>
            <div className="logo-text">
              <h2>Poids Lourds</h2>
              <p>Pièces d'Origine Neuves</p>
            </div>
          </div>

          {/* Panier positionné en haut à droite avec pastille dorée */}
          <div className="header-meta">
            <button className="header-cart-btn" type="button" onClick={() => setActiveModal('cart')} aria-label="Voir le panier">
              <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
              </svg>
              {cartItemCount > 0 && <div className="header-cart-badge">{cartItemCount}</div>}
            </button>
          </div>
        </header>

        {/* Recherche */}
        <div className="header-search">
          <svg className="search-icon" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
          <input
            type="text"
            className="search-input"
            placeholder="Rechercher une pièce, référence..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>

        {/* Barre de filtrage par catégorie */}
        <div className="category-filter-bar">
          <button
            className={`filter-chip ${selectedCategory === 'tous' ? 'active' : ''}`}
            type="button"
            onClick={() => setSelectedCategory('tous')}
          >
            Tous
          </button>
          <button
            className={`filter-chip ${selectedCategory === 'moteur' ? 'active' : ''}`}
            type="button"
            onClick={() => setSelectedCategory('moteur')}
          >
            Moteur
          </button>
          <button
            className={`filter-chip ${selectedCategory === 'freinage' ? 'active' : ''}`}
            type="button"
            onClick={() => setSelectedCategory('freinage')}
          >
            Freinage
          </button>
          <button
            className={`filter-chip ${selectedCategory === 'suspension' ? 'active' : ''}`}
            type="button"
            onClick={() => setSelectedCategory('suspension')}
          >
            Suspension
          </button>
          <button
            className={`filter-chip ${selectedCategory === 'electricite' ? 'active' : ''}`}
            type="button"
            onClick={() => setSelectedCategory('electricite')}
          >
            Électricité
          </button>
        </div>

        {/* Grille de 10 pièces à 2 colonnes strictes */}
        <main className="products-grid">
          {filteredProducts.length > 0 ? (
            filteredProducts.map(product => (
              <div
                key={product.id}
                className={`product-card ${activeProductId === product.id ? 'selected' : ''}`}
                onClick={() => setActiveProductId(product.id)}
              >
                <div className="card-top">
                  <span className="badge-new">Neuf</span>
                  <span className="badge-stock">Garantie 2 ans</span>
                </div>

                {/* Vraies photos de pièces détachées */}
                <div className="card-visual-wrapper">
                  <img src={product.image} alt={product.title} className="card-visual-image" />
                </div>

                <div className="card-info">
                  <div>
                    {/* Référence en premier sous l'image */}
                    <p className="part-ref">
                      Réf: {product.ref}
                    </p>
                    {/* Nom de la pièce sous la référence */}
                    <h3 className="part-title">{product.title}</h3>
                  </div>

                  <div>
                    {/* Tarif Pro en bas */}
                    <div className="price-box">
                      <span className="price-label">Tarif Pro</span>
                      <span className="price-value">{formatCFA(product.price)}</span>
                    </div>

                    {/* Bouton WhatsApp clignotant */}
                    <a
                      href={`https://wa.me/33600000000?text=Bonjour%20Poids%20Lourds,%20je%20souhaite%20commander%20la%20pi%C3%A8ce%20suivante%20:%20${encodeURIComponent(product.title)}%20(R%C3%A9f%20:%20${product.ref})`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="whatsapp-btn-blink"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <svg className="whatsapp-icon" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L0 24l6.335-1.662c1.746.953 3.71 1.458 5.704 1.459h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                      </svg>
                      Commander WhatsApp
                    </a>

                    {/* Bouton "Ajouter au panier" direct sur la fiche */}
                    <button
                      className="card-add-to-cart-btn"
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setActiveProductId(product.id);
                        handleAddToCartFromCard(product);
                      }}
                    >
                      <svg width="12" height="12" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
                      </svg>
                      Ajouter au Panier
                    </button>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div style={{ gridColumn: 'span 2', textAlign: 'center', padding: '3rem', color: 'var(--text-muted)' }}>
              Aucune pièce trouvée correspondant à votre recherche.
            </div>
          )}
        </main>
      </div>

      {/* 3. Bannière d'Actions Collante au Bas de l'Écran */}
      <div className={`bottom-banner-console ${!showSplash ? 'visible' : ''}`}>
        <div className="console-left">
          <div className="cart-icon-wrapper" onClick={() => setActiveModal('cart')} style={{ cursor: 'pointer' }}>
            <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
            </svg>
            {cartItemCount > 0 && <div className="cart-icon-badge">{cartItemCount}</div>}
          </div>
          <div className="console-summary-text">
            <h3>Total Panier</h3>
            <p>{formatCFA(cartTotal)}</p>
          </div>
        </div>

        <div className="console-right-actions">
          <button
            className="action-btn"
            type="button"
            onClick={handleAddToCart}
            disabled={!activeProductId}
          >
            <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24" style={{ marginRight: '0.2rem' }}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
            </svg>
            Ajouter
          </button>
          <button
            className="action-btn action-btn-primary"
            type="button"
            onClick={() => setActiveModal('cart')}
            disabled={cart.length === 0}
          >
            Acheter
          </button>
          <button
            className="action-btn action-btn-success"
            type="button"
            onClick={() => setActiveModal('checkout')}
            disabled={cart.length === 0}
          >
            Payer
          </button>
        </div>
      </div>

      {/* --- MODALS DE L'APPLICATION --- */}

      {/* A. Modal de Panier / Achat rapide */}
      {activeModal === 'cart' && (
        <div className="modal-overlay" onClick={() => setActiveModal(null)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close-btn" type="button" onClick={() => setActiveModal(null)}>
              <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
            <div className="modal-header">
              <h2>Mon Panier</h2>
              <p>Résumé détaillé de votre sélection poids lourds</p>
            </div>
            
            <div className="order-summary-list">
              {cart.map(item => (
                <div key={item.product.id} className="summary-item">
                  <div className="summary-item-name">
                    {item.product.title} (x{item.quantity})
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <button
                      style={{ background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer', fontWeight: 800 }}
                      type="button"
                      onClick={() => handleUpdateQuantity(item.product.id, -1)}
                    >
                      [-]
                    </button>
                    <button
                      style={{ background: 'none', border: 'none', color: 'var(--accent-gold)', cursor: 'pointer', fontWeight: 800 }}
                      type="button"
                      onClick={() => handleUpdateQuantity(item.product.id, 1)}
                    >
                      [+]
                    </button>
                    <span className="summary-item-price">{formatCFA(item.product.price * item.quantity)}</span>
                  </div>
                </div>
              ))}
            </div>

            <div className="summary-total-bar">
              <h3>Montant HT</h3>
              <p>{formatCFA(cartTotal)}</p>
            </div>

            <button
              className="action-btn action-btn-success"
              style={{ width: '100%', borderRadius: '20px' }}
              type="button"
              onClick={() => setActiveModal('checkout')}
            >
              Passer à la caisse
            </button>
          </div>
        </div>
      )}

      {/* B. Modal de Caisse / Paiement */}
      {activeModal === 'checkout' && (
        <div className="modal-overlay" onClick={() => setActiveModal(null)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close-btn" type="button" onClick={() => setActiveModal(null)}>
              <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
            <div className="modal-header">
              <h2>Paiement Sécurisé</h2>
              <p>Règlement par Carte Bancaire Pro</p>
            </div>

            <form onSubmit={handlePaySubmit}>
              <div className="form-group">
                <label className="form-label">Numéro de Carte Pro</label>
                <input type="text" className="form-control" placeholder="4000 1234 5678 9010" required />
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }}>
                <div className="form-group">
                  <label className="form-label">Expiration</label>
                  <input type="text" className="form-control" placeholder="MM/AA" required />
                </div>
                <div className="form-group">
                  <label className="form-label">Code CVC</label>
                  <input type="text" className="form-control" placeholder="123" required />
                </div>
              </div>

              <div className="summary-total-bar" style={{ marginTop: '0.75rem', marginBottom: '1rem' }}>
                <h3>Total à Payer</h3>
                <p>{formatCFA(cartTotal)}</p>
              </div>

              <button
                className="action-btn action-btn-success"
                style={{ width: '100%', borderRadius: '20px' }}
                type="submit"
                disabled={paymentProcessing}
              >
                {paymentProcessing ? "Transaction en cours..." : `Payer ${formatCFA(cartTotal)}`}
              </button>
            </form>
          </div>
        </div>
      )}

      {/* C. Modal de Succès */}
      {activeModal === 'success' && (
        <div className="modal-overlay" onClick={() => setActiveModal(null)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close-btn" type="button" onClick={() => setActiveModal(null)}>
              <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
            
            <div className="success-checkmark-wrapper">
              <div className="checkmark-circle">
                <svg fill="none" stroke="currentColor" strokeWidth="3" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <h2>Commande validée !</h2>
              <p style={{ marginTop: '0.5rem', color: 'var(--text-secondary)', lineHeight: '1.4', fontSize: '0.85rem' }}>
                Votre transaction a été traitée avec succès par notre système sécurisé. Vos pièces détachées neuves Poids Lourds sont en cours de préparation logistique.
              </p>
              
              <button
                className="action-btn action-btn-primary"
                style={{ marginTop: '1.5rem', width: '100%', borderRadius: '20px' }}
                type="button"
                onClick={() => setActiveModal(null)}
              >
                Retour au Catalogue
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
