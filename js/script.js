/* ================================
1. 전역 상태(State) 관리
   (이벤트 -> 상태 변경 -> 화면 렌더링)
================================ */
const GITHUB_USERNAME = 'dden80-eng';
const FORMSPREE_ENDPOINT = 'https://formspree.io/f/xnpvljjv';

const initialNews = [
  {
    id: 1,
    category: '청년·청소년',
    date: '2026-12-24',
    title: '청년기 대인관계 스트레스와 디지털 상담 접근성 변화',
    summary: [
      'SNS 비교 문화와 취업 부담이 겹치며 청년층의 정서적 고립감이 커지고 있습니다.',
      '대면 상담의 심리적 문턱을 낮추는 초기 비대면·디지털 지원의 역할이 주목받습니다.',
      '단기 완화를 넘어 오프라인 지지 체계로 연결하는 개입 설계가 중요해지고 있습니다.'
    ],
    interviewPoint: '청년층의 상담 문턱을 낮추기 위해 어떤 초기 접근이 필요할지 정리해 보세요.'
  },
  {
    id: 2,
    category: 'AI 트렌드',
    date: '2026-12-24',
    title: '생성형 AI 상담 보조 도구와 인간 상담사의 고유한 역할',
    summary: [
      '생성형 AI가 초기 감정 기록 정리와 상담 준비 보조 영역에서 활발히 실험되고 있습니다.',
      '개인정보 보호, 위기 개입 한계 등 임상 현장의 윤리적 기준 마련이 핵심 쟁점입니다.',
      'AI는 보조 도구로 활용하되, 치료적 동맹과 깊은 공감은 인간 상담사의 핵심 가치로 강조됩니다.'
    ],
    interviewPoint: 'AI 시대에 상담심리 전문가만이 지닐 수 있는 강점을 나만의 언어로 답해 보세요.'
  },
  {
    id: 3,
    category: '가족·대인관계',
    date: '2026-12-23',
    title: '원가족 의사소통 방식이 성인기 정서적 독립에 미치는 영향',
    summary: [
      '성장기 가정 내 감정 표현 방식은 성인기 대인관계의 경계 설정과 밀접하게 연결됩니다.',
      '지나친 밀착이나 회피 패턴을 인식하는 과정이 건강한 관계 회복의 출발점이 됩니다.',
      '청년 상담 현장에서도 개인의 문제를 가족 체계 안에서 함께 살피는 시각이 중요합니다.'
    ],
    interviewPoint: '가족 체계 관점이 청년·청소년 상담에서 왜 의미 있는지 사례와 연결해 보세요.'
  },
  {
    id: 4,
    category: '정신건강',
    date: '2026-12-23',
    title: '예방 중심의 일상 멘탈헬스 관리와 정서 기록 습관',
    summary: [
      '증상이 심해진 뒤 치료받는 방식에서 일상 속 예방과 조기 발견 중심으로 인식이 옮겨가고 있습니다.',
      '하루 감정을 짧게 언어화해 기록하는 습관만으로도 정서 조절 능력 향상에 도움을 줍니다.',
      '지역사회와 학교·직장에서 누구나 쉽게 접근할 수 있는 마음 돌봄 환경이 확대되는 추세입니다.'
    ],
    interviewPoint: '일상 속 예방적 정신건강 관리가 임상 현장과 어떻게 이어질 수 있을지 생각해 보세요.'
  }
];

const state = {
  theme: 'light',
  newsCategory: '전체',
  memos: [],
  projectsStatus: 'loading', // 'loading' | 'success' | 'error' | 'empty'
  projectsError: '',
  repos: [],
  selectedLanguage: '전체'
};

/* ================================
2. 주요 DOM 요소 선택
================================ */
const header = document.querySelector('#header');
const navMenu = document.querySelector('#nav-menu');
const navLinks = document.querySelectorAll('.nav-link');
const themeToggleBtn = document.querySelector('#theme-toggle');
const hamburgerBtn = document.querySelector('#hamburger-btn');
const scrollTopBtn = document.querySelector('#scroll-top-btn');

const newsFilters = document.querySelector('#news-filters');
const newsGrid = document.querySelector('#news-grid');

const memoForm = document.querySelector('#memo-form');
const memoInput = document.querySelector('#memo-input');
const memoList = document.querySelector('#memo-list');

const projectFilters = document.querySelector('#project-filters');
const projectsStatusBox = document.querySelector('#projects-status');
const projectsGrid = document.querySelector('#projects-grid');

const contactForm = document.querySelector('#contact-form');
const nameInput = document.querySelector('#name');
const emailInput = document.querySelector('#email');
const messageInput = document.querySelector('#message');
const nameError = document.querySelector('#name-error');
const emailError = document.querySelector('#email-error');
const messageError = document.querySelector('#message-error');
const formSuccess = document.querySelector('#form-success');

