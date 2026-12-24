// =====================================================
//  Traductions FR / EN
//  - Textes courts : attribut data-i18n="cle" (et data-i18n-ph pour les placeholders)
//  - Longs blocs (détails des prestations, CGV) : deux versions dans la page,
//    data-only="fr" / data-only="en"
//  Pour modifier un texte : changer la valeur dans "fr" ET dans "en".
// =====================================================
window.AJM = (function () {
  var I18N = {
    fr: {
      brand_sub: "Calibration moteur · Valence (26)",
      nav_services: "Prestations",
      nav_real: "Réalisations",
      nav_tools: "Tools",
      nav_devis: "Devis",
      nav_cgv: "CGV",
      nav_ms43: "Outil MS42/MS43",

      hero_tag: "Calibration · ECU BMW · Banc",
      hero_h1: "Reprogrammation BMW et calibration moteur près de Valence",
      hero_lead: "<b>AJM Tune</b> : réglage de gestions ouvertes, ECU Siemens MS41/MS42/MS43/MS45, diagnostic moteur et pièces performance.",
      hero_cta: "Demander un devis",
      hero_cta2: "Outil MS42/MS43 en ligne",

      ms_tag: "Tuning Tool",
      ms_h: "Outil MS42/MS43 en ligne",
      ms_s1: "Importez la lecture de votre calculateur",
      ms_s2: "Choisissez vos modifications",
      ms_s3: "Téléchargez le fichier prêt à flasher",
      ms_open: "Ouvrir l'outil MS42/MS43 →",
      ms_pc: "💻 Conçu pour être utilisé sur ordinateur",

      svc_h2: "Nos <span>prestations</span>",
      svc_sub: "Au banc, sur piste ou directement sur votre véhicule.",
      more: "En savoir plus",
      go_t: "Gestion ouverte / Calibration",
      go_p: "KDFI, MaxxECU, Link, Motorsport Electronics… de la carto de démarrage au suivi sur piste.",
      go_price: "dès 300 €",
      ms_t: "ECU MS42/MS43/MS45 ImmoOff",
      ms_p: "Injecteurs, hardcut et E85.",
      ms_price: "200 €",
      ms43_t: "Tuning Tool MS42/MS43",
      ms43_p: "Préparez vous-même votre fichier en ligne : hardcut, E85, avance, VANOS, limiteur.",
      ms43_price: "en ligne",
      ms43_link: "Découvrir l'outil →",
      inst_t: "Installation ECU programmable",
      inst_p: "Câblage, intégration et mise en route.",
      on_quote: "sur devis",
      diag_t: "Diagnostic moteur",
      diag_p: "Recherche de panne et contrôle complet.",
      diag_price: "150 €",
      parts_t: "Pièces performance",
      parts_p: "Vente de pièces sélectionnées pour vos projets.",
      on_request: "sur demande",

      band_p: "Importez la lecture d'origine de votre MS42 ou MS43, cochez les modifications voulues et récupérez votre fichier. AJM reçoit votre demande automatiquement.",
      band_pc: "💻 À utiliser de préférence sur ordinateur (import du fichier .bin)",
      band_note: "L'ImmoOff reste une prestation à part.",
      f1: "🔥 Hardcut / limiteur",
      f2: "🌽 E85",
      f3: "⏱️ Avance &amp; VANOS",
      f4: "❄️ Démarrage à froid",
      mf_t: "Multifuel",
      in_dev: "🛠️ En cours de développement",
      mf_p: "3 cartographies au choix, commutables : par exemple <b>éthanol hiver</b>, <b>éthanol été</b> et <b>sans-plomb 98</b>.",
      mf_lbl: "Démo multifuel",

      tools_h2: "<span>Tools</span> &amp; téléchargements",
      tools_sub: "Logiciels et utilitaires à télécharger.",
      in_dev_short: "🛠️ En développement",
      soon: "⏳ Bientôt disponible",
      open: "Ouvrir",
      t_and_t: "Flasher MS42 / MS43 Android",
      t_and_p: "Lisez et flashez votre calculateur MS42/MS43 depuis votre téléphone Android.",
      t_pc_t: "Flasher PC",
      t_pc_p: "EMS2000, MS45, MS42 et MS43 : lecture et écriture depuis votre ordinateur.",
      t_log_t: "Logger MS43",
      t_log_p: "Enregistrez vos paramètres moteur en roulant.",
      t_web_p: "Préparation de fichier directement dans le navigateur.",
      t_web_meta: "Navigateur · PC",
      commu_tag: "Outil de la communauté",
      commu_by: "· par la communauté MS4X",
      commu_p: "Outil gratuit de lecture et d'écriture pour les calculateurs Siemens MS42 et MS43 (Windows et Linux). Un <b>immense merci</b> à toute l'équipe et à la communauté <b>MS4X</b> pour leur travail colossal sur les MS42 et MS43 : documentation, définitions, outils… Sans eux, une bonne partie de nos développements n'existerait pas. 🙏",
      commu_meta: "Site officiel ms4x.net · gratuit (activation de licence gratuite, dons bienvenus)",
      commu_btn: "Télécharger sur ms4x.net ↗",

      real_h2: "Nos <span>réalisations</span>",
      real_sub: "Plus de projets sur Instagram.",

      q_h2: "Demander un <span>devis</span>",
      q_sub: "Remplissez le formulaire, on vous recontacte rapidement.",
      q_i1: "⚙️ Gestion ouverte : <b>300 €</b> <small>(+250 € location du banc, ½ journée à Valence)</small>",
      q_i2: "<svg viewBox=\"0 0 32 32\" width=\"18\" height=\"18\" style=\"vertical-align:-4px\" aria-hidden=\"true\"><g fill=\"#ff8a2a\"><rect x=\"9\" y=\"3\" width=\"14\" height=\"6\" rx=\"1.5\"/><rect x=\"2\" y=\"8.5\" width=\"28\" height=\"19\" rx=\"3\"/></g><rect x=\"10\" y=\"13\" width=\"12\" height=\"10\" rx=\"1.5\" fill=\"none\" stroke=\"#fff\" stroke-width=\"2.2\"/></svg> Calculateur MS42/MS43/MS45 : <b>200 €</b>",
      q_i3: "🩺 Diagnostic : <b>150 €</b>",
      q_alt: "Vous préférez écrire ?",
      q_insta: "📷 Message Instagram @ajm_tune",
      q_open: "📝 Remplir le formulaire de devis",
      f_first: "Prénom",
      f_last: "Nom",
      f_email: "Email",
      f_brand: "Marque",
      f_model: "Modèle",
      f_type: "Type de demande",
      opt_choose: "Choisissez une option",
      opt_go: "Cartographie Gestion ouverte (300€)",
      opt_ms: "Calculateur MS42/MS43/MS45 (200€)",
      opt_diag: "Diagnostic (150€)",
      opt_other: "Autre",
      f_gbrand: "Marque de la gestion ouverte",
      f_gbrand_ph: "Ex : MaxxEcu, Link, Motorsport Electronics, K-Data",
      f_bench: "Location du banc (+250 €)",
      f_bench_note: "½ journée à Valence (26)",
      f_desc: "Description",
      price: "Prix estimatif : ",
      terms_before: "J'accepte les",
      terms_link: "CGV",
      submit: "Envoyer la demande",
      sending: "Envoi en cours…",
      info_note: "* Les prix affichés sont donnés à titre indicatif et peuvent varier.",
      conf_h3: "Demande envoyée !",
      conf_p: "Votre demande a bien été envoyée. Nous vous contacterons sous peu.",

      cgv_h2: "Conditions générales de <span>vente</span>",
      cgv_sub: "Cliquez sur un article pour le déplier.",
      footer_rights: "© 2026 AJM Service - Tous droits réservés",
      tab_home: "Accueil",
      tab_svc: "Services",
      tab_devis: "Devis",

      err_title: "Erreur lors de l'envoi du formulaire :",
      err_not_loaded: "Erreur lors de l'envoi du formulaire : le service d'envoi n'a pas pu être chargé. Rechargez la page.",
      err_gmail: "La connexion Gmail du service EmailJS a expiré (le propriétaire du site doit la reconnecter).",
      err_scopes: "Le compte Gmail n'a pas autorisé EmailJS à envoyer des e-mails.",
      err_recipient: "Le modèle EmailJS n'a pas d'adresse de destination (champ « To Email »).",
      err_sdk: "La version d'EmailJS chargée par la page est trop ancienne (mettre à jour la balise <script> dans index.html).",
      err_limit: "La limite d'envoi EmailJS est atteinte. Réessayez plus tard.",
      err_network: "Problème de connexion Internet. Vérifiez votre connexion et réessayez.",
      err_unknown: "Erreur inconnue."
    },
    en: {
      brand_sub: "Engine calibration · Valence (26), France",
      nav_services: "Services",
      nav_real: "Projects",
      nav_tools: "Tools",
      nav_devis: "Quote",
      nav_cgv: "T&amp;Cs",
      nav_ms43: "MS42/MS43 tool",

      hero_tag: "Calibration · BMW ECU · Dyno",
      hero_h1: "BMW remapping and engine calibration near Valence, France",
      hero_lead: "<b>AJM Tune</b>: standalone ECU tuning, Siemens MS42/MS43/MS45 ECUs, engine diagnostics and performance parts.",
      hero_cta: "Request a quote",
      hero_cta2: "MS42/MS43 online tool",

      ms_tag: "Tuning Tool",
      ms_h: "MS42/MS43 online tool",
      ms_s1: "Upload the read of your ECU",
      ms_s2: "Choose your modifications",
      ms_s3: "Download the file, ready to flash",
      ms_open: "Open the MS42/MS43 tool →",
      ms_pc: "💻 Designed to be used on a computer",

      svc_h2: "Our <span>services</span>",
      svc_sub: "On the dyno, at the track or directly on your vehicle.",
      more: "Learn more",
      go_t: "Standalone ECU tuning / Calibration",
      go_p: "KDFI, MaxxECU, Link, Motorsport Electronics… from a start-up map to track support.",
      go_price: "from €300",
      ms_t: "MS42/MS43/MS45 ECU ImmoOff",
      ms_p: "Injectors, hardcut and E85.",
      ms_price: "€200",
      ms43_t: "MS42/MS43 Tuning Tool",
      ms43_p: "Prepare your own file online: hardcut, E85, timing, VANOS, limiter.",
      ms43_price: "online",
      ms43_link: "Discover the tool →",
      inst_t: "Programmable ECU installation",
      inst_p: "Wiring, integration and start-up.",
      on_quote: "on quote",
      diag_t: "Engine diagnostics",
      diag_p: "Fault finding and full inspection.",
      diag_price: "€150",
      parts_t: "Performance parts",
      parts_p: "Selected parts for your projects.",
      on_request: "on request",

      band_p: "Upload the original read of your MS42 or MS43, tick the modifications you want and get your file. AJM receives your request automatically.",
      band_pc: "💻 Best used on a computer (.bin file upload)",
      band_note: "ImmoOff remains a separate service.",
      f1: "🔥 Hardcut / rev limiter",
      f2: "🌽 E85",
      f3: "⏱️ Timing &amp; VANOS",
      f4: "❄️ Cold start",
      mf_t: "Multifuel",
      in_dev: "🛠️ In development",
      mf_p: "3 switchable maps to choose from, e.g. <b>winter ethanol</b>, <b>summer ethanol</b> and <b>98 RON unleaded</b>.",
      mf_lbl: "Multifuel demo",

      tools_h2: "<span>Tools</span> &amp; downloads",
      tools_sub: "Software and utilities to download.",
      in_dev_short: "🛠️ In development",
      soon: "⏳ Coming soon",
      open: "Open",
      t_and_t: "MS42 / MS43 Android flasher",
      t_and_p: "Read and flash your MS42/MS43 ECU from your Android phone.",
      t_pc_t: "PC flasher",
      t_pc_p: "EMS2000, MS45, MS42 and MS43: read and write from your computer.",
      t_log_t: "MS43 logger",
      t_log_p: "Record your engine parameters while driving.",
      t_web_p: "Prepare your file directly in the browser.",
      t_web_meta: "Browser · PC",
      commu_tag: "Community tool",
      commu_by: "· by the MS4X community",
      commu_p: "Free read and write tool for Siemens MS42 and MS43 ECUs (Windows and Linux). A <b>huge thank you</b> to the whole <b>MS4X</b> team and community for their tremendous work on the MS42 and MS43: documentation, definitions, tools… Without them, much of our own development would not exist. 🙏",
      commu_meta: "Official site ms4x.net · free (free licence activation, donations welcome)",
      commu_btn: "Download on ms4x.net ↗",

      real_h2: "Our <span>projects</span>",
      real_sub: "More projects on Instagram.",

      q_h2: "Request a <span>quote</span>",
      q_sub: "Fill in the form and we will get back to you quickly.",
      q_i1: "⚙️ Standalone ECU: <b>€300</b> <small>(+€250 dyno rental, half a day in Valence)</small>",
      q_i2: "<svg viewBox=\"0 0 32 32\" width=\"18\" height=\"18\" style=\"vertical-align:-4px\" aria-hidden=\"true\"><g fill=\"#ff8a2a\"><rect x=\"9\" y=\"3\" width=\"14\" height=\"6\" rx=\"1.5\"/><rect x=\"2\" y=\"8.5\" width=\"28\" height=\"19\" rx=\"3\"/></g><rect x=\"10\" y=\"13\" width=\"12\" height=\"10\" rx=\"1.5\" fill=\"none\" stroke=\"#fff\" stroke-width=\"2.2\"/></svg> MS42/MS43/MS45 ECU: <b>€200</b>",
      q_i3: "🩺 Diagnostics: <b>€150</b>",
      q_alt: "Prefer to write?",
      q_insta: "📷 Instagram message @ajm_tune",
      q_open: "📝 Fill in the quote form",
      f_first: "First name",
      f_last: "Last name",
      f_email: "Email",
      f_brand: "Make",
      f_model: "Model",
      f_type: "Request type",
      opt_choose: "Choose an option",
      opt_go: "Standalone ECU map (€300)",
      opt_ms: "MS42/MS43/MS45 ECU (€200)",
      opt_diag: "Diagnostics (€150)",
      opt_other: "Other",
      f_gbrand: "Standalone ECU brand",
      f_gbrand_ph: "E.g. MaxxEcu, Link, Motorsport Electronics, K-Data",
      f_bench: "Dyno rental (+€250)",
      f_bench_note: "Half a day in Valence (26), France",
      f_desc: "Description",
      price: "Estimated price: ",
      terms_before: "I accept the",
      terms_link: "T&amp;Cs",
      submit: "Send request",
      sending: "Sending…",
      info_note: "* Prices shown are indicative and may vary.",
      conf_h3: "Request sent!",
      conf_p: "Your request has been sent. We will get back to you shortly.",

      cgv_h2: "General terms and <span>conditions</span>",
      cgv_sub: "Click an article to expand it.",
      footer_rights: "© 2026 AJM Service - All rights reserved",
      tab_home: "Home",
      tab_svc: "Services",
      tab_devis: "Quote",

      err_title: "Error while sending the form:",
      err_not_loaded: "Error while sending the form: the sending service could not be loaded. Please reload the page.",
      err_gmail: "The EmailJS Gmail connection has expired (the site owner needs to reconnect it).",
      err_scopes: "The Gmail account has not allowed EmailJS to send emails.",
      err_recipient: "The EmailJS template has no recipient address (\"To Email\" field).",
      err_sdk: "The EmailJS version loaded by the page is too old (update the <script> tag in index.html).",
      err_limit: "The EmailJS sending limit has been reached. Please try again later.",
      err_network: "Internet connection problem. Check your connection and try again.",
      err_unknown: "Unknown error."
    }
  };

  // v44 : chaque page a UNE langue (<html data-page-lang="fr"> ou "en").
  // Elle est mémorisée pour que l'outil MS43 s'ouvre dans la même langue.
  var lang = "fr";
  var pageLang = document.documentElement.getAttribute("data-page-lang");
  try {
    if (pageLang && I18N[pageLang]) {
      lang = pageLang;
      localStorage.setItem("ajm_lang", lang);
    } else {
      var saved = localStorage.getItem("ajm_lang");
      if (saved && I18N[saved]) lang = saved;
    }
  } catch (e) { if (pageLang && I18N[pageLang]) lang = pageLang; }
  document.documentElement.lang = lang;

  var listeners = [];

  function t(key) {
    var v = I18N[lang][key];
    return v === undefined ? I18N.fr[key] : v;
  }

  // Texte français, quelle que soit la langue affichée (pour l'e-mail reçu par AJM).
  function tFr(key) { return I18N.fr[key]; }

  function applyStatic() {
    document.documentElement.lang = lang;
    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var v = t(el.getAttribute("data-i18n"));
      if (v !== undefined) el.innerHTML = v;
    });
    document.querySelectorAll("[data-i18n-ph]").forEach(function (el) {
      el.placeholder = t(el.getAttribute("data-i18n-ph"));
    });
    document.querySelectorAll(".lang button").forEach(function (b) {
      b.classList.toggle("on", b.getAttribute("data-lang") === lang);
    });
    listeners.forEach(function (fn) { try { fn(); } catch (e) {} });
  }

  function setLang(l) {
    if (!I18N[l]) return;
    lang = l;
    try { localStorage.setItem("ajm_lang", l); } catch (e) {}
    applyStatic();
  }

  function onChange(fn) { listeners.push(fn); }

  document.addEventListener("DOMContentLoaded", applyStatic);

  // FR / EN : on garde la section affichée (#...) en changeant de page
  document.addEventListener("click", function (e) {
    var a = e.target.closest && e.target.closest(".lang a");
    if (a && location.hash) a.href = a.href.split("#")[0] + location.hash;
  });

  return {
    t: t,
    tFr: tFr,
    setLang: setLang,
    applyStatic: applyStatic,
    onChange: onChange,
    get lang() { return lang; }
  };
})();
