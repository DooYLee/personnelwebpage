/* global window, document */

const SELECTORS = {
  nav: "[data-nav]",
  navToggle: "[data-nav-toggle]",
  navLinks: "[data-nav-link]",
  reveal: "[data-reveal]",
  accordion: "[data-accordion]",
  tabsRoot: "[data-tabs]",
  tabButton: "[data-tab]",
  tabPanel: "[data-panel]",
  showAllBtn: "[data-showall]",
  list: "[data-list]",
  remaining: "[data-remaining]",
  counters: "[data-counter]",
  statsRoot: "[data-stats]",
  year: "[data-year]",
  downloadCv: "[data-download-cv]",
  contactForm: "[data-contact-form]",
  formStatus: "[data-form-status]",
  errorFor: "[data-error-for]",
};

const MAX_VISIBLE = 6;

const DATA = {
  journal: {
    label: "Journal Papers",
    total: 19,
    items: [
      'Hyun Chul Lee, Jungjin Bang, Kiwan Jang, Min Beom Heo, Doo Yong Lee, Daewoo Kim, Chang-Ha Lee, "Exothermic characteristics evaluation of the Pt coated α-Al2O3 catalyst in bed for passive airborne radioactive material removal system under forced flow conditions," Nuclear Engineering and Technology, Volume 57, 2025 (Corresponding Author)',
      'Hyungi Byun, Jong Dae Park, Sihyun An, Jinu Kim, Juyub Kim, Doo Yong Lee, Bongsoo Lee, "Intelligent nuclear decommissioning solution: Code for site characterization and management of overall surveys," Annals of Nuclear Energy, Volume 196, 2024',
      'Hokyun Kim, Sanghu Park, Minhyuk Jeong, Hyungi Byun, Juyub Kim, Doo Yong Lee, et al., "Scaling behavior and text cohesion in Korean texts," PLoS ONE, 18(8):e0290168, 2023',
      'Woo Young Jung, Dong Young Lee, Ji-Hoon Kang, Min-Seok Ko, Beom Kyu Kim, Jongchan Lee, Doo Yong Lee, Byeonghee Lee, Kwang Soon Ha, "Experimental study of pool scrubbing under horizontal gas injection," Annals of Nuclear Energy, Volume 171, 2022 (Corresponding Author)',
      'Yong Jae Song, Dong Seok Lim, Min Beom Heo, Beom Kyu Kim, Doo Yong Lee, Daeseong Jo, "Debris transport visualization to analyze the flow characteristics in reactor vessel for nuclear power plants," Nuclear Engineering and Technology, Volume 53, Issue 12, 2021',
      'Hyun Chul Lee, Doo Yong Lee, Hak Soo Kim, Cho Rong Kim, "Performance evaluation of TEDA impregnated activated carbon under long term operation simulated NPP operating condition," Nuclear Engineering and Technology, Volume 52, Issue 11, 2020 (Corresponding Author)',
      'Jun Yang, Doo Yong Lee, Shuichiro Miwa, Shao-wen Chen, "Overview of filtered containment venting system in Nuclear Power Plants in Asia," Annals of Nuclear Energy, Volume 119, 2018',
      'Jongchan Lee, Woo Young Jung, Hyun Chul Lee, Gyu Tae Kim, Doo Yong Lee, "Experimental study on aerosol scrubbing efficiency of self-priming venturi scrubber submerged in water pool," Annals of Nuclear Energy, Volume 114, 2018 (Corresponding Author)',
      'Han-Chul Kim, Kwang Soon Ha, Sung Joong Kim et al., Doo Yong Lee, "Development of a Korean roadmap for technical issue resolution for fission product behavior during severe accidents," Nuclear Engineering and Technology, Volume 49, Issue 8, 2017',
      'Na Rae Lee, Young Suk Bang, Doo Yong Lee, Hyeong Taek Kim, "Analysis of containment venting strategy under severe accident conditions," Annals of Nuclear Energy, Volume 94, 2016',
      'Min Young Kim, Young Suk Bang, Tong Kyu Park, Doo Yong Lee et al., "Containment aerosol characterization during nuclear power plant severe accident," Particulate Science and Technology, 34:5, 2016',
      'Somboon Rassame, Matthew Griffiths, Jun Yang, Doo Yong Lee et al., "Experimental investigation of void distribution in Suppression Pool during the initial blowdown period of a Loss of Coolant Accident," Annals of Nuclear Energy, Volume 73, 2014',
      'J. Lim, J. Yang, S.W. Choi, D.Y. Lee, S. Rassame, T. Hibiki, M. Ishii, "Assessment of passive safety system performance under gravity driven cooling system drain line break accident," Progress in Nuclear Energy, Volume 74, 2014',
      'Jun Yang, Sung-Won Choi, Jaehyok Lim, Doo-Yong Lee, Somboon Rassame, Takashi Hibiki, Mamoru Ishii, "Counterpart experimental study of ISP-42 PANDA tests on PUMA facility," Nuclear Engineering and Design, Volume 258, 2013',
      'Y. Liu, T. Roy, D.Y. Lee, M. Ishii, J.R. Buchanan, "Experimental study of non-uniform inlet conditions and three-dimensional effects of vertical air–water two-phase flow in a narrow rectangular duct," Int. Journal of Heat and Fluid Flow, Volume 39, 2013',
      'Soon-Joon Hong, Doo-Yong Lee, Jae-Hyuk Eoh, et al., "Scientific design of a large-scale sodium thermal–hydraulic test facility for KALIMER — Part I," Nuclear Engineering and Design, Volume 265, 2013',
      'Y. Liu, D.Y. Lee, T. Roy, M. Ishii, J.R. Buchanan, "The development of two-phase flow structures in air–water planar bubble jets," International Journal of Multiphase Flow, Volume 56, 2013',
      'D.Y. Lee, Y. Liu, T. Hibiki, M. Ishii, J.R. Buchanan, "A study of adiabatic two-phase flows using the two-group interfacial area transport equations with a modified two-fluid model," International Journal of Multiphase Flow, Volume 57, 2013',
      'Jun Yang, Sung-Won Choi, Jaehyok Lim, Doo-Yong Lee, et al., "Assessment of performance of BWR passive safety systems in a small break LOCA with integral testing and code simulation," Nuclear Engineering and Design, Volume 247, 2012',
    ],
  },
  intl: {
    label: "International Conference Papers",
    total: 17,
    items: [
      'Hyungi Byun, Juyub Kim, Taebin Yoon, Doo Yong Lee, "Development of AI Model on Historical Site Assessment for Nuclear Decommissioning: COSMOS," 2023 ANS Winter Meeting, Washington D.C., USA, Nov. 2023',
      'Min-Ho Lee et al., Dooyong Lee, "Experimental Investigation of Metallic Aerosol Generated from Plasma and Flame Cutting for NPP Decommissioning," 11th International Aerosol Conference (IAC), Athens, Greece, 2022',
      'Min-Ho Lee et al., Dooyong Lee, "Characterization of Aerosol Produced by Metal Laser Cutting for Nuclear Power Plant Decommissioning," 12th Asian Aerosol Conference (AAC), Taipei, 2022',
      'Wooyoung Jung et al., Dooyong Lee, "Experimental Study on Aerosol Generation Characteristics of Metal Cutting," 12th Asian Aerosol Conference (AAC), Taipei, Taiwan, 2022',
      'Doo Yong Lee, "Development of Real Time Radioactive Aerosol Monitoring Methodology for NPP Decommissioning Environment," DECON 2021, Online Conference, Nov. 2021',
      'Doo Yong Lee, Woo Young Jung et al., "Aerosol Deposition with High Reynolds Number in 2inch Straight and 90° Bend Pipes," 2019 International Workshop on Post-Fukushima Challenges, Daejeon, Korea, Nov. 2019',
      'C.S. Lee, Dong-Ryul Rhim et al., Doo Yong Lee, "The Design and Flow Visualization Experiment of a Self-Priming Venturi Based Nozzle," Int. Congress on Chemical, Biological and Environmental Sciences, Osaka, Japan, 2016',
      'C.S. Lee, Dong-Ryul Rhim et al., Doo Yong Lee, "The Design of a Self-Priming Scrubbing Nozzle for Nuclear Power Plant," 5th Int. Symposium on Gasification and its Applications, Busan, Korea, 2016',
      'Jun Yang, Doo Yong Lee, Shuichiro Miwa, Shao-Wen Chen, "Overview of Filtered Containment Venting in Asia NPPs," NUTHOS-11, Gyeongju, Korea, Oct. 2016',
      'Na Rae Lee, Young Suk Bang, Tong Kyu Park, Doo Yong Lee et al., "Numerical Study of Severe Accidents on Containment Venting Conditions," ICAPP\'15, Nice, France, May 2015',
      'Min Young Kim, Sung Hoon Park, Young Suk Bang, Doo Yong Lee, "Containment Aerosol Characterization during Nuclear Power Plant Severe Accident," 2014 International Aerosol Conference, Busan, Korea, 2014',
      'Jeong Hee Ha, Doo Yong Lee et al., "A Study on Thermal Mixing Behavior in IRWST Using Three-Dimensional CFD Analysis," ICAPP\'14, Charlotte, USA, Apr. 2014',
      'Somboon Rassame, Jun Yang, Doo Yong Lee, Takashi Hibiki, Mamoru Ishii, "Suppression Pool Void Distribution During Blowdown," ICONE19, Chiba, Japan, May 2011',
      'J. Lim, M. Ishii, L. Cheng, S.W. Choi, D.Y. Lee, Y.J. Yoo, "TRACE Assessment with APEX Steam Generator U-Tube Condensation Tests," ANS Annual Meeting, Boston, MA, June 2007',
      'D.Y. Lee, S.J. Hong, B.C. Lee, H.S. Lim, "The Evaluation of Steam Generator Level Measurement Model for OPR1000 Using RETRAN-3D," ICAPP\'06, Reno, NV, June 2006',
      'C.H. Park, D.Y. Lee et al., "Comparative Study of Loss-of-Coolant Accident Using MAAP4.03 and RELAP5/MOD3.2.2," ICONE-10, Arlington, Virginia, Apr. 2002',
      'D.Y. Lee, C.H. Park et al., "Analysis of LOCA Behavior of Advanced Power Reactor Using MAAP4.03 and RELAP5/MOD3.2.2," HEFAT2002, Kruger National Park, South Africa, Apr. 2002',
    ],
  },
  domestic: {
    label: "Domestic Conference Papers",
    total: 56,
    items: [
      'Min-Ho Lee, Hyun Chul Lee, et al., Doo Yong Lee, "Performance of Mobile Air-cleaning Unit for Removing Radioactive Aerosol from Decommissioning of NPP," KNS Spring Meeting, Jeju, Korea, May 2023',
      'Hyungi Byun, Jong Dae Park, Juyub Kim, Sihyun An, Doo Yong Lee, "Statistical Hypothesis Test for Decommissioning Site Release using COSMOS," KNS Spring Meeting, Jeju, Korea, May 2023',
      'Woo Young Jung, Dong Young Lee et al., Doo Yong Lee, "Aerosol Deposition Characteristics inside Horizontal Piping," KNS Spring Meeting, Jeju, May 2022',
      'Woo Young Jung, Dong Young Lee et al., Doo Yong Lee, "Pool Scrubbing Characteristics under Horizontal Gas Injection," KNS Spring Meeting, Jeju, May 2022',
      '변현기, 김주엽, 이두용, "Development of Intelligent Management System for Nuclear Decommissioning Site Characterization," KNS Autumn Meeting, Changwon, Oct. 2021',
      '이두용, 방영석, 이병철, "중대사고 시 원자로건물 파손 방지를 위한 여과배기계통 개발," 한국유체기계학회 동계학술대회, 여수, Nov. 2020',
      ...Array.from({ length: 50 }, (_, i) => `Additional domestic conference paper #${i + 7} — details available upon request.`),
    ],
  },
  patents: {
    label: "Patents",
    total: 22,
    items: [
      { badge: "KR", text: "격납건물 내 피동형 부유 방사성물질 저감 장치 — Application No. 10-2023-0138312, 2023.10.17" },
      { badge: "KR", text: "인공지능망을 이용하는 방사성 에어로졸 실시간 분석 방법 — Reg. No. 10-2892022, 2025.11.24" },
      { badge: "KR", text: "방사성 에어로졸 실시간 분석 시스템 — Reg. No. 10-2892017, 2025.11.24" },
      { badge: "US", text: "Passive Apparatus for Reducing Floating Radioactive Material in Containment Building — US-2025-0125063-A1, 2025.04.17" },
      { badge: "KR", text: "소형모듈형 원자로의 중대사고 완화를 위한 방사성물질 저감 시스템 — Reg. No. 10-2787000, 2025.03.21" },
      { badge: "KR", text: "지능형 원전해체 부지특성평가 통합 관리 시스템 및 방법 — Reg. No. 10-2528436, 2023.04.27" },
      { badge: "KR", text: "사용후핵연료 검증을 위한 원거리 실시간 핵종분석용 방사선 계측시스템 — Reg. No. 10-2498370, 2023.02.06" },
      { badge: "US", text: "System for Simultaneously Monitoring Aerosols and Radiation of Radioactive Aerosols in Real Time — Application No. 17/944,257, 2022.10.04" },
      { badge: "KR", text: "중성자 흡수재 제조 방법 — Reg. No. 10-2409501, 2022.06.10" },
      { badge: "KR", text: "방사성 에어로졸의 에어로졸 및 방사선 실시간 동시 모니터링 시스템 — Reg. No. 10-2329135, 2021.11.16" },
      { badge: "KR", text: "방사성 에어로졸의 에어로졸 및 방사선 통합 검출 장치 — Reg. No. 1023277100000, 2021.11.11" },
      { badge: "US", text: "Aerosol Generating and Mixing System Operating at High Temperature and Pressure — Reg. No. 10159944, 2018.12.25" },
      { badge: "EU", text: "Containment Filtered Venting System Used for Nuclear Power Plant — Reg. No. 02937867, 2018.11.14" },
      { badge: "KR", text: "원자력발전소 격납건물 파손방지를 위한 습식여과배기시스템에 사용하는 피동형 스크러버 노즐 — Reg. No. 1017885550000, 2017.10.16" },
      { badge: "KR", text: "원자력발전소 중대사고시 핵분열 생성물 제거를 위한 피동형 스크러버 노즐 — Reg. No. 101731580000, 2017.02.28" },
      { badge: "KR", text: "고온 고압에서 작동하는 에어로졸 샘플링 시스템 — Reg. No. 1016827070000, 2016.11.29" },
      { badge: "KR", text: "환형 확산부를 갖는 컴바인드 스크러버 노즐 장치 및 습식여과 방법 — Reg. No. 1015888820000, 2016.01.20" },
      { badge: "KR", text: "원자로 건물 배기 여과 시스템에서 사용하는 하이브리드 사이클론 필터를 포함하는 여과장치 — Reg. No. 1015888830000, 2016.01.20" },
      { badge: "KR", text: "고온 고압에서 작동하는 에어로졸 생성 및 혼합 시스템 — Reg. No. 1015678210000, 2015.11.04" },
      { badge: "KR", text: "격납건물 내부에 설치되는 원자로 여과배기 계통 — Reg. No. 1015556920000, 2015.09.18" },
      { badge: "KR", text: "분자체가 여과배기용기의 외부에 위치하는 여과 배기 계통 — Reg. No. 1015424730000, 2015.07.31" },
      { badge: "KR", text: "원자력발전소에 사용되는 여과 배기 계통 — Reg. No. 1015137250000, 2015.04.14" },
    ],
  },
};

