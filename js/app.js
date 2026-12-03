/**
 * AllWeb Hub — Interactive Portfolio Logic & Nong Mochi Companion
 * Scalable Project Registry: Add or edit subfolders in PROJECTS below.
 * All project paths use relative "./[folder]/index.html" URLs so they work
 * seamlessly under GitHub Pages subpaths (e.g. username.github.io/all_web/).
 */

const PROJECTS = [
  {
    id: 'food-every-where',
    folder: 'food_every_where',
    title: 'Kin Rai Dee Bangsaen',
    subtitle: 'กินไรดี บางแสน?',
    path: './food_every_where/index.html',
    repoUrl: 'https://github.com/67160213-ux/kin_rai_dee',
    category: 'web',
    modeLabel: '🎡 Playable Web',
    accent: '#FF85A2',
    softBg: '#FFE5EC',
    description:
      'เว็บสุ่มร้านอาหารรอบ ม.บูรพา และหาดบางแสนกว่า 100 ร้านจริง! มีวงล้อหมุนสุ่มฟิสิกส์ กรองงบนักศึกษา และไม่ต้องล็อกอินก็เล่นได้เลย',
    tags: ['React 18', 'TypeScript', 'Tailwind CSS', 'Canvas Wheel'],
    mascotComment:
      'หิวมั้ยเมี๊ยว~ 🍜 ลองหมุนวงล้อสุ่มร้านเด็ดบางแสนใน "กินไรดี" ดูสิ มีครบ 100 ร้านเลยนะ!',
    iconSvg: `
      <svg viewBox="0 0 48 48" fill="none">
        <circle cx="24" cy="24" r="18" fill="#FF85A2" stroke="#3D314A" stroke-width="2.6"/>
        <path d="M24 6V24L36.7 11.3" stroke="#3D314A" stroke-width="2.4" stroke-linecap="round"/>
        <path d="M24 24L39.5 33" stroke="#3D314A" stroke-width="2.4" stroke-linecap="round"/>
        <path d="M24 24L8.5 33" stroke="#3D314A" stroke-width="2.4" stroke-linecap="round"/>
        <circle cx="24" cy="24" r="5" fill="#FFFDF8" stroke="#3D314A" stroke-width="2.4"/>
      </svg>
    `
  },
  {
    id: 'diahero',
    folder: 'DiaHero',
    title: 'DiaHero Therapeutics',
    subtitle: 'วินัยนักสู้ พิชิตเบาหวาน',
    path: './DiaHero/index.html',
    repoUrl: 'https://github.com/67160213-ux/DiaHero',
    category: 'web',
    modeLabel: '🎮 Gamified App',
    accent: '#57CC99',
    softBg: '#E3FCEF',
    description:
      'แอปเดินออกกำลังกายแนว Gamified สำหรับผู้ป่วยเบาหวานชนิดที่ 2 เปลี่ยนก้าวเดินและค่าน้ำตาล CGM ให้เป็นพลังต่อสู้กับมอนสเตอร์สุดมันส์',
    tags: ['React', 'TypeScript', 'Vite', 'Gamified Health'],
    mascotComment:
      'มาเดินเก็บก้าวสู้บอสกันเถอะ! 👟💚 DiaHero เปลี่ยนการดูแลสุขภาพให้สนุกเหมือนเล่นเกม RPG เลย!',
    iconSvg: `
      <svg viewBox="0 0 48 48" fill="none">
        <path d="M24 41C24 41 8 31 8 18.5C8 12.7 12.6 8 18.2 8C21.5 8 24 9.8 24 12.2C24 9.8 26.5 8 29.8 8C35.4 8 40 12.7 40 18.5C40 31 24 41 24 41Z" fill="#57CC99" stroke="#3D314A" stroke-width="2.6" stroke-linejoin="round"/>
        <path d="M15 22H20L22.5 16L26 27L28.5 22H33" stroke="#FFFDF8" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>
    `
  },
  {
    id: 'webdev-actions-lab',
    folder: 'webdev-actions-lab',
    title: 'WebDev Actions Lab',
    subtitle: 'Interactive Profile & CI/CD',
    path: './webdev-actions-lab/index.html',
    repoUrl: 'https://github.com/67160213-ux/webdev-actions-lab',
    category: 'devops',
    modeLabel: '⚡ Playable Lab',
    accent: '#56CFE1',
    softBg: '#E2FBFC',
    description:
      'แล็บเว็บอินเทอร์แอคทีฟสไตล์ไซเบอร์ ทดลองสลับโหมด Dark Mode ปุ่มทักทายโต้ตอบ และไปป์ไลน์อัตโนมัติด้วย GitHub Actions',
    tags: ['HTML5', 'CSS3', 'JavaScript', 'GitHub Actions'],
    mascotComment:
      'แล็บเริ่มต้นสาย Frontend & CI/CD สุดเท่! ⚡ กดเข้าไปลองเล่นปุ่ม Say Hello กับสลับธีมได้เลย~',
    iconSvg: `
      <svg viewBox="0 0 48 48" fill="none">
        <rect x="7" y="10" width="34" height="28" rx="7" fill="#56CFE1" stroke="#3D314A" stroke-width="2.6"/>
        <path d="M17 20L12 24L17 28" stroke="#FFFDF8" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M31 20L36 24L31 28" stroke="#FFFDF8" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M26 18L22 30" stroke="#3D314A" stroke-width="2.6" stroke-linecap="round"/>
      </svg>
    `
  },
  {
    id: 'hello-python',
    folder: 'hello-python',
    title: 'Hello Python Grade Hub',
    subtitle: 'ระบบตัดเกรดอัตโนมัติ CI/CD',
    path: './hello-python/index.html',
    repoUrl: 'https://github.com/67160213-ux/hello-python',
    category: 'devops',
    modeLabel: '🐍 Static Build',
    accent: '#4EA8DE',
    softBg: '#E4F3FF',
    description:
      'ระบบคำนวณเกรดและสถิติคะแนนจากไฟล์ CSV ด้วย Python พร้อมชุดทดสอบ Pytest 18 เคส ที่สร้างหน้าเว็บสรุปผลอัตโนมัติผ่าน CI/CD',
    tags: ['Python', 'Pytest', 'CSV Generator', 'CI/CD'],
    mascotComment:
      'หน้าเว็บประกาศคะแนนธีมสีฟ้าสดใส สร้างจากสคริปต์ Python อัตโนมัติ รันเทสต์ผ่านฉลุย 18 ข้อเลยนะ! 🔔',
    iconSvg: `
      <svg viewBox="0 0 48 48" fill="none">
        <rect x="9" y="8" width="30" height="32" rx="8" fill="#4EA8DE" stroke="#3D314A" stroke-width="2.6"/>
        <path d="M16 18H32M16 25H32M16 32H25" stroke="#FFFDF8" stroke-width="2.8" stroke-linecap="round"/>
        <circle cx="33" cy="33" r="7" fill="#FFCA3A" stroke="#3D314A" stroke-width="2.4"/>
        <path d="M30.5 33L32.3 34.8L35.8 31.2" stroke="#3D314A" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>
    `
  },
  {
    id: 'event-feedback',
    folder: 'Event-Feedback-Intelligence',
    title: 'Event Feedback Intelligence',
    subtitle: 'AI วิเคราะห์ความพึงพอใจอีเวนต์',
    path: './Event-Feedback-Intelligence/index.html',
    repoUrl: 'https://github.com/67160213-ux/Event-Feedback-Intelligence',
    category: 'ai',
    modeLabel: '🎯 Interactive Deck',
    accent: '#B892FF',
    softBg: '#F2EBFF',
    description:
      'แพลตฟอร์มประเมินผลกิจกรรมผ่าน QR Code พร้อมระบบ Typhoon AI สรุปอินไซต์จากคำติชมผู้ร่วมงานโดยอัตโนมัติ เปิดชมสไลด์อินเทอร์แอคทีฟได้ทันที!',
    tags: ['Next.js 16', 'Typhoon AI', 'Prisma', 'Supabase'],
    mascotComment:
      'โปรเจกต์นี้ใช้ AI ช่วยสรุปฟีดแบ็กคนเข้างานแบบฉลาดสุดๆ 🎯 กดเปิดดู Interactive Presentation และลิงก์เว็บจริงได้เลย!',
    iconSvg: `
      <svg viewBox="0 0 48 48" fill="none">
        <rect x="8" y="9" width="32" height="25" rx="8" fill="#B892FF" stroke="#3D314A" stroke-width="2.6"/>
        <path d="M19 34L15 41L25 34" fill="#B892FF" stroke="#3D314A" stroke-width="2.6" stroke-linejoin="round"/>
        <path d="M24 15L25.8 19.2L30.2 19.6L26.9 22.5L27.9 26.8L24 24.5L20.1 26.8L21.1 22.5L17.8 19.6L22.2 19.2L24 15Z" fill="#FFFDF8"/>
      </svg>
    `
  },
  {
    id: 'baan-punisa',
    folder: 'punisa',
    title: 'Baan Punisa Resident',
    subtitle: 'แพลตฟอร์มบริหารหอพักและที่พักบางแสน',
    path: './punisa/index.html',
    repoUrl: 'https://github.com/67160213-ux/Bann_Punisa',
    category: 'web',
    modeLabel: '🏡 Full-Stack Hub',
    accent: '#FF9F68',
    softBg: '#FFEFE5',
    description:
      'ระบบจองและบริหารจัดการหอพัก อพาร์ตเมนต์ และทาวน์เฮาส์ในเครือภูณิศา เรสซิเดนท์ บางแสน ครบทั้งผู้เช่า แอดมิน แจ้งซ่อม และ AI ผู้ช่วย',
    tags: ['Next.js 16', 'React 19', 'PostgreSQL', 'Prisma ORM'],
    mascotComment:
      'หอพักน่าอยู่แถวบางแสน~ 🏡 ระบบใหญ่จัดเต็ม 32 ตารางฐานข้อมูล มี AI Assistant คอยตอบคำถามผู้เช่าด้วยนะ!',
    iconSvg: `
      <svg viewBox="0 0 48 48" fill="none">
        <path d="M8 23L24 10L40 23" stroke="#3D314A" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M12 20.5V38H36V20.5" fill="#FF9F68" stroke="#3D314A" stroke-width="2.6" stroke-linejoin="round"/>
        <rect x="20" y="27" width="8" height="11" rx="3" fill="#FFFDF8" stroke="#3D314A" stroke-width="2.4"/>
      </svg>
    `
  },
  {
    id: 'second-hand-ai',
    folder: 'Second-Hand Marketplace Platform',
    title: '2HandToYou AI Market',
    subtitle: 'ตลาดนัดมือสองอัจฉริยะพลัง AI',
    path: './Second-Hand%20Marketplace%20Platform/index.html',
    repoUrl: 'https://github.com/67160213-ux/Second-Hand-Marketplace-Platform',
    category: 'ai',
    modeLabel: '🛍️ AI Monorepo',
    accent: '#F15BB5',
    softBg: '#FFE6F4',
    description:
      'แพลตฟอร์มซื้อขายของมือสองโอเพนซอร์สที่ผสาน AI และ Computer Vision ช่วยประเมินราคา ตรวจสลิป MiniQR กันซ้ำ และป้องกันการโกง',
    tags: ['Next.js', 'FastAPI', 'Computer Vision', 'PostgreSQL'],
    mascotComment:
      'ช้อปของมือสองแบบอุ่นใจ! 🛍️✨ มีทั้ง AI ช่วยดูสภาพของและระบบตรวจสลิปอัตโนมัติสุดล้ำเลยเมี๊ยว!',
    iconSvg: `
      <svg viewBox="0 0 48 48" fill="none">
        <path d="M12 17H36L34 39H14L12 17Z" fill="#F15BB5" stroke="#3D314A" stroke-width="2.6" stroke-linejoin="round"/>
        <path d="M18 17V14C18 10.7 20.7 8 24 8C27.3 8 30 10.7 30 14V17" stroke="#3D314A" stroke-width="2.6" stroke-linecap="round"/>
        <circle cx="20" cy="25" r="2" fill="#FFFDF8"/>
        <circle cx="28" cy="25" r="2" fill="#FFFDF8"/>
        <path d="M20.5 30Q24 33 27.5 30" stroke="#FFFDF8" stroke-width="2.4" stroke-linecap="round"/>
      </svg>
    `
  },
  {
    id: 'project-cv',
    folder: 'Project_CV',
    title: 'Answer Sheet OCR & AI',
    subtitle: 'ระบบตรวจกระดาษคำตอบลายมือ A-Z',
    path: './Project_CV/index.html',
    repoUrl: 'https://github.com/67160213-ux/Project_CV',
    category: 'ai',
    modeLabel: '👁️ Deep Learning',
    accent: '#8367C7',
    softBg: '#EFE9FF',
    description:
      'ระบบสแกนและตรวจกระดาษคำตอบอัตโนมัติ 20×20 ช่อง ด้วย 2D Mesh Warp และ Super-Ensemble CNN ความแม่นยำสูงถึง 95.35% ประหยัดเวลาได้ 98.6%',
    tags: ['PyTorch', 'OpenCV', 'CNN Ensemble', 'CUDA'],
    mascotComment:
      'สายตาเฉียบคมระดับ 95.35%! 🔍📝 สแกนกระดาษคำตอบ 5,200 ช่องเสร็จไวปรู๊ดปร๊าดด้วย Computer Vision!',
    iconSvg: `
      <svg viewBox="0 0 48 48" fill="none">
        <rect x="10" y="8" width="28" height="32" rx="6" fill="#8367C7" stroke="#3D314A" stroke-width="2.6"/>
        <rect x="15" y="14" width="7" height="7" rx="2" fill="#FFFDF8"/>
        <rect x="26" y="14" width="7" height="7" rx="2" fill="#FFCA3A"/>
        <rect x="15" y="25" width="7" height="7" rx="2" fill="#57CC99"/>
        <rect x="26" y="25" width="7" height="7" rx="2" fill="#FFFDF8"/>
      </svg>
    `
  },
  {
    id: 'ufo-side',
    folder: 'Ufo_side',
    title: 'UFO Sightings Forecast',
    subtitle: 'วิเคราะห์สถิติและพยากรณ์ UFO',
    path: './Ufo_side/index.html',
    repoUrl: 'https://github.com/67160213-ux/Ufo_side',
    category: 'ai',
    modeLabel: '🛸 Data Science',
    accent: '#2EC4B6',
    softBg: '#E0FBF8',
    description:
      'เจาะลึกข้อมูลการพบเห็น UFO ทั่วโลกย้อนหลัง ค้นหาแนวโน้มตามฤดูกาล (Seasonality) และสร้างโมเดล Machine Learning พยากรณ์อนาคต',
    tags: ['Python', 'Streamlit', 'Machine Learning', 'Time Series'],
    mascotComment:
      'ปิ๊บๆ มนุษย์ต่างดาวจะมาเดือนไหนกันนะ?! 🛸✨ มาส่องอินไซต์ Data Science พยากรณ์ UFO กันเถอะ!',
    iconSvg: `
      <svg viewBox="0 0 48 48" fill="none">
        <path d="M16 22C16 16.5 19.6 12 24 12C28.4 12 32 16.5 32 22" fill="#A8F9FF" stroke="#3D314A" stroke-width="2.5"/>
        <ellipse cx="24" cy="24" rx="17" ry="6.5" fill="#2EC4B6" stroke="#3D314A" stroke-width="2.6"/>
        <path d="M17 30L13 39M24 31V40M31 30L35 39" stroke="#FFCA3A" stroke-width="2.6" stroke-linecap="round"/>
      </svg>
    `
  }
];

