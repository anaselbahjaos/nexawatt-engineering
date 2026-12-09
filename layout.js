(function () {
  const path = window.location.pathname.split("/").pop() || "index.html";
  const isAct = (page) => {
    if (page === "index.html" && (path === "" || path === "index.html")) return "active";
    return path.includes(page.replace(".html", "")) ? "active" : "";
  };

  const headerHTML = `
    <div id="scrollProgress" class="scroll-progress no-print"></div>
    <div class="capsule-header-wrap no-print">
      <nav class="navbar navbar-expand-lg capsule-nav">
        <div class="container-fluid px-1">
          <a class="navbar-brand d-flex align-items-center gap-2 me-3" href="index.html">
            <span class="brand-mark">N</span>
            <span class="fw-bold font-display" style="font-size:1.05rem;">Nexawatt<span class="text-brand">.</span></span>
          </a>

          <span class="live-pulse d-none d-xl-inline-flex me-2">
            <span class="live-dot"></span> B2B Maroc • 24/7
          </span>

          <button class="navbar-toggler border-0 shadow-none" type="button" data-bs-toggle="collapse" data-bs-target="#atlasNav" aria-label="Menu">
            <span class="navbar-toggler-icon"></span>
          </button>

          <div class="collapse navbar-collapse" id="atlasNav">
            <ul class="navbar-nav mx-auto mb-2 mb-lg-0 gap-lg-1">
              <li class="nav-item"><a class="nav-link ${isAct("index.html")}" href="index.html">Accueil</a></li>
              <li class="nav-item"><a class="nav-link ${isAct("services.html")}" href="services.html">Services</a></li>
              <li class="nav-item"><a class="nav-link ${isAct("realisations.html")}" href="realisations.html">Réalisations</a></li>
              <li class="nav-item"><a class="nav-link ${isAct("simulateur.html")}" href="simulateur.html">Simulateur ROI</a></li>
              <li class="nav-item"><a class="nav-link ${isAct("articles.html")}" href="articles.html">Articles</a></li>
              <li class="nav-item"><a class="nav-link ${isAct("contact.html")}" href="contact.html">Contact</a></li>
            </ul>
            <div class="d-flex align-items-center gap-2">
              <button id="themeToggle" class="btn-icon-circle" type="button" title="Changer de mode">
                <i class="bi bi-moon-stars-fill" id="themeIcon"></i>
              </button>
              <a href="contact.html" class="btn btn-volt btn-sm px-3 py-2 magnetic-btn">
                Demander un Devis <i class="bi bi-arrow-up-right ms-1"></i>
              </a>
            </div>
          </div>
        </div>
      </nav>
    </div>
  `;

  const footerHTML = `
    <footer class="footer-editorial pt-5 pb-4 no-print">
      <div class="container">
        <div class="row g-4 pb-5 border-bottom border-secondary border-opacity-25 align-items-center">
          <div class="col-lg-7">
            <span class="eyebrow text-volt mb-2">Démarrons votre projet</span>
            <h2 class="fw-bold text-white display-6 mb-0">Prêt à optimiser votre facture énergétique et votre infrastructure ?</h2>
          </div>
          <div class="col-lg-5 text-lg-end">
            <a href="contact.html" class="btn btn-volt btn-lg px-4 py-3 magnetic-btn">Planifier un Audit Gratuit <i class="bi bi-arrow-up-right ms-1"></i></a>
          </div>
        </div>

        <div class="row g-4 py-4">
          <div class="col-lg-4">
            <div class="d-flex align-items-center gap-2 mb-2">
              <span class="brand-mark">N</span>
              <span class="fw-bold text-white fs-5">Nexawatt Engineering</span>
            </div>
            <p class="small opacity-75 mb-0">
              Ingénierie électrique industrielle, centrales solaires photovoltaïques, réseaux fibre et maintenance préventive B2B au Maroc.
            </p>
          </div>
          <div class="col-6 col-lg-2">
            <h6 class="text-white fw-bold mb-3 small text-uppercase">Navigation</h6>
            <ul class="list-unstyled d-grid gap-2">
              <li><a href="index.html">Accueil</a></li>
              <li><a href="services.html">Services &amp; SLA</a></li>
              <li><a href="realisations.html">Réalisations</a></li>
            </ul>
          </div>
          <div class="col-6 col-lg-3">
            <h6 class="text-white fw-bold mb-3 small text-uppercase">Ressources</h6>
            <ul class="list-unstyled d-grid gap-2">
              <li><a href="simulateur.html">Simulateur Budget &amp; ROI</a></li>
              <li><a href="articles.html">Articles &amp; Guides</a></li>
              <li><a href="contact.html">Devis &amp; Audit</a></li>
            </ul>
          </div>
          <div class="col-lg-3">
            <h6 class="text-white fw-bold mb-3 small text-uppercase">Contact B2B</h6>
            <ul class="list-unstyled small d-grid gap-2 opacity-75">
              <li><i class="bi bi-telephone text-volt me-2"></i>+212 6 22 22 22 22</li>
              <li><i class="bi bi-envelope text-volt me-2"></i>contact@nexawatt.ma</li>
              <li><i class="bi bi-geo-alt text-volt me-2"></i>Casablanca • Rabat • Tanger • Tout le Maroc</li>
            </ul>
          </div>
        </div>

        <div class="d-flex flex-column flex-md-row justify-content-between align-items-center pt-3 border-top border-secondary border-opacity-25 small opacity-75">
          <span>&copy; 2026 Nexawatt Engineering Maroc.</span>
          <span>Architecture Web &amp; UI/UX par <strong>Anas EL BAHJA</strong></span>
        </div>
      </div>
    </footer>

    <a href="https://wa.me/212636409870?text=Bonjour%20Atlas%20Pro%20Services%2C%20je%20souhaite%20un%20devis%20B2B." target="_blank" rel="noopener noreferrer" class="wa-float no-print" title="WhatsApp B2B">
      <i class="bi bi-whatsapp"></i>
    </a>
    <button type="button" id="backToTop" class="back-to-top no-print" title="Retour en haut" aria-label="Retour en haut">
      <i class="bi bi-arrow-up"></i>
    </button>
  `;

  const hMount = document.getElementById("appHeader");
  const fMount = document.getElementById("appFooter");
  if (hMount) hMount.innerHTML = headerHTML;
  if (fMount) fMount.innerHTML = footerHTML;

  // Theme Switch
  const html = document.documentElement;
  const applyTheme = (mode) => {
    html.setAttribute("data-bs-theme", mode);
    localStorage.setItem("atlas_v3_theme", mode);
    const ic = document.getElementById("themeIcon");
    if (ic) ic.className = mode === "dark" ? "bi bi-sun-fill text-warning" : "bi bi-moon-stars-fill";
  };
  applyTheme(localStorage.getItem("atlas_v3_theme") || "light");

  const tBtn = document.getElementById("themeToggle");
  if (tBtn) {
    tBtn.addEventListener("click", () => {
      applyTheme(html.getAttribute("data-bs-theme") === "dark" ? "light" : "dark");
    });
  }

  // Fallback helper for images before Google Flow assets are added
  window.handleImgFallback = function (imgEl, labelText) {
    const parent = imgEl.parentElement;
    if (!parent || parent.querySelector(".img-fallback-overlay")) return;
    imgEl.style.display = "none";
    const div = document.createElement("div");
    div.className = "img-fallback-overlay";
    div.innerHTML = `<i class="bi bi-image fs-3 mb-1 text-volt"></i><div class="xsmall fw-semibold">${labelText}</div>`;
    parent.appendChild(div);
  };
})();
