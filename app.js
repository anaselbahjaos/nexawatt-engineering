(function () {
  const DATA = window.ATLAS_DATA || {};
  const CFG = window.ATLAS_CONFIG || {};
  const fmt = (n) => new Intl.NumberFormat("fr-FR").format(Math.round(n));
  const round500 = (n) => Math.round(n / 500) * 500;

  window.transferQuote = function (service, budget, details) {
    localStorage.setItem("atlas_v3_pending", JSON.stringify({ service, budget, details }));
    window.location.href = "contact.html";
  };

  /* -------------------------------------------
     HERO LIVE BILL-CUT MICRO-WIDGET (index.html)
     ------------------------------------------- */
  const heroSlider = document.getElementById("heroBillSlider");
  if (heroSlider) {
    const billVal = document.getElementById("heroBillVal");
    const saveVal = document.getElementById("heroSaveVal");
    const kwcVal = document.getElementById("heroKwcVal");
    const heroRoiBtn = document.getElementById("heroRoiBtn");

    const updateHeroWidget = () => {
      const monthly = Number(heroSlider.value);
      const annualSave = monthly * 12 * 0.48;
      const kwc = Math.max(8, Math.round(monthly / 165));
      billVal.textContent = `${fmt(monthly)} DH / mois`;
      saveVal.textContent = `${fmt(annualSave)} DH / an`;
      kwcVal.textContent = `~${kwc} kWc`;
    };

    heroSlider.addEventListener("input", updateHeroWidget);
    updateHeroWidget();

    if (heroRoiBtn) {
      heroRoiBtn.addEventListener("click", () => {
        localStorage.setItem("atlas_v3_hero_bill", heroSlider.value);
        window.location.href = "simulateur.html";
      });
    }
  }

  /* -------------------------------------------
     HOME BENTO POLES & FEATURED CASES (index.html)
     ------------------------------------------- */
  const polesGrid = document.getElementById("homePolesGrid");
  if (polesGrid && DATA.poles) {
    polesGrid.innerHTML = DATA.poles
      .map(
        (p) => `
        <div class="col-md-6 reveal-item">
          <div class="bento-card d-flex flex-column justify-content-between">
            <div>
              <div class="d-flex justify-content-between align-items-start mb-3">
                <span class="bento-num">${p.num}</span>
                <span class="btn-icon-circle text-brand"><i class="bi ${p.icon}"></i></span>
              </div>
              <h3 class="h4 fw-bold mb-2">${p.title}</h3>
              <p class="small text-muted-custom mb-3">${p.desc}</p>
            </div>
            <div class="d-flex flex-wrap justify-content-between align-items-center gap-2 pt-3 border-top">
              <div class="d-flex flex-wrap gap-1">
                ${p.tags.map((t) => `<span class="badge rounded-pill text-bg-light border text-dark fw-semibold">${t}</span>`).join("")}
              </div>
              <a href="services.html" class="text-brand fw-bold small text-decoration-none">Détails <i class="bi bi-arrow-right"></i></a>
            </div>
          </div>
        </div>`
      )
      .join("");
  }

  /* -------------------------------------------
     CASE STUDIES RENDER + MODAL (index & realisations)
     ------------------------------------------- */
  const modalEl = document.getElementById("caseModal");
  const caseModal = modalEl ? new bootstrap.Modal(modalEl) : null;
  let currentCase = null;

  function openCase(id) {
    if (!caseModal || !DATA.projects) return;
    const p = DATA.projects.find((item) => item.id === id);
    if (!p) return;
    currentCase = p;
    document.getElementById("cmCat").textContent = p.categoryLabel;
    document.getElementById("cmTitle").textContent = p.title;
    document.getElementById("cmClient").textContent = p.client;
    document.getElementById("cmCity").textContent = p.location;
    document.getElementById("cmImpact").textContent = p.impact;
    document.getElementById("cmSpecs").textContent = p.specs;
    document.getElementById("cmDesc").textContent = p.fullDesc;
    const imgWrap = document.getElementById("cmImgWrap");
    imgWrap.innerHTML = `<img src="${p.image}" alt="${p.title}" class="w-100 h-100 object-fit-cover" onerror="handleImgFallback(this, '${p.image}')" />`;
    caseModal.show();
  }

  const cmQuoteBtn = document.getElementById("cmQuoteBtn");
  if (cmQuoteBtn) {
    cmQuoteBtn.addEventListener("click", () => {
      if (!currentCase) return;
      const map = {
        solar: "Énergie Solaire Photovoltaïque",
        electricity: "Électricité Industrielle / TGBT",
        maintenance: "Maintenance Préventive & Support IT",
        network: "Câblage Réseau & Vidéosurveillance IP"
      };
      window.transferQuote(
        map[currentCase.category] || "Énergie Solaire Photovoltaïque",
        currentCase.budget,
        `Projet similaire à : ${currentCase.title} (${currentCase.location}).`
      );
    });
  }

  function renderCases(container, items, colClass) {
    container.innerHTML = items
      .map(
        (p) => `
        <div class="${colClass} reveal-item">
          <article class="case-card h-100" data-case-id="${p.id}">
            <div class="case-img-wrap">
              <span class="case-badge-float">${p.impact}</span>
              <img src="${p.image}" alt="${p.title}" onerror="handleImgFallback(this, '${p.image}')" />
            </div>
            <div class="p-4">
              <div class="d-flex justify-content-between align-items-center mb-2 xsmall text-muted-custom fw-semibold">
                <span class="text-brand text-uppercase">${p.categoryLabel}</span>
                <span><i class="bi bi-geo-alt me-1"></i>${p.location}</span>
              </div>
              <h3 class="h5 fw-bold mb-2">${p.title}</h3>
              <p class="small text-muted-custom mb-0">${p.shortDesc}</p>
            </div>
          </article>
        </div>`
      )
      .join("");

    container.querySelectorAll(".case-card").forEach((el) => {
      el.addEventListener("click", () => openCase(Number(el.dataset.caseId)));
    });
  }

  const homeCases = document.getElementById("homeCasesGrid");
  if (homeCases && DATA.projects) {
    renderCases(homeCases, DATA.projects.slice(0, 4), "col-12");
  }

  const allCasesGrid = document.getElementById("allCasesGrid");
  if (allCasesGrid && DATA.projects) {
    const searchEl = document.getElementById("caseSearch");
    const filterBtns = document.querySelectorAll("#caseFilters button");
    let activeCat = "all";

    const updateCases = () => {
      const q = (searchEl ? searchEl.value : "").trim().toLowerCase();
      const list = DATA.projects.filter((p) => {
        const okC = activeCat === "all" || p.category === activeCat;
        const okQ = !q || p.title.toLowerCase().includes(q) || p.location.toLowerCase().includes(q) || p.shortDesc.toLowerCase().includes(q);
        return okC && okQ;
      });
      if (!list.length) {
        allCasesGrid.innerHTML = `<div class="col-12 text-center py-5 text-muted-custom">Aucun projet trouvé pour cette recherche.</div>`;
      } else {
        renderCases(allCasesGrid, list, "col-md-6 col-lg-4");
      }
    };

    filterBtns.forEach((b) => {
      b.addEventListener("click", () => {
        filterBtns.forEach((btn) => btn.classList.remove("active", "btn-volt"));
        b.classList.add("active", "btn-volt");
        activeCat = b.dataset.cat;
        updateCases();
      });
    });
    if (searchEl) searchEl.addEventListener("input", updateCases);
    updateCases();
  }

  /* -------------------------------------------
     SERVICES PAGE : SLA PACKS (Mensuel / Annuel)
     ------------------------------------------- */
  const slaGrid = document.getElementById("slaPacksGrid");
  if (slaGrid && DATA.maintenancePacks) {
    const billingSwitch = document.getElementById("annualBillingSwitch");

    const drawPacks = () => {
      const isAnnual = billingSwitch && billingSwitch.checked;
      slaGrid.innerHTML = DATA.maintenancePacks
        .map((pk) => {
          let priceStr = "Sur Devis";
          if (pk.monthly) {
            const p = isAnnual ? Math.round(pk.monthly * 0.85) : pk.monthly;
            priceStr = `${fmt(p)} DH / mois`;
          }
          return `
            <div class="col-lg-4 reveal-item">
              <div class="bento-card d-flex flex-column justify-content-between ${pk.featured ? "border-success border-2" : ""}">
                <div>
                  ${pk.featured ? `<span class="badge bg-success mb-2">Recommandé PME</span>` : ""}
                  <h3 class="h4 fw-bold">${pk.name}</h3>
                  <div class="h3 fw-bold text-brand my-2">${priceStr}</div>
                  <p class="small text-muted-custom mb-3">${pk.desc}</p>
                  <ul class="list-unstyled small d-grid gap-2 mb-4">
                    ${pk.features.map((f) => `<li><i class="bi bi-check2-circle text-brand me-2"></i>${f}</li>`).join("")}
                  </ul>
                </div>
                <button type="button" class="btn ${pk.featured ? "btn-volt" : "btn-dark-pill"} w-100 py-2 pack-btn" data-pack="${pk.name} (${priceStr})">
                  Sélectionner ce Pack
                </button>
              </div>
            </div>`;
        })
        .join("");

      slaGrid.querySelectorAll(".pack-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
          window.transferQuote("Maintenance Préventive & Support IT", btn.dataset.pack, `Souscription souhaitée : ${btn.dataset.pack}`);
        });
      });
    };

    if (billingSwitch) billingSwitch.addEventListener("change", drawPacks);
    drawPacks();
  }

  /* -------------------------------------------
     SIMULATEUR PAGE (Budget + ROI 5 Ans Chart.js)
     ------------------------------------------- */
  const simRoot = document.getElementById("simRoot");
  if (simRoot) {
    const cService = document.getElementById("calcService");
    const cScale = document.getElementById("calcScale");
    const cScaleLbl = document.getElementById("calcScaleLbl");
    const cComp = document.getElementById("calcComp");
    const cUrg = document.getElementById("calcUrg");
    const estOut = document.getElementById("estOutput");
    const estDur = document.getElementById("estDuration");
    const sendEstBtn = document.getElementById("sendEstBtn");
    let budgetChart = null;
    let estStr = "";

    const mapCfg = {
      solar: { base: 36000, unit: "kWc", mult: 10, durs: ["1-2 sem.", "2-3 sem.", "4-6 sem."], label: "Énergie Solaire Photovoltaïque" },
      electricity: { base: 14500, unit: "m²", mult: 150, durs: ["5-10 j.", "2-3 sem.", "3-5 sem."], label: "Électricité Industrielle / TGBT" },
      maintenance: { base: 3800, unit: "postes", mult: 12, durs: ["48h", "1 sem.", "2 sem."], label: "Maintenance Préventive & Support IT" },
      network: { base: 6800, unit: "points", mult: 8, durs: ["3-5 j.", "1-2 sem.", "2-3 sem."], label: "Câblage Réseau & Vidéosurveillance IP" }
    };

    const runBudget = () => {
      const cfg = mapCfg[cService.value];
      const sc = Number(cScale.value);
      const cp = Number(cComp.value);
      const urg = cUrg.checked;
      const qty = sc * cfg.mult;
      const idx = sc <= 3 ? 0 : sc <= 7 ? 1 : 2;
      cScaleLbl.textContent = `~${fmt(qty)} ${cfg.unit}`;

      let total = cfg.base * sc * cp;
      if (urg) total *= 1.1;

      const min = round500(total * 0.9);
      const max = round500(total * 1.12);
      estStr = `${fmt(min)} – ${fmt(max)} DH HT`;
      estOut.textContent = estStr;
      estDur.textContent = cfg.durs[idx];

      const ctx = document.getElementById("budgetPieChart");
      if (ctx && typeof Chart !== "undefined") {
        if (budgetChart) budgetChart.destroy();
        budgetChart = new Chart(ctx, {
          type: "doughnut",
          data: {
            labels: ["Matériel (62%)", "Ingénierie & Pose (26%)", "Garantie & Tests (12%)"],
            datasets: [{ data: [62, 26, 12], backgroundColor: ["#10b981", "#d4ff33", "#38bdf8"], borderWidth: 0 }]
          },
          options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { position: "bottom", labels: { color: "#e2e8f0", boxWidth: 11 } } } }
        });
      }
    };

    [cService, cScale, cComp, cUrg].forEach((el) => {
      el.addEventListener("input", runBudget);
      el.addEventListener("change", runBudget);
    });
    sendEstBtn.addEventListener("click", () => {
      window.transferQuote(mapCfg[cService.value].label, estStr, `Estimation depuis le simulateur (${cScaleLbl.textContent}).`);
    });
    runBudget();

    // ROI Solar
    const roiBill = document.getElementById("roiBill");
    const heroSavedBill = localStorage.getItem("atlas_v3_hero_bill");
    if (heroSavedBill) {
      roiBill.value = heroSavedBill;
      localStorage.removeItem("atlas_v3_hero_bill");
    }

    const roiShift = document.getElementById("roiShift");
    let roiChart = null;
    let roiPayload = {};

    const runRoi = () => {
      const bill = Math.max(1500, Number(roiBill.value) || 18000);
      const factor = Number(roiShift.value);
      const annualSave = Math.round(bill * 12 * factor);
      const kwc = Math.max(6, Math.round(bill / 165));
      const capex = kwc * 8800;
      const payback = (capex / annualSave).toFixed(1);

      document.getElementById("roiKwc").textContent = `${kwc} kWc`;
      document.getElementById("roiSave").textContent = `${fmt(annualSave)} DH/an`;
      document.getElementById("roiYears").textContent = `${payback} ans`;

      roiPayload = {
        budget: `${fmt(round500(capex * 0.92))} – ${fmt(round500(capex * 1.08))} DH HT`,
        details: `Étude ROI Solaire : Facture ${fmt(bill)} DH/mois | Puissance ~${kwc} kWc | Économie ~${fmt(annualSave)} DH/an.`
      };

      const ctxRoi = document.getElementById("roiBarChart");
      if (ctxRoi && typeof Chart !== "undefined") {
        const yrs = ["Année 1", "Année 2", "Année 3", "Année 4", "Année 5"];
        if (roiChart) roiChart.destroy();
        roiChart = new Chart(ctxRoi, {
          type: "bar",
          data: {
            labels: yrs,
            datasets: [
              { label: "Économies cumulées (DH)", data: yrs.map((_, i) => annualSave * (i + 1)), backgroundColor: "#059669", borderRadius: 6 },
              { label: "Investissement initial (DH)", data: yrs.map(() => capex), type: "line", borderColor: "#d4ff33", borderWidth: 3, pointRadius: 4, fill: false }
            ]
          },
          options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { position: "bottom" } }, scales: { y: { beginAtZero: true } } }
        });
      }
    };

    [roiBill, roiShift].forEach((el) => {
      el.addEventListener("input", runRoi);
      el.addEventListener("change", runRoi);
    });
    document.getElementById("sendRoiBtn").addEventListener("click", () => {
      window.transferQuote("Énergie Solaire Photovoltaïque", roiPayload.budget, roiPayload.details);
    });
    runRoi();
  }

  /* -------------------------------------------
     ARTICLES PAGE (articles.html) & HOME PREVIEW
     ------------------------------------------- */
  const articleModalEl = document.getElementById("articleReaderModal");
  const articleModal = articleModalEl ? new bootstrap.Modal(articleModalEl) : null;

  function openArticle(id) {
    if (!articleModal || !DATA.articles) return;
    const art = DATA.articles.find((a) => a.id === id);
    if (!art) return;
    document.getElementById("artBadge").textContent = `${art.category} • ${art.readTime}`;
    document.getElementById("artModalTitle").textContent = art.title;
    document.getElementById("artMeta").textContent = `Par ${art.author} — ${art.date}`;
    document.getElementById("artCoverWrap").innerHTML = `<img src="${art.image}" alt="${art.title}" class="w-100 h-100 object-fit-cover" onerror="handleImgFallback(this, '${art.image}')" />`;
    document.getElementById("artBodyContent").innerHTML = art.content.map((para) => `<p class="mb-3">${para}</p>`).join("");
    articleModal.show();
  }

  function renderArticles(container, items, colClass) {
    container.innerHTML = items
      .map(
        (a) => `
        <div class="${colClass} reveal-item">
          <a class="article-card article-card-link" href="article.html?id=${a.id}" aria-label="Lire l'article : ${a.title}">
            <div class="article-img-wrap">
              <img src="${a.image}" alt="${a.title}" onerror="handleImgFallback(this, '${a.image}')" />
            </div>
            <div class="p-4 d-flex flex-column justify-content-between flex-grow-1">
              <div>
                <div class="d-flex justify-content-between xsmall text-muted-custom fw-semibold mb-2">
                  <span class="text-brand text-uppercase">${a.category}</span>
                  <span><i class="bi bi-clock me-1"></i>${a.readTime}</span>
                </div>
                <h3 class="h5 fw-bold mb-2">${a.title}</h3>
                <p class="small text-muted-custom mb-3">${a.excerpt}</p>
              </div>
              <div class="pt-2 border-top d-flex justify-content-between align-items-center xsmall fw-bold">
                <span>${a.date}</span>
                <span class="text-brand">Lire l'article <i class="bi bi-arrow-right ms-1"></i></span>
              </div>
            </div>
          </a>
        </div>`
      )
      .join("");
  }

  const homeArticlesGrid = document.getElementById("homeArticlesGrid");
  if (homeArticlesGrid && DATA.articles) {
    renderArticles(homeArticlesGrid, DATA.articles.slice(0, 3), "col-lg-4");
  }

  const allArticlesGrid = document.getElementById("allArticlesGrid");
  if (allArticlesGrid && DATA.articles) {
    const artBtns = document.querySelectorAll("#articleFilters button");
    const drawArticles = (cat) => {
      const list = cat === "all" ? DATA.articles : DATA.articles.filter((a) => a.category === cat);
      renderArticles(allArticlesGrid, list, "col-md-6");
    };
    artBtns.forEach((b) => {
      b.addEventListener("click", () => {
        artBtns.forEach((btn) => btn.classList.remove("active", "btn-volt"));
        b.classList.add("active", "btn-volt");
        drawArticles(b.dataset.cat);
      });
    });
    drawArticles("all");
  }

  /* -------------------------------------------
     INDIVIDUAL ARTICLE PAGE (article.html?id=...)
     ------------------------------------------- */
  const articlePage = document.getElementById("articlePage");
  if (articlePage && DATA.articles) {
    const articleId = Number(new URLSearchParams(window.location.search).get("id"));
    const article = DATA.articles.find((item) => item.id === articleId) || DATA.articles[0];
    const setText = (id, value) => {
      const el = document.getElementById(id);
      if (el) el.textContent = value;
    };

    document.title = `${article.title} | Nexawatt Engineering`;
    setText("articleCategory", article.category);
    setText("articleReadTime", article.readTime);
    setText("articleTitle", article.title);
    setText("articleMeta", `Par ${article.author} — ${article.date}`);

    const cover = document.getElementById("articleCover");
    if (cover) {
      cover.innerHTML = `<img src="${article.image}" alt="${article.title}" onerror="handleImgFallback(this, '${article.image}')" />`;
    }

    const articleBody = document.getElementById("articleBody");
    if (articleBody) {
      articleBody.innerHTML = article.content.map((paragraph) => `<p>${paragraph}</p>`).join("");
    }

    const relatedGrid = document.getElementById("relatedArticles");
    if (relatedGrid) {
      const related = DATA.articles.filter((item) => item.id !== article.id).slice(0, 3);
      relatedGrid.innerHTML = related
        .map((item) => `
          <div class="col-md-4">
            <a class="article-card article-card-link h-100" href="article.html?id=${item.id}">
              <div class="article-img-wrap">
                <img src="${item.image}" alt="${item.title}" onerror="handleImgFallback(this, '${item.image}')" />
              </div>
              <div class="p-3 d-flex flex-column flex-grow-1">
                <div class="xsmall text-brand fw-bold text-uppercase mb-2">${item.category}</div>
                <h3 class="h6 fw-bold mb-0">${item.title}</h3>
              </div>
            </a>
          </div>`)
        .join("");
    }
  }

  /* -------------------------------------------
     CONTACT & DEVIS PAGE (contact.html)
     ------------------------------------------- */
  const quoteForm = document.getElementById("quoteForm");
  if (quoteForm) {
    const pendingRaw = localStorage.getItem("atlas_v3_pending");
    if (pendingRaw) {
      try {
        const p = JSON.parse(pendingRaw);
        if (p.service) document.getElementById("serviceType").value = p.service;
        if (p.budget) document.getElementById("estimatedBudget").value = p.budget;
        if (p.details) document.getElementById("details").value = p.details;
        document.getElementById("importedAlert")?.classList.remove("d-none");
        localStorage.removeItem("atlas_v3_pending");
      } catch (e) {}
    }

    quoteForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      const company = document.getElementById("companyName").value.trim();
      const contact = document.getElementById("contactName").value.trim();
      const email = document.getElementById("email").value.trim();
      const phone = document.getElementById("phone").value.trim();
      const city = document.getElementById("city").value;
      const service = document.getElementById("serviceType").value;
      const budget = document.getElementById("estimatedBudget").value.trim() || "À définir";
      const details = document.getElementById("details").value.trim();
      const fb = document.getElementById("quoteFeedback");

      if (!company || !contact || !email || !phone || !city || !details) {
        fb.className = "mt-3 alert alert-warning";
        fb.innerHTML = `<i class="bi bi-exclamation-triangle me-2"></i>Veuillez remplir tous les champs obligatoires (*).`;
        return;
      }

      const ref = "APS-" + Math.floor(10000 + Math.random() * 90000);
      const payload = { ref, company, contact, email, phone, city, service, budget, details, date: new Date().toISOString().slice(0, 10) };

      const history = JSON.parse(localStorage.getItem("atlas_v3_quotes") || "[]");
      history.unshift(payload);
      localStorage.setItem("atlas_v3_quotes", JSON.stringify(history));

      if (CFG.N8N_WEBHOOK_URL) {
        fetch(CFG.N8N_WEBHOOK_URL, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload)
        }).catch(() => {});
      }

      fb.className = "mt-3 alert alert-success";
      fb.innerHTML = `<i class="bi bi-check-circle-fill me-2"></i><strong>Demande enregistrée avec succès !</strong> Référence : <code>${ref}</code>.`;

      document.getElementById("receiptCard").classList.remove("d-none");
      document.getElementById("recRef").textContent = ref;
      document.getElementById("recComp").textContent = `${company} (${contact})`;
      document.getElementById("recSvc").textContent = service;
      document.getElementById("recBud").textContent = budget;
      quoteForm.reset();
    });

    const rdvForm = document.getElementById("rdvForm");
    if (rdvForm) {
      rdvForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const rdvMsg = document.getElementById("rdvFeedback");
        const c = document.getElementById("rdvCompany").value.trim();
        const d = document.getElementById("rdvDate").value;
        if (!c || !d) return;
        rdvMsg.className = "mt-3 alert alert-success small mb-0";
        rdvMsg.innerHTML = `<i class="bi bi-calendar-check me-2"></i>Audit sur site pré-réservé le <strong>${d}</strong> pour <strong>${c}</strong>.`;
        rdvForm.reset();
      });
    }
  }
})();