/* Cute click quotes & mini dev jokes for Nong Mochi */
const MASCOT_CLICK_MESSAGES = [
  'งื้อ~ จั๊กจี้พุงจังเลยเมี๊ยว! 💖 วันนี้ขอให้เขียนโค้ดรันผ่านตั้งแต่รอบแรกนะ!',
  'รู้มั้ยเอ่ย? ทุกโปรเจกต์ในหน้านี้เชื่อมต่อผ่าน Git Submodules และ Deploy อัตโนมัติด้วย GitHub Actions เลยนะ! 🚀',
  'มุกนักพัฒนา: ทำไมโปรแกรมเมอร์ถึงชอบแมว? ... เพราะแมวช่วยจับ Bug ยังไงล่ะ แง้ว! 🐾✨',
  'เก่งมากๆ เลยที่แวะมาชมผลงาน! กดปุ่ม "Play / เปิดเล่น" บนการ์ดที่ชอบได้เลยน้า~ 🍰',
  'เติมพลังความคิวท์ 100%! 🌟 ถ้าอยากซ่อนกล่องข้อความ กดปุ่มสีเหลืองมุมขวาบนได้ตลอดเลยนะค้าบ!'
];

const DEFAULT_MASCOT_MESSAGE =
  'สวัสดีค้าบ! เค้าชื่อ <strong>น้องโมจิ</strong> 🐾 ลองเอาเมาส์ชี้การ์ดโปรเจกต์ หรือจิ้มพุงเค้าเล่นได้เลยนะ!';