/* ================================
3. 다크 모드 (로컬스토리지 + 시스템 감지)
================================ */
const renderTheme = () => {
  document.documentElement.setAttribute('data-theme', state.theme);
  const isDark = state.theme === 'dark';
  themeToggleBtn.textContent = isDark ? '☀️' : '🌙';
  themeToggleBtn.setAttribute('aria-label', isDark ? '밝은 화면 전환' : '어두운 화면 전환');
};

const initTheme = () => {
  const savedTheme = localStorage.getItem('ongi-theme');
  if (savedTheme === 'dark' || savedTheme === 'light') {
    state.theme = savedTheme;
  } else if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
    state.theme = 'dark';
  }
  renderTheme();
};

themeToggleBtn.addEventListener('click', () => {
  state.theme = state.theme === 'dark' ? 'light' : 'dark';
  localStorage.setItem('ongi-theme', state.theme);
  renderTheme();
});

/* ================================
4. 햄버거 메뉴 & 부드러운 스크롤
================================ */
hamburgerBtn.addEventListener('click', () => {
  const isOpen = navMenu.classList.toggle('active');
  hamburgerBtn.textContent = isOpen ? '✕' : '☰';
  hamburgerBtn.setAttribute('aria-expanded', String(isOpen));
});

navLinks.forEach((link) => {
  link.addEventListener('click', (event) => {
    const targetId = link.getAttribute('href');
    const targetEl = document.querySelector(targetId);
    if (targetEl) {
      event.preventDefault();
      targetEl.scrollIntoView({ behavior: 'smooth' });
    }
    navMenu.classList.remove('active');
    hamburgerBtn.textContent = '☰';
    hamburgerBtn.setAttribute('aria-expanded', 'false');
  });
});

/* ================================
5. 스크롤 이벤트 (헤더 변경 & 탑 버튼)
================================ */
const handleScroll = () => {
  const scrollY = window.scrollY;

  if (scrollY >= 60) {
    header.classList.add('scrolled');
  } else {
    header.classList.remove('scrolled');
  }

  if (scrollY >= 300) {
    scrollTopBtn.classList.add('visible');
  } else {
    scrollTopBtn.classList.remove('visible');
  }
};

window.addEventListener('scroll', handleScroll);

scrollTopBtn.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

/* ================================
6. 스크롤 등장 애니메이션 (Intersection Observer)
================================ */
const initScrollReveal = () => {
  const revealElements = document.querySelectorAll('.reveal');
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.2 }
  );

  revealElements.forEach((el) => observer.observe(el));
};

/* ================================
7. AI & 심리학 뉴스 게시판 렌더링
================================ */
const renderNews = () => {
  const filtered = state.newsCategory === '전체'
    ? initialNews
    : initialNews.filter(({ category }) => category === state.newsCategory);

  newsGrid.innerHTML = filtered
    .map(({ category, date, title, summary, interviewPoint }) => {
      const summaryItems = summary.map((line) => `<li>${line}</li>`).join('');
      return `
        <article class="news-card">
          <div class="card-top">
            <span class="category-tag">${category}</span>
            <span class="card-date">${date}</span>
          </div>
          <h3>${title}</h3>
          <ul class="news-summary">${summaryItems}</ul>
          <p class="interview-point"><strong>면접 포인트:</strong> ${interviewPoint}</p>
        </article>
      `;
    })
    .join('');

  const buttons = newsFilters.querySelectorAll('.filter-btn');
  buttons.forEach((btn) => {
    const isActive = btn.dataset.category === state.newsCategory;
    btn.classList.toggle('active', isActive);
  });
};

newsFilters.addEventListener('click', (event) => {
  const clickedBtn = event.target.closest('.filter-btn');
  if (!clickedBtn) return;

  state.newsCategory = clickedBtn.dataset.category;
  renderNews();
});

/* ================================
8. 면접·공부 한 줄 메모장 (로컬스토리지)
================================ */
const saveMemos = () => {
  localStorage.setItem('ongi-memos', JSON.stringify(state.memos));
};

const renderMemos = () => {
  if (state.memos.length === 0) {
    memoList.innerHTML = '<li class="memo-empty">아직 저장된 메모가 없습니다. 공부 중 떠오른 생각을 적어보세요.</li>';
    return;
  }

  memoList.innerHTML = '';
  state.memos.forEach(({ id, text }) => {
    const li = document.createElement('li');
    li.className = 'memo-item';

    const span = document.createElement('span');
    span.textContent = text;

    const deleteBtn = document.createElement('button');
    deleteBtn.type = 'button';
    deleteBtn.className = 'memo-delete-btn';
    deleteBtn.textContent = '삭제';
    deleteBtn.addEventListener('click', () => {
      state.memos = state.memos.filter((memo) => memo.id !== id);
      saveMemos();
      renderMemos();
    });

    li.append(span, deleteBtn);
    memoList.appendChild(li);
  });
};

