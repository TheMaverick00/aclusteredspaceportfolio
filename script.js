/* ============================================================
   A CLUSTERED SPACE — Portfolio JavaScript
   Single-page router + project data + lightbox
   ============================================================ */

// ─── PROJECT DATA ────────────────────────────────────────────
// Each project: id (slug), title, category, meta (software/materials), caption, images[]
// Images paths are relative to index.html, pointing into the compressed web/ folder

const PROJECTS = [
  {
    id: 'book-souq',
    title: 'Book Souq',
    category: 'Architecture',
    meta: 'Software: Rhino, Enscape, Photoshop, AutoCAD',
    caption: `A souq (also spelled souk or suq) is an open-air marketplace or commercial quarter traditionally found in Middle Eastern, North African, and Muslim cities.\n\nThe Book Souq is an extension of the spoken word heritage of Saudi Arabia. It expands on a 'type' of building which fosters 'informality' — the outdoor selling of wares, antiques and artifacts. Saudi Arabia has a history of information censorship with the intention of protecting its countrypeople from external and foreign ideas or beliefs. It is for this reason that a 'Book Souq' can create an alternative path to discovery than the well-established modes of information consumption that are active presently.`,
    images: [
      'web/book souq/int 1a.jpg',
      'web/book souq/ext 1A.jpg',
      'web/book souq/int 2a.jpg',
      'web/book souq/int 3a.jpg',
      'web/book souq/ext 3a.jpg',
      'web/book souq/int 5a.jpg',
      'web/book souq/int 6a.jpg',
      'web/book souq/int 4B .jpg',
      'web/book souq/ext 2a.jpg',
      'web/book souq/ext 7a.jpg',
    ],
    cover: 'web/book souq/int 1a.jpg',
  },
  {
    id: 'co-living',
    title: 'Co-Living Student Accommodation',
    category: 'Architecture',
    meta: 'Software: Revit, Photoshop',
    caption: `A student accommodation with a public-oriented ground floor, mezzanine and shared living spaces on the 1st and second floor.`,
    images: [
      'web/co-living accomodation for students/street threshold KR8.jpg',
      'web/co-living accomodation for students/view from outside glazing revised.jpg',
      'web/co-living accomodation for students/skylight top view.jpg',
      'web/co-living accomodation for students/skylight rendr.jpg',
      'web/co-living accomodation for students/1st floor circulation.jpg',
      'web/co-living accomodation for students/Co-living GF Ren.jpg',
      'web/co-living accomodation for students/CO-living section.jpg',
      'web/co-living accomodation for students/IMG_3440.jpg',
      'web/co-living accomodation for students/IMG_3442.jpg',
      'web/co-living accomodation for students/IMG_3850.jpg',
      'web/co-living accomodation for students/IMG_4094.jpg',
      'web/co-living accomodation for students/IMG_4096.jpg',
      'web/co-living accomodation for students/4C645385-F9D5-4099-BB26-0973D05DE9CD.jpg',
    ],
    cover: 'web/co-living accomodation for students/street threshold KR8.jpg',
  },
  {
    id: 'lecole-de-cinema',
    title: "L'École de Cinéma",
    category: 'Architecture',
    meta: 'Software: Revit, Photoshop',
    caption: `A retrofit and extension of an older building in the University of Liverpool, converting Bedford House — a staff-oriented space — into a student-oriented space and campus base for the film society of the University of Liverpool.\n\nThis involved establishing and changing spatial dynamics by knocking down walls, replacing worker-assigned pods with open-plan rooms that foster collaboration and improve air flow.`,
    images: [
      'web/lecole de cinema/iso lecole de cinema RND.jpg',
      'web/lecole de cinema/relationship urban context rendered.jpg',
      'web/lecole de cinema/east elevation render.jpg',
      'web/lecole de cinema/230511-LivDay3-266.jpg',
      'web/lecole de cinema/230511-LivDay3-267.jpg',
      'web/lecole de cinema/IMG_5578.jpg',
    ],
    cover: 'web/lecole de cinema/iso lecole de cinema RND.jpg',
  },
  {
    id: 'fashion-store-soho',
    title: 'A Fashion Store Concept in Soho',
    category: 'Architecture',
    meta: 'Material: A3 paper, 0.5mm Hb pencil, round ballpoint pen\nSoftware: Photoshop',
    caption: `A series of storefronts drawn in hand — a collaged exterior of rammed earth and an interior of concrete featuring cultural artifacts from Nigeria.`,
    images: [
      'web/A fashion store concept for SOHO/exterior render_Flagship.jpg',
      'web/A fashion store concept for SOHO/interior render_ Flagship.jpg',
      'web/A fashion store concept for SOHO/EVL  storefront concepts.jpg',
      'web/A fashion store concept for SOHO/Broadwick St elevation.jpg',
      'web/A fashion store concept for SOHO/isometric broadwick lexington streets.jpg',
      'web/A fashion store concept for SOHO/Assyrien_store_front.jpg',
      'web/A fashion store concept for SOHO/basement floor plan.jpg',
    ],
    cover: 'web/A fashion store concept for SOHO/exterior render_Flagship.jpg',
  },
  {
    id: 'ubuntu-pavilion',
    title: 'Ubuntu Pavilion',
    category: 'Architecture',
    meta: 'Software: Blender, Photoshop',
    caption: `A pavilion composed using timber and clay. It features a motif of hexagonal patterns on the floor and its purpose is a communal programme to foster clean water.`,
    images: [
      'web/ubuntu pavilion/EYE LEVEL UBUNTU PAV  .jpg',
      'web/ubuntu pavilion/EYE LEVEL UBUNTU PAV.jpg',
      'web/ubuntu pavilion/Eye level perspective_.jpg',
      'web/ubuntu pavilion/FRONT PROFILE_.jpg',
      'web/ubuntu pavilion/ubuntu pav elevation.jpg',
    ],
    cover: 'web/ubuntu pavilion/EYE LEVEL UBUNTU PAV  .jpg',
  },
  {
    id: 'formwork',
    title: 'Formwork',
    category: 'Making',
    meta: 'Material: "Orange Foam" PU240 Medium Density Model Board, Modelling Wire 1mm Diameter 500g/80m, 3mm Clear Acrylic Sheet, M8 Stainless Steel Threaded Bar, M8 screw',
    caption: `A piece of formwork to cast a rammed earth model to the scale of 1:100.`,
    images: [
      'web/Formwork/IMG_0016.jpg',
      'web/Formwork/IMG_0018.jpg',
      'web/Formwork/IMG_0021.jpg',
    ],
    cover: 'web/Formwork/IMG_0016.jpg',
  },
  {
    id: 'bookshelf',
    title: 'Bookshelf',
    category: 'Object Design',
    meta: 'Materials: 15mm Spruce Plywood, 0.8mm Mild Steel Sheet, 25mm Dia Round Hardwood Dowel 600mm, 18mm ECOBoard',
    caption: `A bookshelf with staggered/inverted vertical elements.`,
    images: [
      'web/bookshelf/DSC01147.jpg',
      'web/bookshelf/DSC01148.jpg',
      'web/bookshelf/DSC01149.jpg',
      'web/bookshelf/DSC01150.jpg',
      'web/bookshelf/DSC01151.jpg',
      'web/bookshelf/DSC01152.jpg',
      'web/bookshelf/DSC01185.jpg',
    ],
    cover: 'web/bookshelf/DSC01147.jpg',
  },
  {
    id: 'candle-shelf',
    title: 'Candle Shelf',
    category: 'Object Design',
    meta: 'Materials: A circular clamping ring of Dia 10–20mm, Dia 18mm steel rebar, 10mm Plywood',
    caption: `An easily adapted shelving system.`,
    images: [
      'web/candle shelf/IMG_8235.jpg',
      'web/candle shelf/WhatsApp Image 2025-03-10 at 17.50.04_e23e2270.jpg',
    ],
    cover: 'web/candle shelf/IMG_8235.jpg',
  },
  {
    id: 'rest-point',
    title: 'Restpoint',
    category: 'Product Design',
    meta: 'Software: Blender',
    caption: `A chair composed using stone and copper.`,
    images: [
      'web/Rest point/Component chair scene 1.jpg',
      'web/Rest point/RESPOINT SCENE 2.jpg',
      'web/Rest point/RESTPOINT SCENE 3.jpg',
    ],
    cover: 'web/Rest point/Component chair scene 1.jpg',
  },
  {
    id: 'ayisi',
    title: 'Ayisi',
    category: 'Installation',
    meta: 'Software: Photoshop',
    caption: `Ayisi is a fictive festival conjured to take place in Abuja, Nigeria — in the kayaking reserve of the Moshood Abiola stadium. It is the celebration of the diverse religious nature of Nigeria by bringing together closely the people that practise these beliefs in an attempt to foster understanding and respect differences in a regulated setting.\n\n'Ayisi' in a Ghanaian context refers to an Akan name translating figuratively to 'troubled times' or 'difficult period'.`,
    images: [
      'web/ayisi/Ayisi INstallation v2.jpg',
    ],
    cover: 'web/ayisi/Ayisi INstallation v2.jpg',
  },
  {
    id: 'atakpa',
    title: '_Atakpa_',
    category: 'Photography',
    meta: 'Material: "Orange Foam" PU240 Medium Density Model Board\nModelling Wire 1mm Diameter 500g/80m\n3mm Clear Acrylic Sheet\nM8 Stainless Steel Threaded Bar\nM8 screw',
    caption: `Ah-tah-pah with a silent k is the figurative expression for a courtyard in the Igala community. A place of sharing and dialogue between monarchs and a people or in a smaller communal setting it is a place of knowledge sharing from an older generation to the next. It is an important component of Igala architectural expression.\n\nThis scene depicts a community in development placing an "atakpa" in the nucleus of the community's growth and expansion.`,
    images: [
      'web/_Atakpa_/IMG_0002.jpg',
      'web/_Atakpa_/IMG_0007.jpg',
      'web/_Atakpa_/IMG_0023.jpg',
      'web/_Atakpa_/IMG_0024.jpg',
    ],
    cover: 'web/_Atakpa_/IMG_0002.jpg',
  },
  {
    id: 'my-undergraduate-flat',
    title: 'My Undergraduate Flat',
    category: 'Making',
    meta: 'Material: "Orange Foam" PU240 Medium Density Model Board, thin wooden stirrers, 0.8mm Balsa sheet',
    caption: `In the winter of 2022, my flat at the university suffered an incident of moderate scale — the kitchenette was subject to a fire. This was a result of wear on some of the rubber lining of the copper wiring. I have recreated this model to gain better clarity and understanding of those events.`,
    images: [
      'web/my undergraduate flat/IMG_0008.jpg',
      'web/my undergraduate flat/IMG_0011.jpg',
      'web/my undergraduate flat/IMG_0012.jpg',
    ],
    cover: 'web/my undergraduate flat/IMG_0008.jpg',
  },
  {
    id: 'misinformation',
    title: 'Misinformation',
    category: 'Art',
    meta: 'Software: Photoshop',
    caption: `Who do we trust?`,
    images: [
      'web/misinformation/misinformation.jpg',
    ],
    cover: 'web/misinformation/misinformation.jpg',
  },
  {
    id: 'paintings',
    title: 'Paintings',
    category: 'Painting',
    meta: 'Various — oil on canvas, acrylic, aerosol',
    caption: `A body of paintings exploring diasporic memory, cultural identity, and spiritual experience.

Abuja to London — Oil on canvas, aerosol spray. A diptych of Aylesbury Estate in London and Asokoro youth association flyover and expressway in Abuja, Nigeria.

From Ameh to Shehu — Oil on canvas. A collage of personal memories featuring the uniform of a military personal; F.K.A. Shehu (my father) and a church, crystallising my experience with spirituality and Christianity.

Chiron's Dream — Oil on canvas, acrylic, aerosol. A boat and seven dark silhouettes, four of them engulfed in flames and one carrying a red jerrican filled with oil. Underneath the boat is a lake of crude oil. Chiron watches as the tense scene unfolds.

Untitled 1–4 — Acrylic and aerosol on canvas. A series of collaged mixed media explorations using Nsibidi symbols and various pop cultural motifs. Note: Untitled No.1 and No.4 reuse the same canvas.`,
    images: [
      'web/painting/Abuja to London.jpg',
      'web/painting/FROM AMEH TO SHEHU.jpg',
      'web/painting/Chirons dream.jpg',
      'web/painting/Untitled 1.jpg',
      'web/painting/Untitled 2.jpg',
      'web/painting/Untitled 3.jpg',
      'web/painting/Untitled 4.jpg',
    ],
    cover: 'web/painting/Untitled 1.jpg',
  },
];