const PARTICLE_EMOJIS = ['💖', '✨', '🌟', '🌸', '🐾', '💫'];

/* ==========================================================================
   DOM Elements & State
   ========================================================================== */
const projectsGrid = document.getElementById('projectsGrid');
const emptyState = document.getElementById('emptyState');
const filterPills = document.getElementById('filterPills');
const searchInput = document.getElementById('projectSearchInput');
const resetFilterBtn = document.getElementById('resetFilterBtn');
const totalProjectsCount = document.getElementById('totalProjectsCount');

const mascotBubbleWrap = document.getElementById('mascotBubbleWrap');
const mascotBubble = document.getElementById('mascotBubble');
const mascotBubbleText = document.getElementById('mascotBubbleText');
const bubbleToggleBtn = document.getElementById('bubbleToggleBtn');
const bubbleToggleIcon = document.getElementById('bubbleToggleIcon');
const mascotButton = document.getElementById('mascotButton');
const mascotParticles = document.getElementById('mascotParticles');
const mascotEyesBlink = document.getElementById('mascotEyesBlink');
const mascotPupilLeft = document.getElementById('mascotPupilLeft');
const mascotPupilRight = document.getElementById('mascotPupilRight');
const mascotMouth = document.getElementById('mascotMouth');

let activeCategory = 'all';
let searchQuery = '';
let clickMessageIndex = 0;
let isBubbleMinimized = false;
let hoverResetTimer = null;

