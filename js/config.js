/* ===================== FICHIER À MODIFIER POUR CHAQUE CLIENT ===================== */
window.SITE = {
  logo: "🛍️",                           // emoji ou "assets/icons/logo.svg"
  name: "Nom du Business",
  whatsapp: "212600000000",              // international, sans + ni espaces
  langs: ["fr", "en"],                   // ["fr"], ["en"] ou les deux
  accent: "#ff6a3d", accent2: "#ffb347", // couleurs du thème
  theme: "auto",                         // "auto", "dark" ou "light"
  currency: "MAD",
  pill:    { fr: "Disponible à Rabat · Salé · Kénitra", en: "Available in Rabat · Salé · Kenitra" },
  tagline: { fr: "Produits authentiques, livrés chez vous au Maroc.", en: "Authentic products, delivered to your door in Morocco." },
  trust:   [ { fr: "✔ Livraison rapide", en: "✔ Fast delivery" }, { fr: "✔ Paiement à la livraison", en: "✔ Cash on delivery" } ],
  about:   { fr: "Présentez le business en 2 phrases.", en: "Introduce the business in 2 sentences." },
  footer:  { fr: "Commande et réservation via WhatsApp.", en: "Order and book via WhatsApp." },

  // category facultative (crée des filtres) ; badge facultatif ; price:null = "Sur demande" ; available:false = "Épuisé"
  products: [
    { name:{fr:"Produit exemple 1",en:"Sample product 1"}, desc:{fr:"Petite description",en:"Short description"}, price:60,  img:"", category:{fr:"Épicerie",en:"Grocery"}, badge:{fr:"Nouveau",en:"New"}, available:true },
    { name:{fr:"Produit exemple 2",en:"Sample product 2"}, desc:{fr:"Petite description",en:"Short description"}, price:120, img:"", category:{fr:"Épicerie",en:"Grocery"}, available:true },
    { name:{fr:"Produit exemple 3",en:"Sample product 3"}, desc:{fr:"Petite description",en:"Short description"}, price:null,img:"", category:{fr:"Cosmétiques",en:"Cosmetics"}, available:false }
  ],
  // Prestations (coiffure…) : [] si aucune. duration facultatif.
  services: [],
  // Réservation : days:[] pour masquer
  booking: { days: [], slots: ["10:00","12:00","14:00","16:00"] },
  gallery: []                            // ["assets/images/g1.jpg", ...]
};
