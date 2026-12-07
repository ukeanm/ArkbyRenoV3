/**
 * ════════════════════════════════════════════════════════════
 *  resources.js — Reno Hub Data & Rendering Engine
 *  ─────────────────────────────────────────────────────────
 *  STRUCTURE:
 *    window.RENO_RESOURCES  — multilingual resource catalogue
 *    window.RenoHub         — rendering + language controller
 *
 *  To add a new resource: add an entry to the appropriate
 *  array below. The page re-renders automatically.
 * ════════════════════════════════════════════════════════════
 */

// ──────────────────────────────────────────────────────────────
//  RESOURCE DATA CATALOGUE
//  Each entry can have en/fr keys. If a key is absent or null,
//  that resource is silently hidden for that language.
// ──────────────────────────────────────────────────────────────
window.RENO_RESOURCES = {

  // ── VIDEOS ────────────────────────────────────────────────
  videos: {
    en: [
      {
        id: 'video-clair-en',
        product: 'Clair Obscure',
        title: 'Feature Film — Wall Mount',
        desc: 'Cinematic showcase of the Clair Obscure architectural wall fixture in a contemporary setting.',
        thumb: '/assets/img/Thumbnails/reno_claire_obscure_wall_mount.png',
        thumbAlt: 'Clair Obscure wall mount fixture',
        src: '/assets/video/Claire-video-2.mp4',
        duration: '2:34',
      },
      {
        id: 'video-nexus-en',
        product: 'Nexus',
        title: 'Modular LightBar — Configuration Demo',
        desc: 'See how the Nexus modular system adapts to complex commercial space layouts.',
        thumb: '/assets/img/home/hero/reno-nexus_banner.jpg',
        thumbAlt: 'Nexus modular lightbar',
        src: '/assets/video/nexus/Nexus_video_2_EN.mp4',
        duration: '2:47',
      },
      {
        id: 'video-triton-en',
        product: 'Triton',
        title: 'Outdoor Installation Walkthrough',
        desc: 'Step-by-step visual guide to installing the Triton architectural area light.',
        thumb: '/assets/img/Thumbnails/reno_triton.png',
        thumbAlt: 'Triton outdoor fixture',
        src: '/assets/video/triton_featured.mp4',
        duration: '3:12',
      },
      {
        id: 'video-aurora-en',
        product: 'Aurora',
        title: 'Ring Fixture — Design Story',
        desc: 'Explore the design philosophy behind the Aurora suspended ring collection.',
        thumb: '/assets/img/home/hero/aurora-ring-fixtures.png',
        thumbAlt: 'Aurora ring fixture',
        src: null, // placeholder until video asset is available
        duration: '1:58',
      },
      {
        id: 'video-evoke-en',
        product: 'Evoke',
        title: 'Linear System — Full Overview',
        desc: 'Complete product overview of the Evoke modular linear architectural lighting system.',
        thumb: '/assets/img/home/hero/evoke.png',
        thumbAlt: 'Evoke linear system',
        src: null,
        duration: '4:05',
      },
      {
        id: 'video-stratos-en',
        product: 'Stratos',
        title: 'Vertical Pendant — Ambiance Reel',
        desc: 'Atmospheric reel highlighting the elegance of the Stratos vertical pendant in hospitality spaces.',
        thumb: '/assets/img/home/hero/stratos_vertical_pendant.png',
        thumbAlt: 'Stratos vertical pendant',
        src: null,
        duration: '1:23',
      },
    ],
    fr: [
      {
        id: 'video-clair-fr',
        product: 'Clair Obscure',
        title: 'Film — Applique Murale',
        desc: 'Présentation cinématographique de l\'applique architecturale Clair Obscure dans un cadre contemporain.',
        thumb: '/assets/img/Thumbnails/reno_claire_obscure_wall_mount.png',
        thumbAlt: 'Applique murale Clair Obscure',
        src: '/assets/video/Claire-video-2.mp4',
        duration: '2:34',
      },
      {
        id: 'video-nexus-fr',
        product: 'Nexus',
        title: 'LightBar Modulaire — Démonstration',
        desc: 'Découvrez comment le système modulaire Nexus s\'adapte aux espaces commerciaux complexes.',
        thumb: '/assets/img/home/hero/reno-nexus_banner.jpg',
        thumbAlt: 'Barre lumineuse modulaire Nexus',
        src: '/assets/video/nexus/Nexus_video_2_FR.mp4',
        duration: '2:47',
      },
      {
        id: 'video-triton-fr',
        product: 'Triton',
        title: 'Guide d\'installation extérieure',
        desc: 'Guide visuel étape par étape pour l\'installation du luminaire architectural Triton.',
        thumb: '/assets/img/Thumbnails/reno_triton.png',
        thumbAlt: 'Luminaire extérieur Triton',
        src: '/assets/video/triton_featured.mp4',
        duration: '3:12',
      },
      {
        id: 'video-aurora-fr',
        product: 'Aurora',
        title: 'Luminaire Anneau — Histoire de Design',
        desc: 'Explorez la philosophie de design derrière la collection de luminaires anneau Aurora.',
        thumb: '/assets/img/home/hero/aurora-ring-fixtures.png',
        thumbAlt: 'Luminaire anneau Aurora',
        src: null,
        duration: '1:58',
      },
    ],
  },

  // ── SPEC SHEETS ───────────────────────────────────────────
  specSheets: {
    en: [
      { id: 'spec-aurel-en', product: 'Aurel', title: 'Spec Sheet', pdf: '/assets/documents/aurel/english/aurel-spec-sheet.pdf' },
      { id: 'spec-aerolux-en', product: 'Aerolux', title: 'Spec Sheet', pdf: '/assets/documents/aerolux/english/aerolux-spec-sheet.pdf' },
      { id: 'spec-aim-en', product: 'Aim', title: 'Spec Sheet', pdf: '/assets/documents/aim/english/aim-spec-sheet.pdf' },
      { id: 'spec-array-en', product: 'Array', title: 'Spec Sheet', pdf: '/assets/documents/array/english/array-spec-sheet.pdf' },
      { id: 'spec-arte-adj-en', product: 'Arte Adjustable', title: 'Spec Sheet', pdf: '/assets/documents/arte/adj-cylinder/english/arte-adj-cylinder-spec-sheet.pdf' },
      { id: 'spec-arte-cyl-en', product: 'Arte Cylinder', title: 'Spec Sheet', pdf: '/assets/documents/arte/cylinder/english/arte-cylinder-spec-sheet.pdf' },
      { id: 'spec-aurora-en', product: 'Aurora', title: 'Spec Sheet', pdf: '/assets/documents/aurora/english/aurora-spec-sheet.pdf' },
      { id: 'spec-bellevue-en', product: 'Bellevue', title: 'Spec Sheet', pdf: '/assets/documents/bellevue-docs/english/bellevue-spec-sheet.pdf' },
      { id: 'spec-ceto-en', product: 'Ceto', title: 'Spec Sheet', pdf: '/assets/documents/ceto/english/ceto-spec-sheet.pdf' },
      { id: 'spec-cinema-en', product: 'Cinema', title: 'Spec Sheet', pdf: '/assets/documents/cinema/english/cinema-spec-sheet.pdf' },
      { id: 'spec-clair-en', product: 'Clair Obscure', title: 'Spec Sheet', pdf: '/assets/documents/clair/english/clair-spec-sheet.pdf' },
      { id: 'spec-clessidra-en', product: 'Clessidra', title: 'Spec Sheet', pdf: '/assets/documents/clessidra/english/clessidra-spec-sheet.pdf' },
      { id: 'spec-eclipse-en', product: 'Eclipse', title: 'Spec Sheet', pdf: '/assets/documents/eclipse/english/eclipse-spec-sheet.pdf' },
      { id: 'spec-evoke-en', product: 'Evoke', title: 'Spec Sheet', pdf: '/assets/documents/evoke/english/evoke-spec-sheet.pdf' },
      { id: 'spec-fusion-en', product: 'Fusion', title: 'Spec Sheet', pdf: '/assets/documents/fusion/english/fusion-spec-sheet.pdf' },
      { id: 'spec-lucid-en', product: 'Lucid', title: 'Spec Sheet', pdf: '/assets/documents/lucid/english/lucid-spec-sheet.pdf' },
      { id: 'spec-lumaflex-en', product: 'Lumaflex', title: 'Spec Sheet', pdf: '/assets/documents/lumaflex/english/lumaflex-spec-sheet.pdf' },
      { id: 'spec-meridian-en', product: 'Meridian', title: 'Spec Sheet', pdf: '/assets/documents/meridian/english/meridian-spec-sheet.pdf' },
      { id: 'spec-nexus-en', product: 'Nexus', title: 'Spec Sheet', pdf: '/assets/documents/nexus/english/nexus-spec-sheet-EN.pdf' },
      { id: 'spec-noir-en', product: 'Noir', title: 'Spec Sheet', pdf: '/assets/documents/noir/english/noir-spec-sheet.pdf' },
      { id: 'spec-ops-en', product: 'Ops', title: 'Spec Sheet', pdf: '/assets/documents/ops/english/ops-spec-sheet.pdf' },
      { id: 'spec-oscar-en', product: 'Oscar', title: 'Spec Sheet', pdf: '/assets/documents/oscar/english/oscar-spec-sheet.pdf' },
      { id: 'spec-prism-en', product: 'Prism', title: 'Spec Sheet', pdf: '/assets/documents/prism/english/prism-spec-sheet.pdf' },
      { id: 'spec-rail-en', product: 'Rail', title: 'Spec Sheet', pdf: '/assets/documents/rail/english/rail-spec-sheet.pdf' },
      { id: 'spec-stiletto-en', product: 'Stiletto', title: 'Spec Sheet', pdf: '/assets/documents/stiletto/english/stiletto-spec-sheet.pdf' },
      { id: 'spec-story-cyl-en', product: 'Story Cylinder', title: 'Spec Sheet', pdf: '/assets/documents/story/cylinder/english/story-cylinder-spec-sheet.pdf' },
      { id: 'spec-story-linear-en', product: 'Story Linear Strip', title: 'Spec Sheet', pdf: '/assets/documents/story/linear-strip/english/story-linear-spec-sheet.pdf' },
      { id: 'spec-story-track-en', product: 'Story Track Head', title: 'Spec Sheet', pdf: '/assets/documents/story/track-head/english/story-track-head-spec-sheet.pdf' },
      { id: 'spec-stratos-en', product: 'Stratos', title: 'Spec Sheet', pdf: '/assets/documents/stratos/en/stratos-spec.pdf' },
      { id: 'spec-sylo-en', product: 'Sylo', title: 'Spec Sheet', pdf: '/assets/documents/sylo/english/sylo-spec-sheet.pdf' },
      { id: 'spec-telaio-en', product: 'Telaio', title: 'Spec Sheet', pdf: '/assets/documents/telaio/english/telaio-spec-sheet.pdf' },
      { id: 'spec-triton-en', product: 'Triton', title: 'Spec Sheet', pdf: '/assets/documents/triton/english/triton-spec-sheet.pdf' },
      { id: 'spec-zeta-en', product: 'Zeta', title: 'Spec Sheet', pdf: '/assets/documents/zeta/english/zeta-spec-sheet.pdf' },
    ],
    fr: [
      { id: 'spec-aurel-fr', product: 'Aurel', title: 'Fiche technique', pdf: '/assets/documents/aurel/french/aurel-spec-sheet-fr.pdf' },
      { id: 'spec-aerolux-fr', product: 'Aerolux', title: 'Fiche Technique', pdf: '/assets/documents/aerolux/french/aerolux-spec-sheet-fr.pdf' },
      { id: 'spec-aim-fr', product: 'Aim', title: 'Fiche Technique', pdf: '/assets/documents/aim/french/aim-spec-sheet-fr.pdf' },
      { id: 'spec-array-fr', product: 'Array', title: 'Fiche Technique', pdf: '/assets/documents/array/french/array-spec-sheet-fr.pdf' },
      { id: 'spec-arte-adj-fr', product: 'Arte Ajustable', title: 'Fiche Technique', pdf: '/assets/documents/arte/adj-cylinder/french/arte-adj-cylinder-spec-sheet-fr.pdf' },
      { id: 'spec-arte-cyl-fr', product: 'Arte Cylindre', title: 'Fiche Technique', pdf: '/assets/documents/arte/cylinder/french/arte-cylinder-spec-sheet-fr.pdf' },
      { id: 'spec-aurora-fr', product: 'Aurora', title: 'Fiche Technique', pdf: '/assets/documents/aurora/french/aurora-spec-sheet-fr.pdf' },
      { id: 'spec-bellevue-fr', product: 'Bellevue', title: 'Fiche Technique', pdf: '/assets/documents/bellevue-docs/french/bellevue-spec-sheet-fr.pdf' },
      { id: 'spec-ceto-fr', product: 'Ceto', title: 'Fiche Technique', pdf: '/assets/documents/ceto/french/ceto-spec-sheet-fr.pdf' },
      { id: 'spec-cinema-fr', product: 'Cinema', title: 'Fiche Technique', pdf: '/assets/documents/cinema/french/cinema-spec-sheet-fr.pdf' },
      { id: 'spec-clair-fr', product: 'Clair Obscure', title: 'Fiche Technique', pdf: '/assets/documents/clair/french/clair-spec-sheet-fr.pdf' },
      { id: 'spec-clessidra-fr', product: 'Clessidra', title: 'Fiche Technique', pdf: '/assets/documents/clessidra/french/clessidra-spec-sheet-fr.pdf' },
      { id: 'spec-eclipse-fr', product: 'Eclipse', title: 'Fiche Technique', pdf: '/assets/documents/eclipse/french/eclipse-spec-sheet-fr.pdf' },
      { id: 'spec-evoke-fr', product: 'Evoke', title: 'Fiche Technique', pdf: '/assets/documents/evoke/french/evoke-spec-sheet.pdf' },
      { id: 'spec-fusion-fr', product: 'Fusion', title: 'Fiche Technique', pdf: '/assets/documents/fusion/french/fusion-spec-sheet-fr.pdf' },
      { id: 'spec-lucid-fr', product: 'Lucid', title: 'Fiche Technique', pdf: '/assets/documents/lucid/french/lucid-spec-sheet-fr.pdf' },
      { id: 'spec-lumaflex-fr', product: 'Lumaflex', title: 'Fiche Technique', pdf: '/assets/documents/lumaflex/french/lumaflex-spec-sheet-fr.pdf' },
      { id: 'spec-meridian-fr', product: 'Meridian', title: 'Fiche Technique', pdf: '/assets/documents/meridian/french/meridian-spec-sheet-fr.pdf' },
      { id: 'spec-nexus-fr', product: 'Nexus', title: 'Fiche Technique', pdf: '/assets/documents/nexus/french/nexus-spec-sheet-fr.pdf' },
      { id: 'spec-noir-fr', product: 'Noir', title: 'Fiche Technique', pdf: '/assets/documents/noir/french/noir-spec-sheet-fr.pdf' },
      { id: 'spec-ops-fr', product: 'Ops', title: 'Fiche Technique', pdf: '/assets/documents/ops/french/ops-spec-sheet-fr.pdf' },
      { id: 'spec-oscar-fr', product: 'Oscar', title: 'Fiche Technique', pdf: '/assets/documents/oscar/french/oscar-spec-sheet-fr.pdf' },
      { id: 'spec-prism-fr', product: 'Prism', title: 'Fiche Technique', pdf: '/assets/documents/prism/french/prism-spec-sheet-fr.pdf' },
      { id: 'spec-rail-fr', product: 'Rail', title: 'Fiche Technique', pdf: '/assets/documents/rail/french/rail-spec-sheet-fr.pdf' },
      { id: 'spec-stiletto-fr', product: 'Stiletto', title: 'Fiche Technique', pdf: '/assets/documents/stiletto/french/stiletto-spec-sheet.pdf' },
      { id: 'spec-story-cyl-fr', product: 'Story Cylindre', title: 'Fiche Technique', pdf: '/assets/documents/story/cylinder/french/story-cylinder-spec-sheet-fr.pdf' },
      { id: 'spec-story-linear-fr', product: 'Story Bande Linéaire', title: 'Fiche Technique', pdf: '/assets/documents/story/linear-strip/french/story-linear-spec-sheet-fr.pdf' },
      { id: 'spec-story-track-fr', product: 'Story Tête de Rail', title: 'Fiche Technique', pdf: '/assets/documents/story/track-head/french/story-track-head-spec-sheet-fr.pdf' },
      { id: 'spec-stratos-fr', product: 'Stratos', title: 'Fiche Technique', pdf: '/assets/documents/stratos/fr/stratos-spec-fr.pdf' },
      { id: 'spec-sylo-fr', product: 'Sylo', title: 'Fiche Technique', pdf: '/assets/documents/sylo/french/sylo-spec-sheet-fr.pdf' },
      { id: 'spec-telaio-fr', product: 'Telaio', title: 'Fiche Technique', pdf: '/assets/documents/telaio/french/telaio-spec-sheet-fr.pdf' },
      { id: 'spec-triton-fr', product: 'Triton', title: 'Fiche Technique', pdf: '/assets/documents/triton/french/triton-spec-sheet-fr.pdf' },
      { id: 'spec-zeta-fr', product: 'Zeta', title: 'Fiche Technique', pdf: '/assets/documents/zeta/french/zeta-spec-sheet-fr.pdf' },
    ],
  },

  // ── SELL SHEETS ───────────────────────────────────────────
  sellSheets: {
    en: [
      { id: 'sell-aurel-en', product: 'Aurel', title: 'Sell Sheet', pdf: '/assets/documents/aurel/english/aurel-sell-sheet.pdf' },
      { id: 'sell-aerolux-en', product: 'Aerolux', title: 'Sell Sheet', pdf: '/assets/documents/aerolux/english/aerolux-sell-sheet.pdf' },
      { id: 'sell-aim-en', product: 'Aim', title: 'Sell Sheet', pdf: '/assets/documents/aim/english/aim-sell-sheet.pdf' },
      { id: 'sell-array-en', product: 'Array', title: 'Sell Sheet', pdf: '/assets/documents/array/english/array-sell-sheet.pdf' },
      { id: 'sell-arte-adj-en', product: 'Arte Adjustable', title: 'Sell Sheet', pdf: '/assets/documents/arte/adj-cylinder/english/arte-adj-cylinder-sell-sheet.pdf' },
      { id: 'sell-arte-cyl-en', product: 'Arte Cylinder', title: 'Sell Sheet', pdf: '/assets/documents/arte/cylinder/english/arte-cylinder-sell-sheet.pdf' },
      { id: 'sell-aura-en', product: 'Aura', title: 'Sell Sheet', pdf: '/assets/documents/aura/english/aura-sell-sheet.pdf' },
      { id: 'sell-bellevue-en', product: 'Bellevue', title: 'Sell Sheet', pdf: '/assets/documents/bellevue-docs/english/bellevue-sell-sheet.pdf' },
      { id: 'sell-ceto-en', product: 'Ceto', title: 'Sell Sheet', pdf: '/assets/documents/ceto/english/ceto-sell-sheet.pdf' },
      { id: 'sell-cinema-en', product: 'Cinema', title: 'Sell Sheet', pdf: '/assets/documents/cinema/english/cinema-sell-sheet.pdf' },
      { id: 'sell-clessidra-en', product: 'Clessidra', title: 'Sell Sheet', pdf: '/assets/documents/clessidra/english/clessidra-sell-sheet.pdf' },
      { id: 'sell-evoke-en', product: 'Evoke', title: 'Sell Sheet', pdf: '/assets/documents/evoke/english/evoke-sell-sheet.pdf' },
      { id: 'sell-fusion-en', product: 'Fusion', title: 'Sell Sheet', pdf: '/assets/documents/fusion/english/fusion-sell-sheet.pdf' },
      { id: 'sell-halo-en', product: 'Halo', title: 'Sell Sheet', pdf: '/assets/documents/halo/english/halo-sell-sheet.pdf' },
      { id: 'sell-lucid-en', product: 'Lucid', title: 'Sell Sheet', pdf: '/assets/documents/lucid/english/lucid-sell-sheet.pdf' },
      { id: 'sell-lumaflex-en', product: 'Lumaflex', title: 'Sell Sheet', pdf: '/assets/documents/lumaflex/english/lumaflex-sell-sheet.pdf' },
      { id: 'sell-nexus-en', product: 'Nexus', title: 'Sell Sheet', pdf: '/assets/documents/nexus/english/nexus-sell-sheet-en.pdf' },
      { id: 'sell-noir-en', product: 'Noir', title: 'Sell Sheet', pdf: '/assets/documents/noir/english/noir-sell-sheet.pdf' },
      { id: 'sell-oscar-en', product: 'Oscar', title: 'Sell Sheet', pdf: '/assets/documents/oscar/english/oscar-sell-sheet.pdf' },
      { id: 'sell-rail-en', product: 'Rail', title: 'Sell Sheet', pdf: '/assets/documents/rail/english/rail-sell-sheet.pdf' },
      { id: 'sell-stiletto-en', product: 'Stiletto', title: 'Sell Sheet', pdf: '/assets/documents/stiletto/english/stiletto-sell-sheet.pdf' },
      { id: 'sell-story-en', product: 'Story', title: 'Sell Sheet', pdf: '/assets/documents/story/story-sell-sheet.pdf' },
      { id: 'sell-stratos-en', product: 'Stratos', title: 'Sell Sheet', pdf: '/assets/documents/stratos/en/stratos-sell-sheet.pdf' },
      { id: 'sell-telaio-en', product: 'Telaio', title: 'Sell Sheet', pdf: '/assets/documents/telaio/english/telaio-sell-sheet.pdf' },
      { id: 'sell-triton-en', product: 'Triton', title: 'Sell Sheet', pdf: '/assets/documents/triton/english/triton-sell-sheet.pdf' },
    ],
    fr: [
      { id: 'sell-aurel-fr', product: 'Aurel', title: 'Fiche de vente', pdf: '/assets/documents/aurel/french/aurel-sell-sheet-fr.pdf' },
      { id: 'sell-aerolux-fr', product: 'Aerolux', title: 'Feuille de Vente', pdf: '/assets/documents/aerolux/french/aerolux-sell-sheet-fr.pdf' },
      { id: 'sell-aim-fr', product: 'Aim', title: 'Feuille de Vente', pdf: '/assets/documents/aim/french/aim-sell-sheet-fr.pdf' },
      { id: 'sell-array-fr', product: 'Array', title: 'Feuille de Vente', pdf: '/assets/documents/array/french/array-sell-sheet-fr.pdf' },
      { id: 'sell-arte-adj-fr', product: 'Arte Ajustable', title: 'Feuille de Vente', pdf: '/assets/documents/arte/adj-cylinder/french/arte-adj-cylinder-sell-sheet-fr.pdf' },
      { id: 'sell-arte-cyl-fr', product: 'Arte Cylindre', title: 'Feuille de Vente', pdf: '/assets/documents/arte/cylinder/french/arte-cylinder-sell-sheet-fr.pdf' },
      { id: 'sell-aura-fr', product: 'Aura', title: 'Feuille de Vente', pdf: '/assets/documents/aura/french/aura-sell-sheet-fr.pdf' },
      { id: 'sell-bellevue-fr', product: 'Bellevue', title: 'Feuille de Vente', pdf: '/assets/documents/bellevue-docs/french/bellevue-sell-sheet-fr.pdf' },
      { id: 'sell-ceto-fr', product: 'Ceto', title: 'Feuille de Vente', pdf: '/assets/documents/ceto/french/ceto-sell-sheet-fr.pdf' },
      { id: 'sell-cinema-fr', product: 'Cinema', title: 'Feuille de Vente', pdf: '/assets/documents/cinema/french/cinema-sell-sheet-fr.pdf' },
      { id: 'sell-clessidra-fr', product: 'Clessidra', title: 'Feuille de Vente', pdf: '/assets/documents/clessidra/french/clessidra-sell-sheet-fr.pdf' },
      { id: 'sell-evoke-fr', product: 'Evoke', title: 'Feuille de Vente', pdf: '/assets/documents/evoke/french/evoke-sell-sheet.pdf' },
      { id: 'sell-fusion-fr', product: 'Fusion', title: 'Feuille de Vente', pdf: '/assets/documents/fusion/french/fusion-sell-sheet-fr.pdf' },
      { id: 'sell-halo-fr', product: 'Halo', title: 'Feuille de Vente', pdf: '/assets/documents/halo/french/halo-sell-sheet-fr.pdf' },
      { id: 'sell-lucid-fr', product: 'Lucid', title: 'Feuille de Vente', pdf: '/assets/documents/lucid/french/lucid-sell-sheet-fr.pdf' },
      { id: 'sell-lumaflex-fr', product: 'Lumaflex', title: 'Feuille de Vente', pdf: '/assets/documents/lumaflex/french/lumaflex-sell-sheet-fr.pdf' },
      { id: 'sell-nexus-fr', product: 'Nexus', title: 'Feuille de Vente', pdf: '/assets/documents/nexus/french/nexus-sell-sheet-fr.pdf' },
      { id: 'sell-noir-fr', product: 'Noir', title: 'Feuille de Vente', pdf: '/assets/documents/noir/french/noir-sell-sheet-fr.pdf' },
      { id: 'sell-oscar-fr', product: 'Oscar', title: 'Feuille de Vente', pdf: '/assets/documents/oscar/french/oscar-sell-sheet-fr.pdf' },
      { id: 'sell-rail-fr', product: 'Rail', title: 'Feuille de Vente', pdf: '/assets/documents/rail/french/rail-sell-sheet-fr.pdf' },
      { id: 'sell-stiletto-fr', product: 'Stiletto', title: 'Feuille de Vente', pdf: '/assets/documents/stiletto/french/stiletto-sell-sheet-fr.pdf' },
      { id: 'sell-story-fr', product: 'Story', title: 'Feuille de Vente', pdf: '/assets/documents/story/story-sell-sheet-fr.pdf' },
      { id: 'sell-stratos-fr', product: 'Stratos', title: 'Feuille de Vente', pdf: '/assets/documents/stratos/fr/stratos-sell-sheet-fr.pdf' },
      { id: 'sell-telaio-fr', product: 'Telaio', title: 'Feuille de Vente', pdf: '/assets/documents/telaio/french/telaio-sell-sheet-fr.pdf' },
      { id: 'sell-triton-fr', product: 'Triton', title: 'Feuille de Vente', pdf: '/assets/documents/triton/french/triton-spec-sheet-fr.pdf' },
    ],
  },

  // ── INSTALL GUIDES ────────────────────────────────────────
  installGuides: {
    en: [
      { id: 'install-aurel-en', product: 'Aurel', title: 'Installation Guide', pdf: '/assets/documents/aurel/english/aurel-installation-guide.pdf' },
      { id: 'install-aim-en', product: 'Aim', title: 'Install Guide', pdf: '/assets/documents/aim/english/aim-install-guide.pdf' },
      { id: 'install-array-en', product: 'Array', title: 'Install Guide', pdf: '/assets/documents/array/english/array-install-guide.pdf' },
      { id: 'install-arte-adj-en', product: 'Arte Adjustable', title: 'Install Guide', pdf: '/assets/documents/arte/adj-cylinder/english/arte-adj-cyinder-instal-guide.pdf' },
      { id: 'install-arte-cyl-en', product: 'Arte Cylinder', title: 'Install Guide', pdf: '/assets/documents/arte/cylinder/english/arte-cylinder-install-guide.pdf' },
      { id: 'install-aura-en', product: 'Aura', title: 'Install Guide', pdf: '/assets/documents/aura/english/aura-install-guide.pdf' },
      { id: 'install-aurora-en', product: 'Aurora', title: 'Install Guide', pdf: '/assets/documents/aurora/english/aurora-Install-guide.pdf' },
      { id: 'install-bellevue-en', product: 'Bellevue', title: 'Install Guide', pdf: '/assets/documents/bellevue-docs/english/bellevue-install-guide.pdf' },
      { id: 'install-ceto-en', product: 'Ceto', title: 'Install Guide', pdf: '/assets/documents/ceto/english/ceto-install-guide.pdf' },
      { id: 'install-cinema-en', product: 'Cinema', title: 'Install Guide', pdf: '/assets/documents/cinema/english/cinema-install-guide.pdf' },
      { id: 'install-clair-en', product: 'Clair Obscure', title: 'Install Guide', pdf: '/assets/documents/clair/english/clair-install-guide.pdf' },
      { id: 'install-clessidra-en', product: 'Clessidra', title: 'Install Guide', pdf: '/assets/documents/clessidra/english/clessidra-install-guide.pdf' },
      { id: 'install-eclipse-en', product: 'Eclipse', title: 'Install Guide', pdf: '/assets/documents/eclipse/english/eclipse-install-guide.pdf' },
      { id: 'install-evoke-en', product: 'Evoke', title: 'Install Guide', pdf: '/assets/documents/evoke/english/evoke-install-guide.pdf' },
      { id: 'install-lucid-en', product: 'Lucid', title: 'Install Guide', pdf: '/assets/documents/lucid/english/lucid-install-guide.pdf' },
      { id: 'install-lumaflex-en', product: 'Lumaflex', title: 'Install Guide', pdf: '/assets/documents/lumaflex/english/lumaflex-install-guide.pdf' },
      { id: 'install-meridian-en', product: 'Meridian', title: 'Install Guide', pdf: '/assets/documents/meridian/english/meridian-install-guide.pdf' },
      { id: 'install-nexus-en', product: 'Nexus', title: 'Install Guide', pdf: '/assets/documents/nexus/english/nexus-installation-guide.pdf' },
      { id: 'install-noir-en', product: 'Noir', title: 'Install Guide', pdf: '/assets/documents/noir/english/noir-install-guide.pdf' },
      { id: 'install-prism-en', product: 'Prism', title: 'Install Guide', pdf: '/assets/documents/prism/english/prism-install-guide.pdf' },
      { id: 'install-rail-en', product: 'Rail', title: 'Install Guide', pdf: '/assets/documents/rail/english/rail-install-guide.pdf' },
      { id: 'install-stiletto-en', product: 'Stiletto', title: 'Install Guide', pdf: '/assets/documents/stiletto/english/stiletto-install-guide.pdf' },
      { id: 'install-stratos-en', product: 'Stratos', title: 'Install Guide', pdf: '/assets/documents/stratos/en/stratos-install-guide.pdf' },
      { id: 'install-sylo-en', product: 'Sylo', title: 'Install Guide', pdf: '/assets/documents/sylo/english/sylo-install-guide.pdf' },
      { id: 'install-telaio-en', product: 'Telaio', title: 'Install Guide', pdf: '/assets/documents/telaio/english/telaio-install-guide.pdf' },
      { id: 'install-triton-en', product: 'Triton', title: 'Install Guide', pdf: '/assets/documents/triton/english/triton-install-guide.pdf' },
      { id: 'install-zeta-en', product: 'Zeta', title: 'Install Guide', pdf: '/assets/documents/zeta/english/zeta-install-guide.pdf' },
    ],
    fr: [
      { id: 'install-aurel-fr', product: 'Aurel', title: 'Guide d’installation (anglais)', pdf: '/assets/documents/aurel/english/aurel-installation-guide.pdf' },
      { id: 'install-aim-fr', product: 'Aim', title: 'Guide d\'installation', pdf: '/assets/documents/aim/french/aim-install-guide-fr.pdf' },
      { id: 'install-arte-adj-fr', product: 'Arte Ajustable', title: 'Guide d\'installation', pdf: '/assets/documents/arte/adj-cylinder/french/arte-adj-cylinder-install-guide-fr.pdf' },
      { id: 'install-arte-cyl-fr', product: 'Arte Cylindre', title: 'Guide d\'installation', pdf: '/assets/documents/arte/cylinder/french/arte-cylinder-install-guide-fr.pdf' },
      { id: 'install-aura-fr', product: 'Aura', title: 'Guide d\'installation', pdf: '/assets/documents/aura/french/aura-square-install-guide-fr.pdf' },
      { id: 'install-bellevue-fr', product: 'Bellevue', title: 'Guide d\'installation', pdf: '/assets/documents/bellevue-docs/french/bellevue-install-guide-fr.pdf' },
      { id: 'install-ceto-fr', product: 'Ceto', title: 'Guide d\'installation', pdf: '/assets/documents/ceto/french/ceto-install-guide-fr.pdf' },
      { id: 'install-clair-fr', product: 'Clair Obscure', title: 'Guide d\'installation', pdf: '/assets/documents/clair/french/clair-install-guide-fr.pdf' },
      { id: 'install-clessidra-fr', product: 'Clessidra', title: 'Guide d\'installation', pdf: '/assets/documents/clessidra/french/clessidra-install-guide-fr.pdf' },
      { id: 'install-eclipse-fr', product: 'Eclipse', title: 'Guide d\'installation', pdf: '/assets/documents/eclipse/french/eclipse-install-guide-fr.pdf' },
      { id: 'install-evoke-fr', product: 'Evoke', title: 'Guide d\'installation', pdf: '/assets/documents/evoke/french/evoke-install-guide.pdf' },
      { id: 'install-lucid-fr', product: 'Lucid', title: 'Guide d\'installation', pdf: '/assets/documents/lucid/french/lucid-install-guide.pdf' },
      { id: 'install-meridian-fr', product: 'Meridian', title: 'Guide d\'installation', pdf: '/assets/documents/meridian/french/meridian-install-guide-fr.pdf' },
      { id: 'install-stratos-fr', product: 'Stratos', title: 'Guide d\'installation', pdf: '/assets/documents/stratos/en/stratos-install-guide.pdf' },
      { id: 'install-sylo-fr', product: 'Sylo', title: 'Guide d\'installation', pdf: '/assets/documents/sylo/french/sylo-install-guide-fr.pdf' },
      { id: 'install-triton-fr', product: 'Triton', title: 'Guide d\'installation', pdf: '/assets/documents/triton/french/triton-install-guide-fr.pdf' },
    ],
  },
};