/* ==========================================================================
   Project Grid Rendering & Filtering
   ========================================================================== */
function escapeHtml(text) {
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
}

function getFilteredProjects() {
  const query = searchQuery.trim().toLowerCase();
  return PROJECTS.filter((project) => {
    const matchesCategory = activeCategory === 'all' || project.category === activeCategory;
    if (!matchesCategory) return false;
    if (!query) return true;

    const searchable = [
      project.title,
      project.subtitle,
      project.folder,
      project.description,
      ...project.tags
    ]
      .join(' ')
      .toLowerCase();

    return searchable.includes(query);
  });
}

function renderProjects() {
  const filtered = getFilteredProjects();
  projectsGrid.innerHTML = '';

  if (totalProjectsCount) {
    totalProjectsCount.textContent = String(PROJECTS.length);
  }

  if (filtered.length === 0) {
    emptyState.hidden = false;
    return;
  }

  emptyState.hidden = true;

  filtered.forEach((project, idx) => {
    const article = document.createElement('article');
    article.className = 'project-card';
    article.style.setProperty('--card-accent', project.accent);
    article.style.setProperty('--card-soft', project.softBg);
    article.style.animationDelay = `${idx * 0.045}s`;
    article.dataset.projectId = project.id;

    const tagsHtml = project.tags
      .map((tag) => `<span class="tech-tag">${escapeHtml(tag)}</span>`)
      .join('');

    article.innerHTML = `
      <div class="card-top">
        <div class="card-icon-box" aria-hidden="true">
          ${project.iconSvg}
        </div>
        <span class="card-mode-badge">${escapeHtml(project.modeLabel)}</span>
      </div>

      <div class="card-folder-label">📁 ./${escapeHtml(project.folder)}/</div>

      <h2 class="card-title">
        <a class="card-title-link js-project-nav" href="${project.path}">
          ${escapeHtml(project.title)}
        </a>
      </h2>

      <p class="card-desc">
        <strong>${escapeHtml(project.subtitle)}</strong> — ${escapeHtml(project.description)}
      </p>

      <div class="card-tags" aria-label="เทคโนโลยีที่ใช้">
        ${tagsHtml}
      </div>

      <div class="card-actions">
        <a class="play-btn js-project-nav" href="${project.path}">
          <span>Play / เปิดเล่น</span>
          <span class="play-arrow" aria-hidden="true">➜</span>
        </a>
        <a
          class="repo-icon-btn"
          href="${project.repoUrl}"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="เปิด GitHub Repository ของ ${escapeHtml(project.title)}"
          title="ดูซอร์สโค้ดบน GitHub"
        >
          <svg width="19" height="19" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.09 3.29 9.4 7.86 10.93.58.1.79-.25.79-.56v-2.02c-3.2.7-3.88-1.39-3.88-1.39-.52-1.33-1.28-1.68-1.28-1.68-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.68 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11.05 11.05 0 0 1 5.79 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.12 3.05.74.81 1.18 1.83 1.18 3.09 0 4.41-2.69 5.38-5.26 5.67.42.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z"/>
          </svg>
        </a>
      </div>
    `;

    /* Mascot Hover Reaction for each card */
    article.addEventListener('mouseenter', () => {
      if (hoverResetTimer) clearTimeout(hoverResetTimer);
      mascotButton.classList.add('is-excited');
      setMascotMouth('happy');
      updateMascotSpeech(escapeHtml(project.mascotComment), false);
    });

    article.addEventListener('mouseleave', () => {
      mascotButton.classList.remove('is-excited');
      setMascotMouth('normal');
      hoverResetTimer = setTimeout(() => {
        updateMascotSpeech(DEFAULT_MASCOT_MESSAGE, false);
      }, 2800);
    });

    /* Smooth relative navigation transition */
    article.querySelectorAll('.js-project-nav').forEach((link) => {
      link.addEventListener('click', (event) => {
        if (
          event.defaultPrevented ||
          event.button !== 0 ||
          event.metaKey ||
          event.ctrlKey ||
          event.shiftKey ||
          event.altKey
        ) {
          return;
        }
        event.preventDefault();
        const targetHref = link.getAttribute('href');
        document.body.classList.add('is-navigating');
        setTimeout(() => {
          window.location.href = targetHref;
        }, 170);
      });
    });

    projectsGrid.appendChild(article);
  });
}

