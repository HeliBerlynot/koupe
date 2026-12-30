// Réglages du site Koupe : c'est le seul fichier à modifier pour les prix et le contact.
window.KOUPE = {
  // Numéro WhatsApp avec indicatif, chiffres uniquement (ex. "509XXXXXXXX"). Vide = désactivé.
  whatsapp: "50937434374",
  // Adresse qui reçoit les commandes. Elle sera visible par les visiteurs. Vide = désactivée.
  email: "",
  devise: "$ US",
  delai: "5 jours",
  offres: [
    { id: "essai", nom: "Essai", clips: 3, prix: 29, note: "Pour juger le travail sur une seule vidéo.",
      points: ["1 vidéo source, 1 h maximum", "Sous-titres et recadrage vertical", "1 retouche par clip"] },
    { id: "dix", nom: "Dix clips", clips: 10, prix: 85, note: "Pour tenir deux à trois semaines de publications.",
      points: ["Jusqu'à 3 vidéos sources", "Sous-titres à tes couleurs", "Titre d'accroche pour chaque clip", "2 retouches par clip"] },
    { id: "mois", nom: "Chaque mois", clips: 30, prix: 225, note: "Pour publier un clip par jour.",
      points: ["Jusqu'à 8 vidéos sources par mois", "Livraison chaque semaine", "Titre et description de chaque clip", "2 retouches par clip"] }
  ]
};