// ──────────────────────────────────────────────────────────────
//  UI STRINGS  (panel labels, search placeholders, empty states)
// ──────────────────────────────────────────────────────────────
window.RENO_HUB_STRINGS = {
  en: {
    heroEyebrow: 'Ark by Reno',
    heroTagline: 'Literature, Videos & Technical Downloads',
    selectorLabel: 'Explore Resources',
    selectorHeading: 'Browse by',
    selectorBold: 'Category',

    catVideos: 'Videos',
    catVideosDesc: 'Product walkthroughs, installation previews, and feature highlights.',

    catSpec: 'Spec Sheets',
    catSpecDesc: 'Detailed technical specifications, photometrics, and certifications.',

    catSell: 'Sell Sheets',
    catSellDesc: 'Marketing-ready one-pagers to share with clients and specifiers.',

    catInstall: 'Install Guides',
    catInstallDesc: 'Step-by-step instructions for professional fixture installation.',

    tagVideos: 'Product Media',
    tagSpec: 'Technical Documentation',
    tagSell: 'Sales Enablement',
    tagInstall: 'Installation Documentation',

    searchVideos: 'Search videos\u2026',
    searchSpec: 'Search spec sheets\u2026',
    searchSell: 'Search sell sheets\u2026',
    searchInstall: 'Search install guides\u2026',

    noResults: 'No results for',
    noResultsHint: 'Try a different product name or keyword.',
    preview: 'Preview',
    download: 'Download',
    watchVideo: 'Watch Video',
  },
  fr: {
    heroEyebrow: 'Ark par Reno',
    heroTagline: 'Littérature, Vidéos & Téléchargements Techniques',
    selectorLabel: 'Explorer les Ressources',
    selectorHeading: 'Parcourir par',
    selectorBold: 'Catégorie',

    catVideos: 'Vidéos',
    catVideosDesc: 'Présentations de produits, aperçus d\'installation et faits saillants.',

    catSpec: 'Fiches Techniques',
    catSpecDesc: 'Spécifications techniques détaillées, photométrie et certifications.',

    catSell: 'Fiches de Vente',
    catSellDesc: 'Documents marketing prêts à partager avec les clients et prescripteurs.',

    catInstall: 'Guides d\'Installation',
    catInstallDesc: 'Instructions étape par étape pour l\'installation professionnelle.',

    tagVideos: 'Médias Produits',
    tagSpec: 'Documentation Technique',
    tagSell: 'Ressources de Vente',
    tagInstall: 'Documentation d\'Installation',

    searchVideos: 'Rechercher des vid\u00e9os\u2026',
    searchSpec: 'Rechercher des fiches techniques\u2026',
    searchSell: 'Rechercher des fiches de vente\u2026',
    searchInstall: 'Rechercher des guides d\'installation\u2026',

    noResults: 'Aucun r\u00e9sultat pour',
    noResultsHint: 'Essayez un autre nom de produit ou mot-cl\u00e9.',
    preview: 'Aperçu',
    download: 'T\u00e9l\u00e9charger',
    watchVideo: 'Visionner',
  },
};