/* Filter Pill Clicks */
filterPills.addEventListener('click', (event) => {
  const btn = event.target.closest('.filter-btn');
  if (!btn) return;

  activeCategory = btn.dataset.category || 'all';
  filterPills.querySelectorAll('.filter-btn').forEach((pill) => {
    const isSelected = pill === btn;
    pill.classList.toggle('active', isSelected);
    pill.setAttribute('aria-selected', String(isSelected));
  });

  renderProjects();
});

/* Live Search Input */
searchInput.addEventListener('input', (event) => {
  searchQuery = event.target.value || '';
  renderProjects();
});

/* Reset Filters Button */
resetFilterBtn.addEventListener('click', () => {
  activeCategory = 'all';
  searchQuery = '';
  searchInput.value = '';
  filterPills.querySelectorAll('.filter-btn').forEach((pill) => {
    const isAll = pill.dataset.category === 'all';
    pill.classList.toggle('active', isAll);
    pill.setAttribute('aria-selected', String(isAll));
  });
  renderProjects();
});

/* Restore opacity when navigating back via browser bfcache */
window.addEventListener('pageshow', () => {
  document.body.classList.remove('is-navigating');
});

/* ==========================================================================
   Mascot Companion Interactive Behaviors (Nong Mochi)
   ========================================================================== */