const initMemos = () => {
  try {
    const saved = JSON.parse(localStorage.getItem('ongi-memos') || '[]');
    state.memos = Array.isArray(saved) ? saved : [];
  } catch {
    state.memos = [];
  }
  renderMemos();
};

memoForm.addEventListener('submit', (event) => {
  event.preventDefault();
  const text = memoInput.value.trim();
  if (!text) return;

  state.memos = [{ id: Date.now(), text }, ...state.memos];
  saveMemos();
  renderMemos();
  memoInput.value = '';
});

/* ================================
9. GitHub API 연동 & 언어 필터 (Projects)
================================ */
const renderProjectFilters = () => {
  if (state.projectsStatus !== 'success' || state.repos.length === 0) {
    projectFilters.innerHTML = '';
    return;
  }

  const languages = ['전체', ...new Set(state.repos.map(({ language }) => language || '기타'))];
  projectFilters.innerHTML = languages
    .map((lang) => {
      const activeClass = state.selectedLanguage === lang ? 'active' : '';
      return `<button type="button" class="filter-btn ${activeClass}" data-lang="${lang}">${lang}</button>`;
    })
    .join('');
};

const renderProjects = () => {
  renderProjectFilters();

  if (state.projectsStatus === 'loading') {
    projectsStatusBox.innerHTML = `
      <div class="status-box">
        <div class="spinner" aria-hidden="true"></div>
        <p>깃허브 프로젝트를 불러오는 중입니다...</p>
      </div>
    `;
    projectsGrid.innerHTML = '';
    return;
  }

  if (state.projectsStatus === 'error') {
    projectsStatusBox.innerHTML = `
      <div class="status-box">
        <p>${state.projectsError}</p>
        <button type="button" class="btn btn-secondary" id="retry-projects-btn">다시 시도</button>
      </div>
    `;
    projectsGrid.innerHTML = '';

    const retryBtn = document.querySelector('#retry-projects-btn');
    if (retryBtn) {
      retryBtn.addEventListener('click', fetchGitHubRepos);
    }
    return;
  }

  const filteredRepos = state.selectedLanguage === '전체'
    ? state.repos
    : state.repos.filter(({ language }) => (language || '기타') === state.selectedLanguage);

  if (state.projectsStatus === 'empty' || filteredRepos.length === 0) {
    projectsStatusBox.innerHTML = `
      <div class="status-box">
        <p>표시할 프로젝트가 없습니다.</p>
      </div>
    `;
    projectsGrid.innerHTML = '';
    return;
  }

  projectsStatusBox.innerHTML = '';
  projectsGrid.innerHTML = filteredRepos
    .map(({ name, description, html_url: htmlUrl, stargazers_count: stars, language }) => `
      <article class="project-card">
        <div class="card-top">
          <span class="category-tag">${language || '기타'}</span>
          <span class="card-date">★ ${stars}</span>
        </div>
        <h3>${name}</h3>
        <p class="project-desc">${description || '깃허브에 기록된 학습 및 프로젝트 저장소입니다.'}</p>
        <div class="project-footer">
          <span>GitHub Repository</span>
          <a href="${htmlUrl}" target="_blank" rel="noopener noreferrer" class="project-link">코드 보기 →</a>
        </div>
      </article>
    `)
    .join('');
};

const fetchGitHubRepos = async () => {
  state.projectsStatus = 'loading';
  state.projectsError = '';
  renderProjects();

  try {
    const response = await fetch(
      `https://api.github.com/users/${GITHUB_USERNAME}/repos?sort=updated&per_page=12`
    );

    if (response.status === 403) {
      throw new Error('요청 횟수 제한으로 프로젝트를 불러올 수 없습니다. 잠시 후 다시 시도해 주세요.');
    }

    if (!response.ok) {
      throw new Error('프로젝트를 불러올 수 없습니다.');
    }

    const data = await response.json();

    if (!Array.isArray(data) || data.length === 0) {
      state.repos = [];
      state.projectsStatus = 'empty';
    } else {
      state.repos = data;
      state.projectsStatus = 'success';
    }
  } catch (error) {
    state.projectsStatus = 'error';
    state.projectsError = error.message || '프로젝트를 불러올 수 없습니다.';
  }

  renderProjects();
};

projectFilters.addEventListener('click', (event) => {
  const clickedBtn = event.target.closest('.filter-btn');
  if (!clickedBtn) return;

  state.selectedLanguage = clickedBtn.dataset.lang;
  renderProjects();
});

/* ================================
10. Contact 폼 유효성 검사 & Formspree 실제 전송
================================ */
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const validateField = (input, errorEl, validator) => {
  const errorMsg = validator(input.value.trim());
  errorEl.textContent = errorMsg;
  input.classList.toggle('input-error', Boolean(errorMsg));
  return !errorMsg;
};