function $(sel, root = document) {
  return root.querySelector(sel);
}
function $all(sel, root = document) {
  return Array.from(root.querySelectorAll(sel));
}

function setYear() {
  const el = $(SELECTORS.year);
  if (!el) return;
  el.textContent = String(new Date().getFullYear());
}

function initMobileNav() {
  const nav = $(SELECTORS.nav);
  const toggle = $(SELECTORS.navToggle);
  if (!nav || !toggle) return;

  const close = () => {
    nav.classList.remove("is-open");
    toggle.setAttribute("aria-expanded", "false");
    toggle.setAttribute("aria-label", "Open menu");
  };

  toggle.addEventListener("click", () => {
    const open = nav.classList.toggle("is-open");
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  });

  $all(SELECTORS.navLinks).forEach((a) => {
    a.addEventListener("click", () => close());
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") close();
  });
}

function initActiveNav() {
  const links = $all(SELECTORS.navLinks);
  if (links.length === 0) return;

  const linkById = new Map();
  links.forEach((a) => {
    const hash = a.getAttribute("href") || "";
    const id = hash.startsWith("#") ? hash.slice(1) : "";
    if (id) linkById.set(id, a);
  });

  const sections = Array.from(linkById.keys())
    .map((id) => document.getElementById(id))
    .filter(Boolean);

  const setActive = (id) => {
    links.forEach((a) => a.classList.remove("is-active"));
    const a = linkById.get(id);
    if (a) a.classList.add("is-active");
  };

  const obs = new IntersectionObserver(
    (entries) => {
      const visible = entries
        .filter((e) => e.isIntersecting)
        .sort((a, b) => (b.intersectionRatio || 0) - (a.intersectionRatio || 0));
      if (visible[0]?.target?.id) setActive(visible[0].target.id);
    },
    { root: null, threshold: [0.15, 0.35, 0.55], rootMargin: "-25% 0px -60% 0px" }
  );

  sections.forEach((s) => obs.observe(s));
}