function setMascotMouth(state) {
  if (!mascotMouth) return;
  if (state === 'happy') {
    mascotMouth.setAttribute('d', 'M71 89 Q80 99 89 89');
  } else {
    mascotMouth.setAttribute('d', 'M72 90 Q76 95 80 90 Q84 95 88 90');
  }
}

function updateMascotSpeech(htmlMessage, forceShow) {
  if (!mascotBubbleText || !mascotBubble) return;

  if (forceShow && isBubbleMinimized) {
    setBubbleMinimized(false);
  }

  mascotBubbleText.innerHTML = htmlMessage;
  mascotBubble.classList.remove('is-pop');
  void mascotBubble.offsetWidth;
  mascotBubble.classList.add('is-pop');
}

function setBubbleMinimized(minimized) {
  isBubbleMinimized = minimized;
  mascotBubbleWrap.classList.toggle('is-minimized', isBubbleMinimized);
  bubbleToggleIcon.textContent = isBubbleMinimized ? '💬' : '—';
}

/* Toggle Speech Bubble */
bubbleToggleBtn.addEventListener('click', () => {
  setBubbleMinimized(!isBubbleMinimized);
});

/* Spawn Floating Hearts & Stars on Mascot Click */
function spawnMascotParticles() {
  if (!mascotParticles) return;
  const count = 7;

  for (let i = 0; i < count; i += 1) {
    const span = document.createElement('span');
    span.className = 'mascot-particle';
    span.textContent = PARTICLE_EMOJIS[Math.floor(Math.random() * PARTICLE_EMOJIS.length)];

    const startX = 18 + Math.random() * 64;
    const startY = 20 + Math.random() * 34;
    const dx = (Math.random() - 0.5) * 86;
    const dy = -(45 + Math.random() * 55);
    const rot = (Math.random() - 0.5) * 65;

    span.style.left = `${startX}px`;
    span.style.top = `${startY}px`;
    span.style.setProperty('--dx', `${dx.toFixed(1)}px`);
    span.style.setProperty('--dy', `${dy.toFixed(1)}px`);
    span.style.setProperty('--rot', `${rot.toFixed(1)}deg`);

    mascotParticles.appendChild(span);
    setTimeout(() => {
      span.remove();
    }, 1080);
  }
}