// ─── ROUTER ──────────────────────────────────────────────────

function getHash() {
  return window.location.hash.replace('#', '') || 'work';
}

function navigate(hash, pushState = true) {
  if (pushState) {
    window.history.pushState(null, '', '#' + hash);
  }
  render(hash);
}

function render(hash) {
  // Hide all views
  document.querySelectorAll('.view').forEach(v => v.classList.remove('active'));

  // Update nav active states
  document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));

  const parts = hash.split('/');
  const section = parts[0];
  const slug = parts[1];

  if (section === 'work' && slug) {
    // Project detail
    showProjectDetail(slug);
  } else if (section === 'about') {
    document.getElementById('view-about').classList.add('active');
    document.getElementById('nav-about').classList.add('active');
  } else if (section === 'contact') {
    document.getElementById('view-contact').classList.add('active');
    document.getElementById('nav-contact').classList.add('active');
  } else {
    // Default: work grid
    document.getElementById('view-work').classList.add('active');
    document.getElementById('nav-work').classList.add('active');
    if (!gridBuilt) buildGrid();
  }

  window.scrollTo(0, 0);
}

// ─── GRID ─────────────────────────────────────────────────────

let gridBuilt = false;

function buildGrid() {
  const grid = document.getElementById('work-grid');
  if (!grid) return;

  grid.innerHTML = '';

  // One tile per project — shows the cover image only
  for (const project of PROJECTS) {
    const div = document.createElement('div');
    div.className = 'grid-item';
    div.setAttribute('role', 'button');
    div.setAttribute('tabindex', '0');
    div.setAttribute('aria-label', `View ${project.title}`);
    div.dataset.projectId = project.id;

    const img = document.createElement('img');
    img.src = project.cover;
    img.alt = project.title;
    img.loading = 'lazy';

    const overlay = document.createElement('div');
    overlay.className = 'grid-item-overlay';

    const titleEl = document.createElement('div');
    titleEl.className = 'grid-item-title';
    titleEl.textContent = project.title;

    const catEl = document.createElement('div');
    catEl.className = 'grid-item-category';
    catEl.textContent = project.category;

    overlay.appendChild(titleEl);
    overlay.appendChild(catEl);
    div.appendChild(img);
    div.appendChild(overlay);

    div.addEventListener('click', () => navigate('work/' + project.id));
    div.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') navigate('work/' + project.id);
    });

    grid.appendChild(div);
  }

  gridBuilt = true;
}