// ──────────────────────────────────────────────────────────────
//  RENO HUB RENDERING ENGINE
//  Runs after DOM is ready. Replaces all static hardcoded HTML
//  with dynamically rendered cards from RENO_RESOURCES.
//  Re-renders instantly when language toggles.
// ──────────────────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {

  // ── State ──────────────────────────────────────────────────
  const STORAGE_KEY = 'preferredLanguage';
  let currentLang = (() => {
    try { return localStorage.getItem(STORAGE_KEY) || 'en'; } catch { return 'en'; }
  })();

  // ── DOM refs ───────────────────────────────────────────────
  const btnEn = document.getElementById('lang-en');
  const btnFr = document.getElementById('lang-fr');
  const mobileLangBtn = document.getElementById('mobile-lang-toggle');

  // Hub-specific static text nodes keyed by data-hub-key
  const hubTextNodes = document.querySelectorAll('[data-hub-key]');

  // Grid containers
  const videoGrid = document.getElementById('videoGrid');
  const specGrid = document.getElementById('specGrid');
  const sellGrid = document.getElementById('sellGrid');
  const installGrid = document.getElementById('installGrid');

  // Category count badges
  const catCountEls = {
    videos: document.querySelector('#cat-videos .hub-cat-count'),
    spec: document.querySelector('#cat-spec   .hub-cat-count'),
    sell: document.querySelector('#cat-sell   .hub-cat-count'),
    install: document.querySelector('#cat-install .hub-cat-count'),
  };

  // ── Escape utility ─────────────────────────────────────────
  function esc(str) {
    return String(str).replace(/[&<>"']/g, m => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
    }[m]));
  }

  // ──────────────────────────────────────────────────────────
  //  RENDERERS
  // ──────────────────────────────────────────────────────────

  /** Build a single video card HTML string */
  function buildVideoCard(item, strings) {
    const hasVideo = Boolean(item.src);
    // Use <a> tag for glightbox to correctly handle it as a video
    const tag = hasVideo ? 'a' : 'article';
    const clickAttr = hasVideo
      ? `href="${esc(item.src)}" class="hub-video-card glightbox"`
      : `class="hub-video-card"`;

    return `
      <${tag} ${clickAttr} data-title="${esc(item.product + ' ' + item.title)}" id="${esc(item.id)}" tabindex="0" role="button" aria-label="${esc(strings.watchVideo)}: ${esc(item.title)}">
        <div class="hub-video-thumb">
          <img src="${esc(item.thumb)}" alt="${esc(item.thumbAlt)}" loading="lazy" width="480" height="270">
          <div class="hub-play-btn" aria-hidden="true">
            <div class="hub-play-circle">
              <i class="bi bi-play-fill"></i>
            </div>
          </div>
          ${item.duration ? `<span class="hub-video-duration">${esc(item.duration)}</span>` : ''}
        </div>
        <div class="hub-video-meta">
          <p class="hub-video-product">${esc(item.product)}</p>
          <h3 class="hub-video-title">${esc(item.title)}</h3>
          <p class="hub-video-desc">${esc(item.desc)}</p>
        </div>
      </${tag}>`;
  }

  /** Build a single document card HTML string (spec / sell / install) */
  function buildDocCard(item, strings) {
    const safeId = esc(item.id);
    const canvasId = `pdf-canvas-${safeId}`;
    const skeletonId = `pdf-skel-${safeId}`;
    const fallbackId = `pdf-fall-${safeId}`;

    return `
      <div class="hub-doc-card"
           data-title="${esc(item.product + ' ' + item.title)}"
           data-pdf="${esc(item.pdf)}"
           id="${safeId}">

        <!-- PDF thumbnail zone -->
        <div class="hub-doc-thumb" aria-hidden="true">
          <!-- Shimmer skeleton shown while rendering -->
          <div class="hub-doc-thumb-skeleton" id="${skeletonId}"></div>

          <!-- pdf.js renders first page here -->
          <canvas id="${canvasId}"
                  aria-hidden="true"
                  style="display:none;"></canvas>

          <!-- Fallback if PDF cannot be loaded -->
          <div class="hub-doc-thumb-fallback" id="${fallbackId}">
            <i class="bi bi-file-earmark-pdf-fill"></i>
            <span>PDF</span>
          </div>
        </div>

        <!-- Card body -->
        <div class="hub-doc-body">
          <p class="hub-doc-product">${esc(item.product)}</p>
          <p class="hub-doc-title">${esc(item.title)}</p>
        </div>

        <!-- Actions -->
        <div class="hub-doc-actions">
          <button type="button"
                  class="hub-doc-btn btn-preview"
                  data-pdf="${esc(item.pdf)}"
                  aria-label="${esc(strings.preview)}: ${esc(item.product)}">
            <i class="bi bi-eye" aria-hidden="true"></i>
          </button>
          <a class="hub-doc-btn btn-download"
             href="${esc(item.pdf)}"
             download
             aria-label="${esc(strings.download)}: ${esc(item.product)}">
            <i class="bi bi-download" aria-hidden="true"></i>
            <span>${esc(strings.download)}</span>
          </a>
        </div>

      </div>`;
  }

  /** Animate newly rendered cards into view with a stagger */
  function animateCards(grid) {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const cards = grid.querySelectorAll('.hub-video-card, .hub-doc-card');
    cards.forEach((card, i) => {
      card.classList.remove('visible');
      setTimeout(() => card.classList.add('visible'), prefersReducedMotion ? 0 : 60 + i * 40);
    });
  }

  // ──────────────────────────────────────────────────────────
  //  PDF THUMBNAIL ENGINE
  //  Uses pdf.js (dynamic import) to render page 1 of each
  //  PDF onto a <canvas>. An IntersectionObserver triggers
  //  rendering only when the card enters the viewport.
  //  Per-PDF rendering is cached so language switches don't
  //  re-render already-rendered canvases.
  // ──────────────────────────────────────────────────────────

  /** Cache: pdf path → Canvas object (so we never render the same PDF twice) */
  const _pdfThumbCache = new Map();

  function getPdfJs() {
    if (window.pdfjsLib) return Promise.resolve(window.pdfjsLib);
    return Promise.reject(new Error("pdf.js not loaded"));
  }

  /**
   * Render the first page of a PDF onto `canvas`.
   * Returns a Promise that resolves when painting is done.
   */
  async function renderPdfThumb(pdfUrl, canvas, skeletonEl, fallbackEl) {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    try {
      let cachedCanvas = _pdfThumbCache.get(pdfUrl);

      if (!cachedCanvas) {
        const pdfjsLib = await getPdfJs();
        const pdf = await pdfjsLib.getDocument({
          url: pdfUrl,
          disableRange: false,
          disableStream: false,
        }).promise;

        const page = await pdf.getPage(1);

        const targetWidth = Math.min(canvas.parentElement?.clientWidth * 2 || 600, 1200);
        const viewport = page.getViewport({ scale: 1 });
        const scale = targetWidth / viewport.width;
        const scaled = page.getViewport({ scale });

        // Use a standard DOM canvas for compatibility
        const offscreen = document.createElement('canvas');
        offscreen.width = scaled.width;
        offscreen.height = scaled.height;
        const ctx = offscreen.getContext('2d');
        await page.render({ canvasContext: ctx, viewport: scaled }).promise;

        cachedCanvas = offscreen;
        _pdfThumbCache.set(pdfUrl, cachedCanvas);
      }

      // Paint cached canvas onto the visible canvas
      canvas.width = cachedCanvas.width;
      canvas.height = cachedCanvas.height;
      const ctx = canvas.getContext('2d');
      ctx.drawImage(cachedCanvas, 0, 0);

      // Reveal canvas, hide skeleton
      if (skeletonEl) skeletonEl.classList.add('hidden');
      canvas.style.display = 'block';
      if (!prefersReducedMotion) {
        canvas.style.opacity = '0';
        canvas.style.transition = 'opacity 0.4s ease';
        requestAnimationFrame(() => { canvas.style.opacity = '1'; });
      }

    } catch (err) {
      console.warn('[RenoHub] PDF thumb failed:', pdfUrl, err?.message);
      if (skeletonEl) skeletonEl.classList.add('hidden');
      if (fallbackEl) fallbackEl.classList.add('visible');
    }
  }

  /**
   * Set up IntersectionObserver on a grid so each doc card's
   * PDF thumbnail is lazily rendered when it enters the viewport.
   */
  function observeDocGrid(grid) {
    if (!grid || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        const card = entry.target;
        const pdfUrl = card.dataset.pdf;
        const canvas = card.querySelector('canvas[id^="pdf-canvas-"]');
        const skeleton = card.querySelector('[id^="pdf-skel-"]');
        const fallback = card.querySelector('[id^="pdf-fall-"]');
        if (canvas && pdfUrl) {
          renderPdfThumb(pdfUrl, canvas, skeleton, fallback);
        }
        obs.unobserve(card);
      });
    }, {
      rootMargin: '200px 0px',   // start rendering 200px before card enters viewport
      threshold: 0,
    });

    grid.querySelectorAll('.hub-doc-card[data-pdf]').forEach(card => observer.observe(card));
  }

  /** Update a count badge — e.g. "32 Documents" */
  function updateCount(el, count, lang) {
    if (!el) return;
    const label = lang === 'fr'
      ? (count === 1 ? 'Document' : 'Documents')
      : (count === 1 ? 'Document' : 'Documents');
    el.textContent = `${count} ${label}`;
  }

  // ──────────────────────────────────────────────────────────
  //  MASTER RENDER — called on init and every language switch
  // ──────────────────────────────────────────────────────────
  function renderAll(lang) {
    const R = window.RENO_RESOURCES;
    const S = window.RENO_HUB_STRINGS[lang] || window.RENO_HUB_STRINGS.en;

    // 1. Update static UI text nodes (data-hub-key attributes)
    hubTextNodes.forEach(el => {
      const key = el.getAttribute('data-hub-key');
      if (key && S[key] !== undefined) el.textContent = S[key];
    });

    // 2. Render Videos
    if (videoGrid) {
      const items = (R.videos[lang] || []).filter(v => v.thumb); // always show even if no src
      videoGrid.innerHTML = items.map(item => buildVideoCard(item, S)).join('');
      animateCards(videoGrid);
      // Update count badge
      const countEl = catCountEls.videos;
      if (countEl) countEl.textContent = `${items.length} ${lang === 'fr' ? 'Vidéos' : 'Videos'}`;
    }

    // 3. Render Spec Sheets
    if (specGrid) {
      const items = R.specSheets[lang] || [];
      specGrid.innerHTML = items.map(item => buildDocCard(item, S)).join('');
      animateCards(specGrid);
      observeDocGrid(specGrid);
      updateCount(catCountEls.spec, items.length, lang);
    }

    // 4. Render Sell Sheets
    if (sellGrid) {
      const items = R.sellSheets[lang] || [];
      sellGrid.innerHTML = items.map(item => buildDocCard(item, S)).join('');
      animateCards(sellGrid);
      observeDocGrid(sellGrid);
      updateCount(catCountEls.sell, items.length, lang);
    }

    // 5. Render Install Guides
    if (installGrid) {
      const items = R.installGuides[lang] || [];
      installGrid.innerHTML = items.map(item => buildDocCard(item, S)).join('');
      animateCards(installGrid);
      observeDocGrid(installGrid);
      updateCount(catCountEls.install, items.length, lang);
    }

    // 6. Update search placeholders
    const searchMap = {
      'video-search': S.searchVideos,
      'spec-search': S.searchSpec,
      'sell-search': S.searchSell,
      'install-search': S.searchInstall,
    };
    Object.entries(searchMap).forEach(([id, placeholder]) => {
      const el = document.getElementById(id);
      if (el) el.placeholder = placeholder;
    });

    // 7. Update panel section tags (tag line above each panel title)
    const tagMap = {
      'panel-videos-tag': S.tagVideos,
      'panel-spec-tag': S.tagSpec,
      'panel-sell-tag': S.tagSell,
      'panel-install-tag': S.tagInstall,
    };
    Object.entries(tagMap).forEach(([id, text]) => {
      const el = document.getElementById(id);
      if (el) el.textContent = text;
    });

    // 8. Reinitialise glightbox for any new video elements
    if (window.GLightbox) {
      window.GLightbox({ selector: '.glightbox' });
    }
  }

  // ──────────────────────────────────────────────────────────
  //  LANGUAGE SWITCHER — wires into existing site buttons
  // ──────────────────────────────────────────────────────────
  function applyLanguage(lang) {
    currentLang = lang;

    // Persist
    try { localStorage.setItem(STORAGE_KEY, lang); } catch { }

    // Update <html lang>
    document.documentElement.lang = lang;

    // Update button states
    if (btnEn && btnFr) {
      if (lang === 'en') {
        btnEn.classList.add('active'); btnEn.setAttribute('aria-pressed', 'true');
        btnFr.classList.remove('active'); btnFr.setAttribute('aria-pressed', 'false');
      } else {
        btnFr.classList.add('active'); btnFr.setAttribute('aria-pressed', 'true');
        btnEn.classList.remove('active'); btnEn.setAttribute('aria-pressed', 'false');
      }
    }

    // Sync mobile toggle label
    if (mobileLangBtn) mobileLangBtn.textContent = lang.toUpperCase();

    // Re-render all resource content
    renderAll(lang);

    // Also update any existing [data-key] nav translations
    updateDataKeyTranslations(lang);
  }

  // Standard site nav translations (kept from original resources.js)
  const NAV_TRANSLATIONS = {
    navHome: { en: 'Home', fr: 'Accueil' },
    navProducts: { en: 'Products', fr: 'Produits' },
    navCompany: { en: 'Company', fr: 'Entreprise' },
    navResources: { en: 'Resources', fr: 'Ressources' },
    navContact: { en: 'Contact', fr: 'Contactez-Nous' },
    navFindAgent: { en: 'Find Your Rep', fr: 'Trouvez votre représentant' },
    navCollection: { en: 'Collection', fr: 'Collection' },
    resources: { en: 'Resources', fr: 'Ressources' },
  };

  function updateDataKeyTranslations(lang) {
    document.querySelectorAll('[data-key]').forEach(el => {
      const key = el.getAttribute('data-key');
      const t = NAV_TRANSLATIONS[key];
      if (!t) return;
      el.textContent = t[lang] || t.en;
    });
  }

  // Wire up desktop language buttons
  btnEn?.addEventListener('click', () => applyLanguage('en'));
  btnFr?.addEventListener('click', () => applyLanguage('fr'));

  // Wire up mobile language toggle (single-button cycle)
  mobileLangBtn?.addEventListener('click', () => {
    applyLanguage(currentLang === 'en' ? 'fr' : 'en');
  });

  // ── Load footer & apply language once it's injected ───────
  fetch('/footer.html')
    .then(r => r.text())
    .then(html => {
      const placeholder = document.getElementById('footer-placeholder');
      if (placeholder) {
        placeholder.innerHTML = html;
        updateDataKeyTranslations(currentLang);
        // Re-init Vanta on footer if available
        if (typeof setVanta === 'function') setVanta();
      }
    })
    .catch(err => console.warn('Footer load failed:', err));

  // ── Initial render ─────────────────────────────────────────
  applyLanguage(currentLang);

  // ──────────────────────────────────────────────────────────
  //  SEARCH / FILTER (delegated — works after re-renders)
  //  Uses event delegation on each grid container so newly
  //  rendered cards are always covered.
  // ──────────────────────────────────────────────────────────
  function setupSearch(inputId, gridId, cardSelector) {
    const input = document.getElementById(inputId);
    const grid = document.getElementById(gridId);
    if (!input || !grid) return;

    input.addEventListener('input', () => {
      const query = input.value.trim().toLowerCase();
      const cards = grid.querySelectorAll(cardSelector);
      let anyVisible = false;

      cards.forEach(card => {
        const text = (card.dataset.title || '').toLowerCase();
        const matches = !query || text.includes(query);
        card.style.display = matches ? '' : 'none';
        if (matches) anyVisible = true;
      });

      // Empty state message
      let emptyState = grid.querySelector('.hub-empty-state');
      if (!anyVisible && query) {
        if (!emptyState) {
          emptyState = document.createElement('div');
          emptyState.className = 'hub-empty-state';
          emptyState.style.gridColumn = '1 / -1';
          grid.appendChild(emptyState);
        }
        const S = window.RENO_HUB_STRINGS[currentLang] || window.RENO_HUB_STRINGS.en;
        emptyState.style.display = '';
        emptyState.innerHTML = `
          <i class="bi bi-search" aria-hidden="true"></i>
          <p>${S.noResults} "<strong>${esc(query)}</strong>".<br>${S.noResultsHint}</p>`;
      } else if (emptyState) {
        emptyState.style.display = 'none';
      }
    });
  }

  setupSearch('video-search', 'videoGrid', '.hub-video-card');
  setupSearch('spec-search', 'specGrid', '.hub-doc-card');
  setupSearch('sell-search', 'sellGrid', '.hub-doc-card');
  setupSearch('install-search', 'installGrid', '.hub-doc-card');

  // ──────────────────────────────────────────────────────────
  //  SCROLL-TRIGGERED VISIBILITY for resource-card-text
  //  (backwards compat with resource.html)
  // ──────────────────────────────────────────────────────────
  const resourceTexts = document.querySelectorAll('.resource-card-text');
  if (resourceTexts.length) {
    function checkVisibility() {
      const wh = window.innerHeight;
      resourceTexts.forEach(el => {
        const rect = el.getBoundingClientRect();
        rect.top < wh * 0.75 && rect.bottom > 0
          ? el.classList.add('visible')
          : el.classList.remove('visible');
      });
    }
    window.addEventListener('scroll', checkVisibility, { passive: true });
    window.addEventListener('resize', checkVisibility, { passive: true });
    checkVisibility();
  }

}); // end DOMContentLoaded


