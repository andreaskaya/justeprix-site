/* JustePrix — données de prix (version site statique)
 *
 * RÈGLE D'OR : AUCUN PRIX RÉEL N'EST CODÉ EN DUR ICI SANS SOURCE DATÉE.
 * Les entrées ci-dessous sont des EXEMPLES (fictifs, badge « EXEMPLE »)
 * destinés uniquement à tester l'interface.
 *
 * Pour de vrais prix :
 *  - PAM/WFP RDC : https://data.humdata.org/dataset/wfp-food-prices-for-democratic-republic-of-the-congo
 *  - ou prix notés auprès de commerçants (source + date obligatoires)
 */
window.JP_DATA = {
  /* Taux de change USD -> CDF (Banque Centrale du Congo).
   * value: null => le site affiche les prix uniquement en CDF.
   * Mettre à jour depuis https://www.bcc.cd/marche-des-changes/cours-de-change
   * et TOUJOURS renseigner la date (affichée avec chaque résultat en USD). */
  usdRate: { value: null, date: null, source: "Banque Centrale du Congo (bcc.cd)" },

  /* Villes couvertes. Kinshasa par défaut. */
  places: ["Kinshasa", "Lubumbashi", "Goma", "Matadi", "Kisangani"],

  /* Unités : base = masse (kg) | volume (litre) | unite (pièce).
   * factor = quantité de base par unité ; null = PAS d'équivalence officielle
   * (gobelet, sakombi, tas) : jamais convertis, le site le dit. */
  units: {
    kg:       { label: "kg",            base: "masse",  factor: 1 },
    sac25:    { label: "sac de 25 kg",  base: "masse",  factor: 25 },
    sac50:    { label: "sac de 50 kg",  base: "masse",  factor: 50 },
    litre:    { label: "litre",         base: "volume", factor: 1 },
    unite:    { label: "pièce",         base: "unite",  factor: 1 },
    gobelet:  { label: "gobelet",       base: null, factor: null },
    sakombi:  { label: "sakombi",       base: null, factor: null },
    tas:      { label: "tas",           base: null, factor: null }
  },

  /* DONNÉES EXEMPLE — FICTIVES, badge « EXEMPLE » toujours affiché.
   * min / median / max en CDF pour UNE unité (champ unit). */
  examples: [
    { name: "Riz",             unit: "sac25", min: 52000, median: 58000, max: 64000, place: "Kinshasa", date: "2026-11-15", source: "EXEMPLE — donnée fictive de test", example: true },
    { name: "Farine de maïs",  unit: "kg",     min: 1200,  median: 1500,  max: 1800,  place: "Kinshasa", date: "2026-11-15", source: "EXEMPLE — donnée fictive de test", example: true },
    { name: "Huile végétale",  unit: "litre",  min: 4500,  median: 5000,  max: 5500,  place: "Kinshasa", date: "2026-11-10", source: "EXEMPLE — donnée fictive de test", example: true },
    { name: "Sucre",            unit: "kg",     min: 2800,  median: 3200,  max: 3600,  place: "Kinshasa", date: "2026-11-12", source: "EXEMPLE — donnée fictive de test", example: true },
    { name: "Makala (charbon)", unit: "unite",  min: 300,   median: 400,   max: 500,   place: "Kinshasa", date: "2026-10-20", source: "EXEMPLE — donnée fictive de test", example: true }
  ]
};