// ─── PROJECT DETAIL ───────────────────────────────────────────

function showProjectDetail(slug) {
  const project = PROJECTS.find(p => p.id === slug);
  if (!project) { navigate('work'); return; }

  document.getElementById('view-project').classList.add('active');
  document.getElementById('nav-work').classList.add('active');

  document.getElementById('project-title').textContent = project.title;
  document.getElementById('project-meta').textContent = project.meta;

  // Caption with paragraph breaks
  const captionEl = document.getElementById('project-caption');
  captionEl.innerHTML = '';
  const paras = project.caption.split('\n\n');
  for (const para of paras) {
    if (para.trim()) {
      const p = document.createElement('p');
      p.textContent = para.trim();
      p.style.marginBottom = '12px';
      captionEl.appendChild(p);
    }
  }

  // Images
  const imgGrid = document.getElementById('project-images');
  imgGrid.innerHTML = '';
  project.images.forEach((imgPath, index) => {
    const wrap = document.createElement('div');
    wrap.className = 'project-image-item';

    const img = document.createElement('img');
    img.src = imgPath;
    img.alt = `${project.title} — image ${index + 1}`;
    img.loading = index === 0 ? 'eager' : 'lazy';

    img.addEventListener('click', () => openLightbox(project.images, index));

    wrap.appendChild(img);
    imgGrid.appendChild(wrap);
  });
}