// English French Single toggle

document.addEventListener("DOMContentLoaded", () => {
  const translations = {

  };

  const elementsToTranslate = document.querySelectorAll("[data-key]");

  function updateLanguage(lang) {
    elementsToTranslate.forEach((el) => {
      const key = el.getAttribute("data-key");
      if (!key) return;
      const translation = translations[key];
      if (!translation) return;

      if (Array.isArray(translation[lang])) {
        if (el.tagName === "UL") {
          el.innerHTML = "";
          translation[lang].forEach((item) => {
            const li = document.createElement("li");
            li.textContent = item;
            el.appendChild(li);
          });
        } else {
          el.textContent = translation[lang].join(", ");
        }
      } else {
        el.textContent = translation[lang];
      }
    });

    document.documentElement.lang = lang;

    // Update language toggle buttons
    if (lang === 'en') {
      btnEn.style.display = 'none';
      btnEn.setAttribute('aria-pressed', 'false');
      btnFr.style.display = 'inline-block';
      btnFr.setAttribute('aria-pressed', 'true');
    } else {
      btnFr.style.display = 'none';
      btnFr.setAttribute('aria-pressed', 'false');
      btnEn.style.display = 'inline-block';
      btnEn.setAttribute('aria-pressed', 'true');
    }
  }

  const btnEn = document.getElementById("lang-en");
  const btnFr = document.getElementById("lang-fr");

  btnEn?.addEventListener("click", () => {
    updateLanguage('en');
  });

  btnFr?.addEventListener("click", () => {
    updateLanguage('fr');
  });

  // Default is English
  updateLanguage("en");
});