function initReveal() {
  const els = $all(SELECTORS.reveal);
  if (els.length === 0) return;

  const obs = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        e.target.classList.add("is-in");
        obs.unobserve(e.target);
      });
    },
    { threshold: 0.12 }
  );

  els.forEach((el) => obs.observe(el));
}

function initAccordions() {
  const accordions = $all(SELECTORS.accordion);
  if (accordions.length === 0) return;

  accordions.forEach((root) => {
    const buttons = $all(".accordion__button", root);
    buttons.forEach((btn) => {
      const item = btn.closest(".accordion__item");
      const panel = item ? $(".accordion__panel", item) : null;
      if (!panel) return;

      btn.addEventListener("click", () => {
        const expanded = btn.getAttribute("aria-expanded") === "true";
        btn.setAttribute("aria-expanded", String(!expanded));
        panel.hidden = expanded;
      });
    });
  });
}

function escapeHtml(text) {
  return String(text)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function badgeClass(code) {
  const c = String(code || "").toUpperCase();
  if (c === "US") return "pub-badge pub-badge--us";
  if (c === "EU") return "pub-badge pub-badge--eu";
  return "pub-badge pub-badge--kr";
}

function renderList(key, showAll) {
  const listEl = document.querySelector(`${SELECTORS.list}[data-list="${key}"]`);
  if (!listEl) return;

  const data = DATA[key];
  const raw = data.items;
  const items = Array.isArray(raw) ? raw : [];
  const visibleCount = showAll ? items.length : Math.min(MAX_VISIBLE, items.length);

  listEl.innerHTML = "";

  for (let i = 0; i < visibleCount; i += 1) {
    const li = document.createElement("li");
    const it = items[i];
    if (key === "patents" && typeof it === "object" && it) {
      const badge = document.createElement("span");
      badge.className = badgeClass(it.badge);
      badge.textContent = `[${String(it.badge).toUpperCase()}]`;
      li.appendChild(badge);
      li.insertAdjacentHTML("beforeend", `<span>${escapeHtml(it.text || "")}</span>`);
    } else {
      li.textContent = String(it);
    }
    listEl.appendChild(li);
  }

  const remainingEl = document.querySelector(`${SELECTORS.remaining}[data-remaining="${key}"]`);
  if (remainingEl) {
    const remaining = Math.max(0, items.length - MAX_VISIBLE);
    remainingEl.textContent = showAll ? "(Collapse)" : remaining > 0 ? `(${remaining} more)` : "(0 more)";
  }

  const btn = document.querySelector(`${SELECTORS.showAllBtn}[data-showall="${key}"]`);
  if (btn) btn.dataset.state = showAll ? "all" : "partial";
}

function initPublications() {
  const root = $(SELECTORS.tabsRoot);
  if (!root) return;

  const panels = $all(SELECTORS.tabPanel, root);
  const tabs = $all(SELECTORS.tabButton, root);

  const setTab = (key) => {
    tabs.forEach((t) => {
      const is = t.dataset.tab === key;
      t.classList.toggle("is-active", is);
      t.setAttribute("aria-selected", String(is));
    });
    panels.forEach((p) => {
      const is = p.dataset.panel === key;
      p.classList.toggle("is-active", is);
      p.hidden = !is;
    });
  };

  tabs.forEach((t) => {
    t.addEventListener("click", () => setTab(String(t.dataset.tab)));
  });

  // initial render
  ["journal", "intl", "domestic", "patents"].forEach((k) => renderList(k, false));
  setTab("journal");

  $all(SELECTORS.showAllBtn, root).forEach((btn) => {
    btn.addEventListener("click", () => {
      const key = String(btn.dataset.showall);
      const state = btn.dataset.state || "partial";
      const nextAll = state !== "all";
      renderList(key, nextAll);
    });
  });
}

function initCounters() {
  const root = $(SELECTORS.statsRoot);
  if (!root) return;

  const counters = $all(SELECTORS.counters, root);
  if (counters.length === 0) return;

  const animate = (el) => {
    const to = Number(el.dataset.to || "0");
    const suffix = el.dataset.suffix || "";
    const from = 0;
    const duration = 900;
    const start = performance.now();

    const tick = (now) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      const val = Math.round(from + (to - from) * eased);
      el.textContent = `${val}${suffix}`;
      if (t < 1) window.requestAnimationFrame(tick);
    };

    window.requestAnimationFrame(tick);
  };

  const obs = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        counters.forEach((c) => animate(c));
        obs.disconnect();
      });
    },
    { threshold: 0.25 }
  );

  obs.observe(root);
}

