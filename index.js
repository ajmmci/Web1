// =====================================================
//  Configuration EmailJS (inchangée par rapport à l'ancien site)
//  (si vous créez un nouveau service, changez seulement SERVICE_ID)
// =====================================================
const EMAILJS_PUBLIC_KEY = "tj78crzPN0_rmmjFS";
const EMAILJS_SERVICE_ID = "service_bsoe5lw";
const EMAILJS_TEMPLATE_ID = "template_y1s1oe6";

// Texte traduit (voir lang.js). Si lang.js manque, on affiche la clé.
function T(key) {
  return window.AJM ? window.AJM.t(key) : key;
}

document.addEventListener("DOMContentLoaded", function () {
  // ===================================================
  //  Menu smartphone (☰)
  // ===================================================
  const burger = document.querySelector(".burger");
  const mnav = document.getElementById("mnav");
  function setMenu(open) {
    if (!mnav || !burger) return;
    mnav.hidden = !open;
    burger.setAttribute("aria-expanded", String(open));
    burger.textContent = open ? "✕" : "☰";
  }
  if (burger) burger.addEventListener("click", function () { setMenu(mnav.hidden); });
  if (mnav) mnav.querySelectorAll("a").forEach(function (a) {
    a.addEventListener("click", function () { setMenu(false); });
  });

  // ===================================================
  //  « Demander un devis » : amène au formulaire et le déplie
  // ===================================================
  const qdet = document.getElementById("qdet");
  document.querySelectorAll('a[href="#devis"]').forEach(function (a) {
    a.addEventListener("click", function () { if (qdet) qdet.open = true; });
  });
  if (location.hash === "#devis" && qdet) qdet.open = true;

  // Lien « CGV » du formulaire : déplier le 1er article n'est pas utile, on va juste à la section.

  // ===================================================
  //  Barre d'onglets (smartphone) : onglet actif selon la section visible
  // ===================================================
  const tabs = document.querySelectorAll(".tabs a[data-spy]");
  if ("IntersectionObserver" in window && tabs.length) {
    const spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        tabs.forEach(function (t) { t.classList.toggle("on", t.dataset.spy === en.target.id); });
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    tabs.forEach(function (t) {
      const sec = document.getElementById(t.dataset.spy);
      if (sec) spy.observe(sec);
    });
  }

  // ===================================================
  //  Vidéo multifuel : miniature en boucle (seulement à l'écran) + ouverture en grand
  // ===================================================
  const thumbBtn = document.getElementById("mfvid");
  const thumb = thumbBtn && thumbBtn.querySelector("video");
  const vbox = document.getElementById("vbox");
  const vfull = document.getElementById("vfull");
  if (thumb && "IntersectionObserver" in window) {
    new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) thumb.play().catch(function () {});
        else thumb.pause();
      });
    }, { threshold: 0.3 }).observe(thumb);
  }
  function openVid() {
    if (!vbox || !vfull) return;
    vbox.hidden = false;
    vfull.currentTime = 0;
    vfull.play().catch(function () {});
  }
  function closeVid() {
    if (!vbox || !vfull) return;
    vfull.pause();
    vbox.hidden = true;
  }
  if (thumbBtn) thumbBtn.addEventListener("click", openVid);
  if (vbox) vbox.addEventListener("click", function (e) { if (e.target === vbox) closeVid(); });
  const vclose = document.getElementById("vclose");
  if (vclose) vclose.addEventListener("click", closeVid);
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") { closeVid(); setMenu(false); }
  });

  // ===================================================
  //  Formulaire de devis : prix estimatif + envoi EmailJS
  // ===================================================
  const requestType = document.getElementById("requestType");
  const rentBench = document.getElementById("rentBench");
  const gestionSection = document.getElementById("gestionOuverteOptions");
  const estimatedPriceEl = document.getElementById("estimatedPrice");
  const confirmation = document.getElementById("confirmation");
  const form = document.getElementById("requestForm");
  if (!form || !requestType) return;

  function computePrice() {
    const rt = requestType.value;
    const rent = rentBench && rentBench.checked;
    if (rt === "gestionOuverte") return 300 + (rent ? 250 : 0);
    if (rt === "200") return 200;
    if (rt === "150") return 150;
    return 0;
  }

  function updatePrice() {
    if (gestionSection) gestionSection.hidden = requestType.value !== "gestionOuverte";
    const price = computePrice();
    if (estimatedPriceEl) estimatedPriceEl.textContent = T("price") + (price > 0 ? price + " €" : "--");
  }

  requestType.addEventListener("change", updatePrice);
  if (rentBench) rentBench.addEventListener("change", updatePrice);
  updatePrice();
  if (window.AJM) window.AJM.onChange(updatePrice);

  if (typeof emailjs === "undefined") {
    console.error("EmailJS n'est pas chargé : vérifiez la balise <script> dans index.html.");
  } else {
    emailjs.init({ publicKey: EMAILJS_PUBLIC_KEY });
  }

  const submitBtn = form.querySelector('button[type="submit"]');
  function setSending(isSending) {
    if (!submitBtn) return;
    submitBtn.disabled = isSending;
    submitBtn.textContent = isSending ? T("sending") : T("submit");
  }

  function requestTypeFr() {
    const opt = requestType.selectedOptions[0];
    if (!opt) return "";
    const key = opt.getAttribute("data-i18n");
    return (key && window.AJM && window.AJM.tFr(key)) || opt.text.trim();
  }

  function val(id) {
    const el = document.getElementById(id);
    return el ? el.value.trim() : "";
  }

  function explainEmailJsError(err) {
    const status = err && err.status;
    const text = (err && (err.text || err.message)) || String(err || "");
    if (/invalid grant|reconnect your gmail/i.test(text)) return T("err_gmail");
    if (/insufficient authentication scopes/i.test(text)) return T("err_scopes");
    if (/recipients address is empty/i.test(text)) return T("err_recipient");
    if (/sdk version is unsupported/i.test(text)) return T("err_sdk");
    if (/limit|quota/i.test(text) || status === 426 || status === 429) return T("err_limit");
    if (status === 0 || /network|failed to fetch/i.test(text)) return T("err_network");
    return text || T("err_unknown");
  }

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    if (typeof emailjs === "undefined") { alert(T("err_not_loaded")); return; }

    const isGestion = requestType.value === "gestionOuverte";
    const price = computePrice();
    const data = {
      firstname: val("firstname"),
      lastname: val("lastname"),
      email: val("email"),
      reply_to: val("email"),
      brand: val("brand"),
      model: val("model"),
      // Toujours en français dans l'e-mail reçu par AJM, quelle que soit la langue du visiteur
      requestType: requestTypeFr(),
      language: window.AJM ? window.AJM.lang.toUpperCase() : "FR",
      description: val("description"),
      gestionBrand: isGestion ? val("gestionBrand") : "",
      rentBench: isGestion && rentBench && rentBench.checked ? "Oui" : "Non",
      estimatedPrice: price > 0 ? price + "€" : "--"
    };

    if (confirmation) confirmation.hidden = true;
    setSending(true);
    emailjs
      .send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, data, { publicKey: EMAILJS_PUBLIC_KEY })
      .then(function () {
        form.reset();
        updatePrice();
        if (confirmation) { confirmation.hidden = false; confirmation.scrollIntoView({ block: "center" }); }
      })
      .catch(function (err) {
        console.error("Erreur EmailJS :", err);
        alert(T("err_title") + "\n" + explainEmailJsError(err));
      })
      .finally(function () { setSending(false); });
  });
});