const validateName = (value) => (value ? '' : '이름(또는 닉네임)을 입력해 주세요.');
const validateEmail = (value) => {
  if (!value) return '이메일을 입력해 주세요.';
  if (!emailPattern.test(value)) return '올바른 이메일 형식으로 입력해 주세요. (예: name@email.com)';
  return '';
};
const validateMessage = (value) => (value ? '' : '메시지 내용을 입력해 주세요.');

nameInput.addEventListener('input', () => validateField(nameInput, nameError, validateName));
emailInput.addEventListener('input', () => validateField(emailInput, emailError, validateEmail));
messageInput.addEventListener('input', () => validateField(messageInput, messageError, validateMessage));

contactForm.addEventListener('submit', async (event) => {
  event.preventDefault();
  formSuccess.textContent = '';
  formSuccess.style.color = '';

  const isNameValid = validateField(nameInput, nameError, validateName);
  const isEmailValid = validateField(emailInput, emailError, validateEmail);
  const isMessageValid = validateField(messageInput, messageError, validateMessage);

  if (!(isNameValid && isEmailValid && isMessageValid)) return;

  if (!FORMSPREE_ENDPOINT.startsWith('https://formspree.io/f/')) {
    formSuccess.style.color = '#c0392b';
    formSuccess.textContent = 'Formspree 주소가 아직 설정되지 않았습니다.';
    return;
  }

  const submitBtn = contactForm.querySelector('button[type="submit"]');
  const originalBtnText = submitBtn ? submitBtn.textContent : '';

  if (submitBtn) {
    submitBtn.disabled = true;
    submitBtn.textContent = '전송 중...';
  }

  try {
    const response = await fetch(FORMSPREE_ENDPOINT, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json'
      },
      body: JSON.stringify({
        name: nameInput.value.trim(),
        email: emailInput.value.trim(),
        message: messageInput.value.trim()
      })
    });

    if (!response.ok) {
      throw new Error('이메일 전송에 실패했습니다. 잠시 후 다시 시도해 주세요.');
    }

    formSuccess.textContent = '메시지가 이메일로 정상 전송되었습니다. 방문해 주셔서 감사합니다!';
    contactForm.reset();
    [nameInput, emailInput, messageInput].forEach((el) => el.classList.remove('input-error'));
  } catch (error) {
    formSuccess.style.color = '#c0392b';
    formSuccess.textContent = error.message || '전송 중 오류가 발생했습니다. 네트워크 상태를 확인해 주세요.';
  } finally {
    if (submitBtn) {
      submitBtn.disabled = false;
      submitBtn.textContent = originalBtnText;
    }
  }
});

/* ================================
11. 보너스 과제 2: Hero 타이핑 효과 (반복형)
================================ */
const initHeroTypingEffect = () => {
  const heroTitle =
    document.querySelector('main h1') ||
    document.querySelector('#hero h1') ||
    document.querySelector('.hero h1') ||
    document.querySelector('h1');

  if (!heroTitle || document.getElementById('typing-text')) return;

  const typingBox = document.createElement('div');
  typingBox.className = 'hero-typing-box';
  typingBox.setAttribute('aria-live', 'polite');
  typingBox.innerHTML =
    '<span class="hero-typing-wrap">' +
    '<span id="typing-text"></span>' +
    '<span class="typing-cursor" aria-hidden="true">|</span>' +
    '</span>';

  heroTitle.insertAdjacentElement('afterend', typingBox);

  const typingEl = document.getElementById('typing-text');
  const phrases = [
    '마음을 기록하는 상담심리학 서재',
    'AI와 심리 트렌드를 잇는 기록장',
    '따뜻한 시선으로 배우는 온기서재'
  ];

  let phraseIndex = 0;
  let charIndex = 0;
  let isDeleting = false;

  const typeLoop = () => {
    const currentPhrase = phrases[phraseIndex];

    if (!isDeleting) {
      charIndex += 1;
      typingEl.textContent = currentPhrase.slice(0, charIndex);

      if (charIndex === currentPhrase.length) {
        isDeleting = true;
        setTimeout(typeLoop, 1800);
        return;
      }
      setTimeout(typeLoop, 85);
    } else {
      charIndex -= 1;
      typingEl.textContent = currentPhrase.slice(0, charIndex);

      if (charIndex === 0) {
        isDeleting = false;
        phraseIndex = (phraseIndex + 1) % phrases.length;
        setTimeout(typeLoop, 400);
        return;
      }
      setTimeout(typeLoop, 45);
    }
  };

  typeLoop();
};

/* ================================
12. 초기 실행
================================ */
initTheme();
initScrollReveal();
renderNews();
initMemos();
fetchGitHubRepos();
initHeroTypingEffect();