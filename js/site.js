(function () {
  "use strict";

  window.LITE_CONTENT_READY.then((site) => {
  const organization = site.organization;
  const route = (path) => `/${path ? `${path}/` : ""}`;
  const page = document.body.dataset.page || "home";
  const main = document.getElementById("main-content");
  const schoolManagement = site.projects.find((project) => project.slug === "school-management");

  const escapeAttribute = (value) => String(value).replaceAll("&", "&amp;").replaceAll('"', "&quot;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
  const link = (href, text, cls = "") => `<a class="${cls}" href="${href}">${text}</a>`;
  const button = (href, text, cls = "button button-primary") => link(href, `${text}<span aria-hidden="true"> ↗</span>`, cls);
  const eyebrow = (text) => `<p class="eyebrow">${text}</p>`;
  const heading = (kicker, title, text = "") => `<div class="section-heading">${eyebrow(kicker)}<h2>${title}</h2>${text ? `<p>${text}</p>` : ""}</div>`;
  const expertiseCards = site.expertise.map((item, index) => `
    <a class="expertise-card reveal" href="${route(`expertises/${item.slug}`)}">
      <span class="card-index">0${index + 1}</span><span class="card-icon" aria-hidden="true">${item.icon}</span>
      <h3>${item.title}</h3><p>${item.short}</p><span class="text-link">Découvrir <span aria-hidden="true">↗</span></span>
    </a>`).join("");

  function home() {
    return `
      <section class="hero section-shell">
        <div class="hero-copy">${eyebrow("Laboratoire d'innovation · Kinshasa")}
          <h1>La technologie<br>au service du <span class="gradient-text">possible.</span></h1>
          <p class="hero-intro">Le LITE développe les compétences, explore les nouvelles technologies et conçoit des solutions numériques pour accompagner les organisations, les entrepreneurs et les talents de demain.</p>
          <div class="button-row">${button(route("a-propos"), "Découvrir le LITE")}${button(route("solutions"), "Explorer nos solutions", "button button-quiet")}</div>
          <div class="hero-footnote"><span class="status-dot"></span> Laboratoire d'Innovation Technologique et Entrepreneuriale</div>
        </div>
        <div class="hero-visual" aria-label="Illustration abstraite de réseaux technologiques" role="img">
          <div class="orb orb-one"></div><div class="orb orb-two"></div><div class="orb orb-three"></div>
          <div class="orbit orbit-one"></div><div class="orbit orbit-two"></div><div class="orbit orbit-three"></div>
          <div class="visual-core"><span class="core-spark">✳</span><strong>LITE</strong><span>INNOVATION · RDC</span></div>
          <span class="floating-tag tag-code">01 / EXPÉRIMENTER</span><span class="floating-tag tag-data">02 / TRANSMETTRE</span><span class="floating-tag tag-idea">03 / TRANSFORMER</span>
          <div class="visual-grid"></div>
        </div>
        <a class="scroll-cue" href="#mission"><span></span> Explorer</a>
      </section>
      <section class="intro-band" id="mission"><div class="section-shell intro-layout"><div>${eyebrow("Un laboratoire, plusieurs leviers")}<h2>L'innovation au service<br>de la transformation.</h2></div><div><p>À la rencontre de la technologie, de la connaissance et de l'entrepreneuriat, le LITE explore des façons concrètes de répondre aux besoins d'aujourd'hui.</p>${link(route("a-propos"), "En savoir plus sur le LITE <span aria-hidden='true'>↗</span>", "text-link")}</div></div></section>
      <section class="section section-shell"><div class="section-top">${heading("Ce que nous faisons", "Des idées aux capacités d'agir.", "Six domaines complémentaires, mobilisés selon les besoins et les projets.")}${button(route("expertises"), "Voir toutes nos expertises", "button button-outline")}</div><div class="expertise-grid">${expertiseCards}</div></section>
      <section class="project-feature"><div class="section-shell feature-layout"><div class="product-art"><div class="product-window"><div class="window-bar"><i></i><i></i><i></i><span>LITE / SOLUTIONS</span></div><div class="window-content"><span class="mini-label">GESTION SCOLAIRE</span><strong>School<br>Management</strong><div class="mock-lines"><i></i><i></i><i></i></div><span class="mock-chip">Une initiative à découvrir ↗</span></div></div><span class="art-note">01 — SOLUTION NUMÉRIQUE</span></div><div class="feature-copy">${eyebrow("Une solution à découvrir")}<h2>School<br><span class="gradient-text">Management.</span></h2><p>${schoolManagement.summary} Une initiative dont le périmètre et les fonctionnalités seront précisés avec l'équipe.</p><div class="feature-meta"><span>Éducation</span><span>Solution numérique</span></div>${button(route("projets/school-management"), "Découvrir la solution")}</div></div></section>
      <section class="section section-shell"><div class="section-top">${heading("Notre approche", "Avancer avec méthode.", "Une démarche collaborative, ajustée à la réalité de chaque besoin.")}</div><div class="steps-grid">${["Comprendre votre besoin", "Analyser la problématique", "Concevoir une piste adaptée", "Développer et expérimenter", "Accompagner la mise en œuvre"].map((step, i) => `<article class="step-card"><span>0${i + 1}</span><h3>${step}</h3></article>`).join("")}</div></section>
      <section class="editorial-strip"><div class="section-shell editorial-inner"><div>${eyebrow("Le carnet du LITE")}<h2>Des idées en mouvement.</h2><p>Actualités, réflexions et ressources du laboratoire.</p></div><div class="editorial-empty"><span class="empty-symbol">✳</span><p>Les publications seront bientôt disponibles.</p>${link(route("actualites"), "Explorer l'espace éditorial ↗", "text-link")}</div></div></section>
      <section class="cta-section section-shell"><div class="cta-card"><div class="cta-orb"></div>${eyebrow("La suite s'écrit ensemble")}<h2>Et si nous construisions<br>quelque chose d'important ?</h2><p>Un besoin, une idée, une envie de collaborer ? Ouvrons la conversation.</p><div class="button-row">${button(route("contact"), "Parler de mon projet")}${button(route("partenariats"), "Devenir partenaire", "button button-quiet")}${button(route("formations"), "Découvrir les formations", "button button-quiet")}</div></div></section>`;
  }

  function about() {
    const units = [
      ["Direction & coordination", ["Coordonnateur général", "Secrétaire général"]],
      ["Département Recherche, Innovation & Technologie", []],
      ["Département Entrepreneuriat, Formation & Projets", []],
      ["Département Communication & Relations extérieures", []],
      ["Services", ["Service administratif", "Cellule financière"]]
    ];
    return `<section class="page-hero section-shell">${eyebrow("Le laboratoire")}<h1>À propos<br><span class="gradient-text">du LITE.</span></h1><p>Une structure tournée vers la formation, la recherche, l'innovation technologique et l'entrepreneuriat.</p></section>
      <section class="section section-shell two-column"><div>${eyebrow("Notre identité")}<h2>De l'idée<br>à l'impact.</h2></div><div class="prose"><p>Le Laboratoire d'Innovation Technologique et Entrepreneuriale est une structure orientée vers le développement des compétences, l'expérimentation et la conception de solutions numériques adaptées aux besoins réels.</p><p>À Kinshasa, le LITE entend contribuer à un écosystème où technologie, connaissance et esprit entrepreneurial participent au développement et à la création de valeur.</p></div></section>
      <section class="values-band"><div class="section-shell values-layout"><div>${eyebrow("Notre vision")}<h2>La connaissance<br>en mouvement.</h2></div><p class="large-copy">${organization.vision}</p></div></section>
      <section class="section section-shell two-column"><div>${eyebrow("Notre mission")}<h2>Faire grandir<br>les possibles.</h2></div><div class="prose"><p>${organization.mission}</p><h3>Notre histoire</h3><p>L'histoire du laboratoire et les étapes clés de son développement seront ajoutées après validation par la direction.</p><h3>Nos objectifs</h3><p>Développer les compétences, soutenir l'expérimentation, concevoir des solutions adaptées, accompagner les projets et encourager les collaborations.</p></div></section>
      <section class="section section-shell"><div class="section-top">${heading("Nos engagements", "Former. Innover. Entreprendre.")}</div><div class="values-grid">${[["01", "Apprendre en faisant", "Développer des compétences technologiques et entrepreneuriales."], ["02", "Explorer avec rigueur", "Encourager la recherche, l'expérimentation et l'apprentissage."], ["03", "Partir des besoins", "Concevoir des solutions numériques utiles et adaptées."], ["04", "Collaborer pour avancer", "Créer des liens avec les institutions, les entreprises et l'écosystème."]].map(([n, t, d]) => `<article class="value-card"><span>${n}</span><h3>${t}</h3><p>${d}</p></article>`).join("")}</div></section>
      <section class="section section-shell organization-section"><div class="section-top">${heading("Organisation", "Une structure pour faire avancer les idées.", "La composition institutionnelle communiquée par le LITE. Les responsables et biographies pourront être ajoutés ultérieurement.")}</div><div class="org-chart">${units.map(([name, roles], i) => `<article class="org-unit ${i === 0 ? "org-lead" : ""}"><span class="org-mark">${i === 0 ? "L" : `0${i}`}</span><h3>${name}</h3>${roles.length ? `<ul>${roles.map((role) => `<li>${role}</li>`).join("")}</ul>` : ""}</article>`).join("")}</div></section>
      ${aboutTeam()}`;
  }

  function expertiseIndex() {
    return `<section class="page-hero section-shell">${eyebrow("Nos domaines d'intervention")}<h1>Des compétences<br><span class="gradient-text">qui se croisent.</span></h1><p>Formation, recherche, développement et accompagnement : nous explorons des réponses adaptées aux besoins exprimés.</p></section><section class="section section-shell"><div class="expertise-grid">${expertiseCards}</div></section><section class="cta-section section-shell"><div class="cta-card">${eyebrow("Parlons de votre besoin")}<h2>Quel défi souhaitez-vous faire avancer ?</h2>${button(route("contact"), "Échanger avec le LITE")}</div></section>`;
  }

  function expertiseDetail(slug) {
    const item = site.expertise.find((entry) => entry.slug === slug);
    if (!item) return notFound();
    return `<section class="page-hero section-shell">${eyebrow(`Expertise · ${item.title}`)}<h1>${item.title}</h1><p>${item.short}</p></section>
      <section class="section section-shell two-column"><div>${eyebrow("Le besoin")}<h2>Partir du réel.</h2></div><div class="prose"><p>${item.problems}</p><h3>Notre réponse</h3><p>${item.solutions}</p><h3>Pour qui ?</h3><p>${item.audience}</p></div></section>
      <section class="values-band"><div class="section-shell"><div class="section-top">${heading("Comment nous avançons", "Une démarche claire.")}</div><div class="steps-grid">${item.process.map((step, i) => `<article class="step-card"><span>0${i + 1}</span><h3>${step}</h3></article>`).join("")}</div></div></section>
      <section class="section section-shell cta-inline"><div>${eyebrow("Votre prochain pas")}<h2>Vous avez un besoin dans ce domaine ?</h2></div>${button(route("contact"), "Décrire votre projet")}</section>`;
  }

  function projectIndex() {
    const categories = [
      ["web", "Applications web"], ["mobile", "Applications mobiles"], ["software", "Logiciels de gestion"],
      ["ai", "Intelligence artificielle"], ["robotique", "Robotique"], ["automatisation", "Automatisation"],
      ["recherche", "Recherche & innovation"], ["entrepreneuriat", "Projets entrepreneuriaux"], ["solution", "Solutions numériques"]
    ];
    const cards = site.projects.map((project, index) => `<article class="project-card" data-category="${project.category || "other"}"><div class="project-art"><span class="project-number">${String(index + 1).padStart(2, "0")}</span><div class="project-art-type">${project.type || "PROJET"}<br><strong>${project.title.split(" ").map((part) => part[0]).join("").slice(0, 2)}</strong></div><span class="art-corner">LITE · ${project.status}</span></div><div class="project-info"><span class="status-label">${project.status}</span><h2>${project.title}</h2><p>${project.summary}</p><div class="feature-meta"><span>${project.category || "Projet"}</span><span>${project.type || "Initiative"}</span></div>${button(project.slug === "school-management" ? route("projets/school-management") : `${route("projets/detail")}?slug=${encodeURIComponent(project.slug)}`, "Découvrir le projet", "text-link")}</div></article>`).join("");
    return `<section class="page-hero section-shell">${eyebrow("Projets & solutions")}<h1>Des projets<br><span class="gradient-text">en devenir.</span></h1><p>Découvrez les initiatives présentées par le LITE. Chaque projet est décrit selon son statut réel et les informations confirmées.</p></section>
      <section class="section section-shell"><div class="filter-row" role="group" aria-label="Filtrer les projets"><button class="filter-chip is-active" data-filter="all">Tous</button>${categories.map(([category, label]) => `<button class="filter-chip" data-filter="${category}">${label}</button>`).join("")}</div><div class="project-list" id="project-list">${cards || `<div class="empty-project"><span>✳</span><p>Les projets seront ajoutés après validation de leur présentation et de leur statut.</p></div>`}<p id="empty-project-filter" class="empty-project-filter" hidden>Aucun projet publié dans cette catégorie pour le moment.</p></div></section>`;
  }

  function projectDetail(slug) {
    const project = slug ? site.projects.find((entry) => entry.slug === slug) : schoolManagement;
    if (!project) return notFound();
    return `<section class="project-detail-hero section-shell"><div>${eyebrow(project.type || "Projet du LITE")}<h1>${project.title}</h1><p>${project.description || project.summary}</p><span class="status-label">${project.status}</span><div class="button-row">${button(`${route("contact")}?type=demo`, "Demander une présentation")}${button(route("contact"), "Poser une question", "button button-quiet")}</div></div><div class="project-hero-art"><div class="project-art-type">${project.title.split(" ").map((part) => part[0]).join("").slice(0, 2)}<strong>01</strong></div><span>${project.type || "PROJET DU LITE"}</span></div></section>
      <section class="section section-shell two-column"><div>${eyebrow("Le contexte")}<h2>Une réponse<br>au besoin.</h2></div><div class="prose"><p>${project.summary} ${project.description || ""}</p>${project.challenges?.length ? `<h3>Problématiques étudiées</h3><ul>${project.challenges.map((item) => `<li>${item}</li>`).join("")}</ul>` : ""}${project.objectives?.length ? `<h3>Objectifs</h3><ul>${project.objectives.map((item) => `<li>${item}</li>`).join("")}</ul>` : ""}</div></section>
      ${project.benefits?.length ? `<section class="values-band"><div class="section-shell"><div class="section-top">${heading("Bénéfices recherchés", "Une solution au plus près des usages.")}</div><div class="values-grid">${project.benefits.map((item, i) => `<article class="value-card"><span>0${i + 1}</span><p>${item}</p></article>`).join("")}</div></div></section>` : ""}
      <section class="section section-shell"><div class="section-top">${heading("Périmètre fonctionnel", project.features?.length ? "Fonctionnalités confirmées." : "Des informations à confirmer.", project.features?.length ? "" : "Les fonctionnalités détaillées seront ajoutées après validation par l'équipe produit.")}</div>${project.features?.length ? `<ul class="feature-list">${project.features.map((feature) => `<li>${feature}</li>`).join("")}</ul>` : `<div class="notice-box"><span aria-hidden="true">i</span><p>Aucune fonctionnalité technique, capture d'écran ou technologie n'est présentée comme confirmée à ce stade. Contactez le LITE pour discuter du périmètre envisagé.</p></div>`}${project.technologies?.length ? `<div class="technology-list"><strong>Technologies confirmées</strong>${project.technologies.map((technology) => `<span>${technology}</span>`).join("")}</div>` : ""}${project.results?.length ? `<div class="documented-results"><h2>Résultats documentés</h2><ul>${project.results.map((result) => `<li>${result}</li>`).join("")}</ul></div>` : ""}${project.screenshots?.length ? `<div class="screenshot-grid">${project.screenshots.map((screenshot) => `<figure><img src="${escapeAttribute(screenshot.src)}" alt="${escapeAttribute(screenshot.alt)}"><figcaption>${screenshot.caption || ""}</figcaption></figure>`).join("")}</div>` : ""}</section>
      <section class="cta-section section-shell"><div class="cta-card">${eyebrow(project.type || "Projet du LITE")}<h2>Vous souhaitez en savoir plus ?</h2><p>Partagez votre contexte pour échanger avec l'équipe sur ${project.title}.</p>${project.demoUrl ? button(escapeAttribute(project.demoUrl), "Accéder à la démonstration") : ""}${button(`${route("contact")}?type=demo`, "Demander des informations")}</div></section>`;
  }

  function formationIndex() {
    const categories = [...new Set(site.formations.map((training) => training.category).filter(Boolean))];
    const cards = site.formations.map((training) => `<article class="training-card" data-category="${training.category || "autre"}"><span class="status-label">${training.status}</span><h2>${training.title}</h2><p>${training.summary}</p><dl>${[["Durée", training.duration], ["Modalité", training.modality], ["Public", training.audience]].filter(([, value]) => value).map(([key, value]) => `<div><dt>${key}</dt><dd>${value}</dd></div>`).join("")}</dl>${link(`${route("formations/detail")}?slug=${encodeURIComponent(training.slug)}`, "Consulter la formation ↗", "text-link")}</article>`).join("");
    return `<section class="page-hero section-shell">${eyebrow("Apprendre & transmettre")}<h1>Les compétences<br><span class="gradient-text">de demain.</span></h1><p>Un espace dédié aux parcours de formation et au renforcement des compétences technologiques et entrepreneuriales.</p></section><section class="section section-shell">${cards ? `${categories.length > 1 ? `<div class="filter-row" role="group" aria-label="Filtrer les formations"><button class="filter-chip is-active" data-filter="all">Toutes</button>${categories.map((category) => `<button class="filter-chip" data-filter="${category}">${category}</button>`).join("")}</div>` : ""}<div class="training-grid">${cards}</div>` : `<div class="notice-box"><span aria-hidden="true">✳</span><div><h2>Prochaines sessions à annoncer</h2><p>Les intitulés de formation, programmes, durées, tarifs et calendriers seront publiés lorsqu'ils auront été confirmés par l'équipe du LITE.</p></div></div>`}<div class="training-note">${eyebrow("Manifester votre intérêt")}<h2>Un sujet de formation vous intéresse ?</h2><p>Écrivez-nous pour nous préciser les compétences que vous souhaitez développer. Votre demande nous aidera à mieux comprendre les besoins.</p>${button(`${route("contact")}?type=formation`, "Partager mon intérêt")}</div></section>`;
  }

  function formationDetail(slug) {
    const training = site.formations.find((entry) => entry.slug === slug);
    if (!training) return notFound();
    const rows = [["Prérequis", training.prerequisites], ["Public cible", training.audience], ["Durée", training.duration], ["Modalité", training.modality], ["Tarif", training.price], ["Prochaine session", training.nextSession]].filter(([, value]) => value);
    return `<section class="page-hero section-shell">${eyebrow(`Formation · ${training.status}`)}<h1>${training.title}</h1><p>${training.summary}</p><div class="feature-meta">${training.category ? `<span>${training.category}</span>` : ""}<span>${training.status}</span></div></section><section class="section section-shell two-column"><div>${eyebrow("Le parcours")}<h2>Apprendre<br>par la pratique.</h2></div><div class="prose"><p>${training.description || training.summary}</p>${training.objectives?.length ? `<h3>Objectifs pédagogiques</h3><ul>${training.objectives.map((item) => `<li>${item}</li>`).join("")}</ul>` : ""}${training.skills?.length ? `<h3>Compétences visées</h3><ul>${training.skills.map((item) => `<li>${item}</li>`).join("")}</ul>` : ""}${training.program?.length ? `<h3>Programme</h3><ol>${training.program.map((item) => `<li>${item}</li>`).join("")}</ol>` : ""}</div></section>${rows.length ? `<section class="section section-shell"><div class="training-card"><dl>${rows.map(([key, value]) => `<div><dt>${key}</dt><dd>${value}</dd></div>`).join("")}</dl></div></section>` : ""}<section class="cta-section section-shell"><div class="cta-card">${eyebrow("S'inscrire ou poser une question")}<h2>Cette formation vous intéresse ?</h2><p>Manifestez votre intérêt auprès du LITE. Les inscriptions, tarifs et dates ne sont publiés que lorsqu'ils sont confirmés.</p>${button(`${route("contact")}?type=formation`, "Manifester mon intérêt")}</div></section>`;
  }

  function solutionIndex() {
    const products = site.projects.filter((project) => project.category === "solution").map((project) => `<article class="solution-card"><div class="solution-monogram">${project.title.split(" ").map((part) => part[0]).join("").slice(0, 2)}<span>${project.status}</span></div><div class="solution-copy"><span class="status-label">${project.status}</span><h2>${project.title}</h2><p>${project.summary} Découvrez la présentation du projet et échangez avec l'équipe pour préciser les besoins et le périmètre.</p><div class="feature-meta"><span>${project.type}</span></div>${button(project.slug === "school-management" ? route("projets/school-management") : `${route("projets/detail")}?slug=${encodeURIComponent(project.slug)}`, "Découvrir la solution")}</div></article>`).join("");
    return `<section class="page-hero section-shell">${eyebrow("Catalogue numérique")}<h1>Des outils pour<br><span class="gradient-text">faire autrement.</span></h1><p>Les solutions numériques du LITE sont présentées avec transparence sur leur périmètre, leur disponibilité et leur avancement.</p></section><section class="section section-shell">${products || `<div class="notice-box"><span>i</span><p>Les solutions numériques seront ajoutées au catalogue après confirmation de leur périmètre et de leur disponibilité.</p></div>`}<div class="notice-box solution-notice"><span>i</span><p>Les idées et prototypes ne sont pas présentés comme des produits commercialisés.</p></div></section>`;
  }

  function newsIndex() {
    const articles = site.articles.map((article) => `<article class="article-card"><span class="status-label">${article.category}</span><time datetime="${article.date}">${article.date}</time><h2>${article.title}</h2><p>${article.summary}</p><span class="article-meta">${article.author} · ${article.readingTime} min de lecture</span>${link(`${route("actualites/article")}?slug=${encodeURIComponent(article.slug)}`, "Lire l'article ↗", "text-link")}</article>`).join("");
    const events = site.events.map((event) => `<article class="article-card"><span class="status-label">Événement</span><time datetime="${event.date}">${event.date}</time><h2>${event.title}</h2><p>${event.summary}</p>${event.location ? `<span class="article-meta">${event.location}</span>` : ""}</article>`).join("");
    return `<section class="page-hero section-shell">${eyebrow("Carnet du laboratoire")}<h1>Actualités &<br><span class="gradient-text">publications.</span></h1><p>Les nouvelles du LITE, ses ressources et ses idées pour faire avancer la conversation.</p></section><section class="section section-shell">${events ? `<div class="section-top">${heading("Rencontres", "Événements")}</div><div class="article-grid">${events}</div>` : ""}${articles ? `<div class="section-top">${heading("Publications", "Les idées du laboratoire")}</div><div class="article-grid">${articles}</div>` : !events ? `<div class="notice-box news-empty"><span aria-hidden="true">✳</span><div><h2>Les premières publications arrivent.</h2><p>Aucun article n'a encore été publié. Les articles, auteurs, dates, catégories et métadonnées seront ajoutés au catalogue éditorial à mesure qu'ils seront disponibles.</p></div></div>` : ""}</section>`;
  }

  function articleDetail(slug) {
    const article = site.articles.find((entry) => entry.slug === slug);
    if (!article) return notFound();
    const related = site.articles.filter((entry) => entry.slug !== article.slug && entry.category === article.category).slice(0, 3);
    return `<article class="section section-shell article-detail">${eyebrow(`${article.category} · ${article.author}`)}<h1>${article.title}</h1><p class="article-meta"><time datetime="${article.date}">${article.date}</time> · ${article.readingTime} min de lecture</p><p class="article-summary">${article.summary}</p><div class="prose">${(article.content || []).map((paragraph) => `<p>${paragraph.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;").replaceAll("'", "&#39;")}</p>`).join("")}</div><div class="article-share"><span>Partager</span><a target="_blank" rel="noopener noreferrer" href="https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(window.location.href)}">LinkedIn ↗</a><a target="_blank" rel="noopener noreferrer" href="https://wa.me/?text=${encodeURIComponent(`${article.title} ${window.location.href}`)}">WhatsApp ↗</a></div>${related.length ? `<section><div class="section-top">${heading("À découvrir aussi", "Dans la même rubrique")}</div><div class="article-grid">${related.map((entry) => `<article class="article-card"><span class="status-label">${entry.category}</span><h2>${entry.title}</h2><p>${entry.summary}</p>${link(`${route("actualites/article")}?slug=${encodeURIComponent(entry.slug)}`, "Lire l'article ↗", "text-link")}</article>`).join("")}</div></section>` : ""}${button(route("actualites"), "Retour aux actualités", "button button-quiet")}</article>`;
  }

  function aboutTeam() {
    if (!site.team.length) return `<section class="section section-shell team-note"><span class="team-placeholder" aria-hidden="true">+</span><div>${eyebrow("Une équipe à présenter")}<h2>Les personnes derrière les projets.</h2><p>Les profils, photographies, biographies et responsabilités seront publiés lorsque ces informations auront été validées par l'équipe.</p></div></section>`;
    return `<section class="section section-shell"><div class="section-top">${heading("L'équipe", "Les personnes derrière les projets.")}</div><div class="team-grid">${site.team.map((member) => `<article class="team-card">${member.photo ? `<img src="${escapeAttribute(member.photo)}" alt="Portrait de ${escapeAttribute(member.name)}" loading="lazy">` : `<span class="team-placeholder" aria-hidden="true">${member.name.slice(0, 1)}</span>`}<h3>${member.name}</h3><p class="team-role">${member.role}</p>${member.bio ? `<p>${member.bio}</p>` : ""}</article>`).join("")}</div></section>`;
  }

  function partnershipPage() {
    return `<section class="page-hero section-shell">${eyebrow("Collaborer")}<h1>Relier les idées,<br><span class="gradient-text">construire ensemble.</span></h1><p>Le LITE souhaite développer des collaborations utiles avec les institutions, les entreprises, les établissements et les acteurs de l'écosystème.</p></section><section class="section section-shell two-column"><div>${eyebrow("Pourquoi collaborer")}<h2>Des ambitions<br>en commun.</h2></div><div class="prose"><p>Les collaborations peuvent contribuer à la formation, à la recherche, à l'expérimentation technologique, au développement de solutions et à l'accompagnement de projets.</p><p>Chaque proposition est étudiée selon les objectifs, les besoins et les possibilités des parties concernées.</p></div></section>    <section class="values-band"><div class="section-shell"><div class="section-top">${heading("Pistes de collaboration", "Des formats à imaginer ensemble.")}</div><div class="values-grid">${[["Compétences", "Échanger autour de formations et d'initiatives de renforcement des capacités."], ["Innovation", "Explorer des besoins et des pistes de recherche ou d'expérimentation."], ["Solutions", "Étudier des besoins numériques et des possibilités de développement."], ["Écosystème", "Créer des liens entre acteurs institutionnels, économiques et entrepreneuriaux."]].map(([t, d], i) => `<article class="value-card"><span>0${i + 1}</span><h3>${t}</h3><p>${d}</p></article>`).join("")}</div></div></section>${site.partners.length ? `<section class="section section-shell"><div class="section-top">${heading("Collaborations confirmées", "Des liens construits ensemble.")}</div><div class="partner-list">${site.partners.map((partner) => `<article class="partner-card"><h3>${partner.name}</h3><p>${partner.description}</p></article>`).join("")}</div></section>` : ""}<section class="cta-section section-shell"><div class="cta-card">${eyebrow("Proposer une collaboration")}<h2>Une idée de partenariat ?</h2><p>Présentez votre organisation, vos objectifs et la collaboration que vous souhaitez explorer.</p>${button(`${route("contact")}?type=partnership`, "Échanger sur un partenariat")}</div></section>`;
  }

  function contactPage() {
    return `<section class="page-hero section-shell">${eyebrow("Contact")}<h1>Faisons le<br><span class="gradient-text">premier pas.</span></h1><p>Un projet, une question ou une envie de collaborer ? Décrivez-nous votre besoin.</p></section><section class="section section-shell contact-layout"><div class="contact-aside"><span class="contact-mark">L.</span><h2>Parlons<br>de votre idée.</h2><p>Le LITE est basé à Kinshasa, en République démocratique du Congo.</p><div class="contact-detail"><span>Localisation</span><strong>${organization.location}</strong></div><div class="contact-detail"><span>E-mail</span><strong>${organization.email ? `<a href="mailto:${organization.email}">${organization.email}</a>` : "À renseigner"}</strong></div><div class="contact-detail"><span>Téléphone</span><strong>${organization.phone || "À renseigner"}</strong></div></div>
      <form class="contact-form" id="contact-form" novalidate><div class="form-heading">${eyebrow("Écrire au LITE")}<h2>Comment pouvons-nous vous aider ?</h2></div><div class="form-grid"><label>Votre nom<input name="name" autocomplete="name" required minlength="2" placeholder="Nom et prénom"></label><label>Votre adresse e-mail<input name="email" type="email" autocomplete="email" required placeholder="vous@exemple.com"></label><label>Téléphone <span>(facultatif)</span><input name="phone" type="tel" autocomplete="tel" placeholder="+243 …"></label><label>Organisation <span>(facultatif)</span><input name="organization" autocomplete="organization" placeholder="Nom de votre organisation"></label><label class="field-wide">Objet<select name="type" required><option value="">Choisissez un sujet</option><option value="formation">Formation</option><option value="service">Prestation informatique</option><option value="solution">Solution numérique</option><option value="demo">Démonstration School Management</option><option value="partnership">Partenariat</option><option value="project">Projet technologique</option><option value="other">Autre</option></select></label><label class="field-wide">Votre message<textarea name="message" rows="5" required minlength="15" placeholder="Décrivez votre besoin ou votre projet…"></textarea></label><label class="consent field-wide"><input name="consent" type="checkbox" required><span>J'accepte que mes informations soient utilisées uniquement pour répondre à cette demande.</span></label><label class="honeypot" aria-hidden="true">Ne pas remplir<input name="website" tabindex="-1" autocomplete="off"></label></div><button class="button button-primary" type="submit">Préparer mon message <span aria-hidden="true">↗</span></button><p class="form-status" id="form-status" role="status" aria-live="polite"></p><p class="form-disclaimer">Le formulaire ouvre votre application de messagerie. Il n'enregistre ni ne transmet les données sur ce site. L'adresse e-mail du LITE doit être configurée avant utilisation.</p></form></section>`;
  }

  function notFound() {
    return `<section class="page-hero section-shell not-found">${eyebrow("Page introuvable")}<h1>Cette page<br><span class="gradient-text">n'existe pas.</span></h1><p>Le lien a peut-être changé ou l'adresse saisie comporte une erreur.</p>${button(route(""), "Retour à l'accueil")}</section>`;
  }

  const renderers = { home, about, expertiseIndex, projects: projectIndex, formations: formationIndex, solutions: solutionIndex, news: newsIndex, partnerships: partnershipPage, contact: contactPage };
  if (page === "expertise") main.innerHTML = expertiseDetail(document.body.dataset.slug);
  else if (page === "projectDetail") main.innerHTML = projectDetail(document.body.dataset.slug || new URLSearchParams(window.location.search).get("slug"));
  else if (page === "formationDetail") main.innerHTML = formationDetail(new URLSearchParams(window.location.search).get("slug"));
  else if (page === "articleDetail") main.innerHTML = articleDetail(new URLSearchParams(window.location.search).get("slug"));
  else if (page !== "privacy") main.innerHTML = (renderers[page] || notFound)();

  const nav = [
    ["Accueil", route(""), ["home"]], ["À propos", route("a-propos"), ["about"]], ["Expertises", route("expertises"), ["expertiseIndex", "expertise"]],
    ["Projets", route("projets"), ["projects", "projectDetail"]], ["Formations", route("formations"), ["formations"]],
    ["Actualités", route("actualites"), ["news", "articleDetail"]], ["Contact", route("contact"), ["contact"]]
  ];
  document.getElementById("site-header").innerHTML = `
    <a class="skip-link" href="#main-content">Aller au contenu</a>
    <div class="header-inner"><a class="brand" href="${route("")}" aria-label="LITE — accueil"><span class="brand-symbol">L</span><span class="brand-type"><strong>LITE</strong><small>${organization.tagline}</small></span></a>
      <button class="menu-toggle" type="button" aria-expanded="false" aria-controls="primary-navigation"><span></span><span></span><span></span><span class="sr-only">Ouvrir le menu</span></button>
      <nav class="primary-navigation" id="primary-navigation" aria-label="Navigation principale"><div class="nav-links">${nav.map(([name, href, pageNames]) => `<a href="${href}" ${pageNames.includes(page) ? 'aria-current="page"' : ""}>${name}</a>`).join("")}</div><a class="nav-cta" href="${route("contact")}">Discutons de votre projet <span aria-hidden="true">↗</span></a></nav></div>`;

  const socialLinks = Object.entries(organization.social || {}).filter(([, url]) => url).map(([network, url]) => `<a href="${escapeAttribute(url)}" target="_blank" rel="noopener noreferrer">${network[0].toUpperCase()}${network.slice(1)} ↗</a>`).join("");
  document.getElementById("site-footer").innerHTML = `
    <div class="footer-main section-shell"><div class="footer-brand"><a class="brand brand-light" href="${route("")}"><span class="brand-symbol">L</span><span class="brand-type"><strong>LITE</strong><small>${organization.tagline}</small></span></a><p>Laboratoire d'Innovation Technologique et Entrepreneuriale.<br>${organization.tagline}</p><span class="footer-location">${organization.location}</span></div>
      <div class="footer-column"><h2>Explorer</h2>${[["À propos", "a-propos"], ["Expertises", "expertises"], ["Nos projets", "projets/school-management"], ["Formations", "formations"]].map(([label, path]) => link(route(path), label)).join("")}</div>
      <div class="footer-column"><h2>Ressources</h2>${[["Solutions numériques", "solutions"], ["Actualités", "actualites"], ["Partenariats", "partenariats"], ["Confidentialité", "confidentialite"], ["Contact", "contact"]].map(([label, path]) => link(route(path), label)).join("")}</div>
      <div class="footer-column footer-contact"><h2>Entrer en contact</h2><p>Une idée ou un besoin ? La conversation commence ici.</p>${link(route("contact"), "Parler au LITE ↗", "footer-contact-link")}${organization.email ? `<a href="mailto:${organization.email}">${organization.email}</a>` : `<span class="footer-muted">Coordonnées à compléter</span>`}${organization.phone ? `<a href="https://wa.me/${organization.phone.replace(/\D/g, "")}">WhatsApp ↗</a>` : ""}${socialLinks}</div></div>
    <div class="footer-bottom section-shell"><span>© <span id="copyright-year"></span> LITE · Tous droits réservés.</span><span>Laboratoire d'Innovation Technologique et Entrepreneuriale</span><a href="${route("confidentialite")}">Confidentialité</a></div>`;
  document.getElementById("copyright-year").textContent = new Date().getFullYear();
  document.title = `${document.body.dataset.title || "LITE"} | Laboratoire d'Innovation Technologique et Entrepreneuriale`;
  const selectedArticle = page === "articleDetail" && site.articles.find((article) => article.slug === new URLSearchParams(window.location.search).get("slug"));
  if (selectedArticle) {
    document.title = `${selectedArticle.title} | LITE`;
    document.querySelector('meta[name="description"]')?.setAttribute("content", selectedArticle.summary);
    document.querySelector('meta[property="og:title"]')?.setAttribute("content", document.title);
    document.querySelector('meta[property="og:description"]')?.setAttribute("content", selectedArticle.summary);
    document.querySelector('meta[name="twitter:title"]')?.setAttribute("content", document.title);
    document.querySelector('meta[name="twitter:description"]')?.setAttribute("content", selectedArticle.summary);
    addStructuredData({
      "@context": "https://schema.org",
      "@type": "Article",
      headline: selectedArticle.title,
      description: selectedArticle.summary,
      datePublished: selectedArticle.date,
      author: { "@type": "Person", name: selectedArticle.author },
      publisher: { "@type": "Organization", name: organization.name },
      mainEntityOfPage: window.location.href
    });
  }
  const selectedProject = page === "projectDetail" && site.projects.find((project) => project.slug === (document.body.dataset.slug || new URLSearchParams(window.location.search).get("slug")));
  if (selectedProject) {
    document.title = `${selectedProject.title} | LITE`;
    document.querySelector('meta[name="description"]')?.setAttribute("content", selectedProject.summary);
    document.querySelector('meta[property="og:title"]')?.setAttribute("content", document.title);
    document.querySelector('meta[property="og:description"]')?.setAttribute("content", selectedProject.summary);
    document.querySelector('meta[name="twitter:title"]')?.setAttribute("content", document.title);
    document.querySelector('meta[name="twitter:description"]')?.setAttribute("content", selectedProject.summary);
  }
  const selectedFormation = page === "formationDetail" && site.formations.find((training) => training.slug === new URLSearchParams(window.location.search).get("slug"));
  if (selectedFormation) {
    document.title = `${selectedFormation.title} | Formations du LITE`;
    document.querySelector('meta[name="description"]')?.setAttribute("content", selectedFormation.summary);
    document.querySelector('meta[property="og:title"]')?.setAttribute("content", document.title);
    document.querySelector('meta[property="og:description"]')?.setAttribute("content", selectedFormation.summary);
    document.querySelector('meta[name="twitter:title"]')?.setAttribute("content", document.title);
    document.querySelector('meta[name="twitter:description"]')?.setAttribute("content", selectedFormation.summary);
    addStructuredData({
      "@context": "https://schema.org",
      "@type": "Course",
      name: selectedFormation.title,
      description: selectedFormation.summary,
      provider: { "@type": "Organization", name: organization.name }
    });
  }
  function addStructuredData(data) {
    const script = document.createElement("script");
    script.type = "application/ld+json";
    script.textContent = JSON.stringify(data);
    document.head.append(script);
  }
  if (selectedArticle || selectedProject || selectedFormation) {
    const canonical = document.querySelector('link[rel="canonical"]');
    const openGraph = document.querySelector('meta[property="og:url"]');
    if (canonical) canonical.href = window.location.href;
    if (openGraph) openGraph.content = window.location.href;
  }
  const menuButton = document.querySelector(".menu-toggle");
  const navigation = document.querySelector(".primary-navigation");
  menuButton.addEventListener("click", () => {
    const expanded = menuButton.getAttribute("aria-expanded") === "true";
    menuButton.setAttribute("aria-expanded", String(!expanded));
    navigation.classList.toggle("is-open", !expanded);
  });
  navigation.addEventListener("click", (event) => {
    if (event.target.closest("a")) {
      menuButton.setAttribute("aria-expanded", "false");
      navigation.classList.remove("is-open");
    }
  });
  document.querySelectorAll("[data-filter]").forEach((filterButton) => {
    filterButton.addEventListener("click", () => {
      document.querySelector(".filter-chip.is-active")?.classList.remove("is-active");
      filterButton.classList.add("is-active");
      document.querySelectorAll("[data-category]").forEach((project) => {
        project.hidden = filterButton.dataset.filter !== "all" && project.dataset.category !== filterButton.dataset.filter;
      });
      const emptyState = document.getElementById("empty-project-filter");
      if (emptyState) emptyState.hidden = filterButton.dataset.filter === "all" || document.querySelectorAll(`[data-category="${CSS.escape(filterButton.dataset.filter)}"]:not([hidden])`).length > 0;
    });
  });
  const contactForm = document.getElementById("contact-form");
  if (contactForm) {
    const status = document.getElementById("form-status");
    const params = new URLSearchParams(window.location.search);
    if (params.has("type")) {
      const type = contactForm.elements.type;
      if ([...type.options].some((option) => option.value === params.get("type"))) type.value = params.get("type");
    }
    contactForm.addEventListener("submit", (event) => {
      event.preventDefault();
      if (!contactForm.reportValidity()) return;
      if (contactForm.elements.website.value) return;
      if (!organization.email) {
        status.textContent = "L'adresse e-mail du LITE n'est pas encore configurée. Votre message n'a pas été envoyé.";
        status.classList.add("is-error");
        return;
      }
      const values = new FormData(contactForm);
      const subject = encodeURIComponent(`[Site LITE] ${values.get("type")} — ${values.get("name")}`);
      const body = encodeURIComponent(`Nom : ${values.get("name")}\nE-mail : ${values.get("email")}\nTéléphone : ${values.get("phone") || "Non renseigné"}\nOrganisation : ${values.get("organization") || "Non renseignée"}\n\n${values.get("message")}`);
      window.location.href = `mailto:${organization.email}?subject=${subject}&body=${body}`;
      status.textContent = "Votre application de messagerie va s'ouvrir avec votre message. Vérifiez l'adresse et envoyez-le depuis celle-ci.";
      status.classList.remove("is-error");
    });
  }
  if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    document.querySelectorAll(".reveal, .expertise-card, .step-card, .value-card").forEach((item) => observer.observe(item));
  }
  }).catch(() => {
    document.getElementById("main-content").innerHTML = "<section class=\"page-hero section-shell\"><h1>Contenu indisponible.</h1><p>Le site n'a pas pu charger son contenu. Réessayez plus tard.</p></section>";
  });
})();