// ─── LIGHTBOX ─────────────────────────────────────────────────

let lightboxImages = [];
let lightboxIndex = 0;

function openLightbox(images, index) {
  lightboxImages = images;
  lightboxIndex = index;
  updateLightboxImage();
  document.getElementById('lightbox').classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeLightbox() {
  document.getElementById('lightbox').classList.remove('open');
  document.body.style.overflow = '';
}

function updateLightboxImage() {
  const img = document.getElementById('lightbox-img');
  img.src = lightboxImages[lightboxIndex];
  img.alt = `Image ${lightboxIndex + 1} of ${lightboxImages.length}`;

  // Show/hide prev/next
  document.getElementById('lightbox-prev').style.visibility =
    lightboxIndex > 0 ? 'visible' : 'hidden';
  document.getElementById('lightbox-next').style.visibility =
    lightboxIndex < lightboxImages.length - 1 ? 'visible' : 'hidden';
}

// ─── EVENTS ───────────────────────────────────────────────────

document.addEventListener('DOMContentLoaded', () => {
  // Nav links
  document.querySelectorAll('[href^="#"]').forEach(el => {
    el.addEventListener('click', (e) => {
      e.preventDefault();
      const hash = el.getAttribute('href').replace('#', '');
      navigate(hash);
    });
  });

  // Back button
  document.getElementById('back-btn').addEventListener('click', () => {
    navigate('work');
  });

  // Lightbox controls
  document.getElementById('lightbox-close').addEventListener('click', closeLightbox);

  document.getElementById('lightbox-prev').addEventListener('click', () => {
    if (lightboxIndex > 0) { lightboxIndex--; updateLightboxImage(); }
  });

  document.getElementById('lightbox-next').addEventListener('click', () => {
    if (lightboxIndex < lightboxImages.length - 1) { lightboxIndex++; updateLightboxImage(); }
  });

  // Close lightbox on backdrop click
  document.getElementById('lightbox').addEventListener('click', (e) => {
    if (e.target === e.currentTarget || e.target.classList.contains('lightbox-img-wrap')) {
      closeLightbox();
    }
  });

  // Keyboard navigation
  document.addEventListener('keydown', (e) => {
    const lb = document.getElementById('lightbox');
    if (!lb.classList.contains('open')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft' && lightboxIndex > 0) { lightboxIndex--; updateLightboxImage(); }
    if (e.key === 'ArrowRight' && lightboxIndex < lightboxImages.length - 1) { lightboxIndex++; updateLightboxImage(); }
  });

  // Handle browser back/forward
  window.addEventListener('popstate', () => {
    render(getHash());
  });

  // Initial render
  render(getHash());
});