/* Mascot Click Interaction */
mascotButton.addEventListener('click', () => {
  if (hoverResetTimer) clearTimeout(hoverResetTimer);

  mascotButton.classList.remove('is-jumping');
  void mascotButton.offsetWidth;
  mascotButton.classList.add('is-jumping');

  setMascotMouth('happy');
  spawnMascotParticles();

  const message = MASCOT_CLICK_MESSAGES[clickMessageIndex % MASCOT_CLICK_MESSAGES.length];
  clickMessageIndex += 1;
  updateMascotSpeech(escapeHtml(message), true);

  setTimeout(() => {
    setMascotMouth('normal');
  }, 900);
});

/* Cursor Eye Tracking (Smooth rAF clamped inside eye sockets) */
let targetEyeX = 0;
let targetEyeY = 0;
let currentEyeX = 0;
let currentEyeY = 0;

window.addEventListener(
  'mousemove',
  (event) => {
    if (!mascotButton) return;
    const rect = mascotButton.getBoundingClientRect();
    const centerX = rect.left + rect.width * 0.5;
    const centerY = rect.top + rect.height * 0.52;

    const deltaX = event.clientX - centerX;
    const deltaY = event.clientY - centerY;
    const angle = Math.atan2(deltaY, deltaX);
    const maxOffset = 3.1;
    const distance = Math.min(maxOffset, Math.hypot(deltaX, deltaY) / 48);

    targetEyeX = Math.cos(angle) * distance;
    targetEyeY = Math.sin(angle) * distance;
  },
  { passive: true }
);

function animateMascotEyes() {
  currentEyeX += (targetEyeX - currentEyeX) * 0.18;
  currentEyeY += (targetEyeY - currentEyeY) * 0.18;

  const transformValue = `translate(${currentEyeX.toFixed(2)}, ${currentEyeY.toFixed(2)})`;
  if (mascotPupilLeft) mascotPupilLeft.setAttribute('transform', transformValue);
  if (mascotPupilRight) mascotPupilRight.setAttribute('transform', transformValue);

  requestAnimationFrame(animateMascotEyes);
}

/* Natural Random Blinking Loop */
function scheduleNextBlink() {
  const delay = 2600 + Math.random() * 3600;
  setTimeout(() => {
    if (mascotEyesBlink) {
      mascotEyesBlink.classList.add('is-blinking');
      setTimeout(() => {
        mascotEyesBlink.classList.remove('is-blinking');
      }, 140);
    }
    scheduleNextBlink();
  }, delay);
}

/* Initialize Hub */
renderProjects();
requestAnimationFrame(animateMascotEyes);
scheduleNextBlink();