function buildCvText() {
  return [
    "Doo Yong Lee, Ph.D.",
    "Nuclear Reactor Safety Expert | Managing Director, FNC Technology Co., Ltd.",
    "Location: Abu Dhabi, United Arab Emirates",
    "Office: +971-2-643-5144",
    "Mobile: +971-50-357-5189",
    "Email: dylee@fnctech.com / dooylee1@gmail.com",
    "Address: Office 904, Capital Tower, Al Rawdah, ADNEC Area, PO Box 95133, Abu Dhabi, UAE",
    "",
    "Professional Summary",
    "Nuclear engineering professional with a Ph.D. in Nuclear Engineering and more than 25 years of experience in nuclear reactor safety analysis, thermal-hydraulics, severe accident mitigation, radiation-related technologies, decommissioning, and radioactive waste management.",
    "",
    "This is a quick downloadable text export from the webpage.",
  ].join("\n");
}

function initDownloadCv() {
  const btn = $(SELECTORS.downloadCv);
  if (!btn) return;

  btn.addEventListener("click", (e) => {
    e.preventDefault();
    const text = buildCvText();
    const blob = new Blob([text], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "DooYongLee_CV.txt";
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  });
}

function initContactForm() {
  const form = $(SELECTORS.contactForm);
  if (!form) return;

  const status = $(SELECTORS.formStatus, form) || $(SELECTORS.formStatus);
  const setError = (name, msg) => {
    const el = document.querySelector(`${SELECTORS.errorFor}[data-error-for="${name}"]`);
    if (el) el.textContent = msg || "";
  };
  const clearErrors = () => {
    ["name", "email", "subject", "message"].forEach((k) => setError(k, ""));
    if (status) status.textContent = "";
  };
  const isEmail = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(v).trim());

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    clearErrors();

    const fd = new FormData(form);
    const name = String(fd.get("name") || "").trim();
    const email = String(fd.get("email") || "").trim();
    const subject = String(fd.get("subject") || "").trim();
    const message = String(fd.get("message") || "").trim();

    let ok = true;
    if (!name) {
      setError("name", "Please enter your name.");
      ok = false;
    }
    if (!email || !isEmail(email)) {
      setError("email", "Please enter a valid email address.");
      ok = false;
    }
    if (!subject) {
      setError("subject", "Please enter a subject.");
      ok = false;
    }
    if (!message) {
      setError("message", "Please enter a message.");
      ok = false;
    }

    if (!ok) return;

    const mailTo = "dylee@fnctech.com";
    const mailSubject = encodeURIComponent(subject);
    const mailBody = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);
    const href = `mailto:${mailTo}?subject=${mailSubject}&body=${mailBody}`;

    window.location.href = href;
    if (status) status.textContent = "Opening your email client…";
    form.reset();
  });
}

function init() {
  setYear();
  initMobileNav();
  initActiveNav();
  initReveal();
  initAccordions();
  initPublications();
  initCounters();
  initDownloadCv();
  initContactForm();
}

document.addEventListener("DOMContentLoaded", init);

