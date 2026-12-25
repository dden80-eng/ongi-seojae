# 온기서재 (마음 & AI 트렌드 기록장)

상담심리학 대학원 진학을 준비하며 청년·청소년, 가족·대인관계, 정신건강 및 AI 트렌드 소식을 정리하고 학습 프로젝트를 기록하는 반응형 포트폴리오 웹사이트입니다.  
외부 프레임워크나 라이브러리 없이 순수 **HTML5, CSS3, ES6+ JavaScript**만으로 구현했습니다.

---

## 배포 및 저장소 주소

- **배포 URL** (GitHub Pages): https://dden80-eng.github.io/ongi-seojae/
- **GitHub 저장소 URL**: https://github.com/dden80-eng/ongi-seojae

---

## 프로젝트 구조 및 사용 기술

### 폴더 및 파일 구성
- `index.html`: 시맨틱 마크업, 뷰포트 메타, 접근성 속성
- `css/style.css`: CSS 변수, 모바일 퍼스트 반응형, 다크 모드, Flexbox 및 Grid 레이아웃
- `js/script.js`: 전역 상태 관리, DOM 렌더링, GitHub API 연동, `localStorage`, 폼 검증
- `images/`: 서재 일러스트(`study-desk.png`) 및 실행 화면 스크린샷 3종
- `README.md`: 프로젝트 문서 및 구현·설계 근거

### 사용 기술
- **HTML5**: 시맨틱 태그(`<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<footer>`), 뷰포트 메타(`<meta name="viewport" content="width=device-width, initial-scale=1.0">`), 접근성 속성(`alt`, `label` for-id 연결, `aria-live`, `aria-expanded`)
- **CSS3**: CSS 변수(`:root`, `[data-theme="dark"]`), 모바일 퍼스트 미디어쿼리(`768px`, `1024px`), Flexbox, Grid(`auto-fit`, `minmax`), `transition`, `box-shadow`
- **JavaScript** (ES6+): `const`/`let`, 화살표 함수, 템플릿 리터럴, 구조분해 할당, 배열 메서드(`map`, `filter`, `forEach`), `fetch` + `async/await` + `try/catch`, `IntersectionObserver`, `localStorage`
- **외부 API & 폰트**: GitHub REST API, Google Fonts (`Noto Sans KR`)

### CSS 변수 역할 분류 (`css/style.css`)
- **색상 변수**: 배경(`--bg-main`, `--bg-alt`, `--bg-card`, `--bg-header`, `--bg-header-scrolled`), 텍스트(`--text-main`, `--text-sub`, `--text-muted`), 강조·상태(`--primary`, `--primary-hover`, `--accent-soft`, `--border-color`, `--error-color`, `--success-color`), 그림자(`--shadow-sm`, `--shadow-md`)를 묶어 관리하며 `[data-theme="dark"]`에서 색상 토큰만 교체해 다크 모드를 구현합니다.
- **폰트 변수**: `--font-main` (`'Noto Sans KR', sans-serif`)으로 전체 문서의 기본 서체를 일원화했습니다.
- **간격·형태 변수**: 여백(`--space-sm`, `--space-md`, `--space-lg`), 모서리 반경(`--radius-md`, `--radius-lg`), 전환 속도(`--transition`)를 공통 토큰으로 정의해 레이아웃 일관성과 수정 효율을 높였습니다.

---

## 반응형 설계: 모바일 퍼스트 근거 및 브레이크포인트

### 모바일 퍼스트(`min-width`) 채택 이유
1. **적응 우선** (핵심 콘텐츠 우선 설계): 실제 웹 트래픽 비중이 높은 좁은 스마트폰 화면을 기준으로 필수 정보와 단일 열 읽기 흐름을 먼저 확정하고 큰 화면으로 확장합니다. 데스크톱 화면을 억지로 축소할 때 생기기 쉬운 요소 겹침이나 가로 넘침을 원천적으로 줄일 수 있습니다.
2. **성능 및 불필요한 스타일 덮어쓰기 최소화**: 모바일 기본 스타일이 단순한 1열 구조이므로, 모바일 환경에서 데스크톱용 복잡한 다열 규칙을 먼저 계산한 뒤 다시 초기화(override)하는 낭비를 줄일 수 있습니다.
3. **진입점 단순화 및 유지보수성**: `max-width`와 `min-width`를 섞어 쓰지 않고 기본(모바일) → `min-width: 768px`(태블릿) → `min-width: 1024px`(데스크톱)의 단방향 확장 규칙으로 통일해 브레이크포인트 충돌을 막고 디버깅을 단순화했습니다.

### 브레이크포인트별 레이아웃 변화
| 구간 | 내비게이션 (`.nav-menu` / `.hamburger-btn`) | 카드·폼·푸터 배치 | 타이포그래피·여백 |
| --- | --- | --- | --- |
| **모바일 기본** (`< 768px`) | 햄버거 버튼 노출, 메뉴 기본 숨김(`.active` 토글 시 세로 드롭다운) | `.about-card`, `.memo-form`, `.footer-content` 모두 `flex-direction: column` (세로 1열) | Hero 제목 `1.85rem`, 섹션 상하 패딩 `3.5rem` |
| **태블릿** (`min-width: 768px`) | 햄버거 버튼 숨김, 가로(`row`) 상시 메뉴로 전환 | `flex-direction: row` 전환, `.about-image` 너비 `42%` 분할, 푸터 좌우 정렬 | Hero 제목 `2.35rem`, `.about-card` 여백 확대 |
| **데스크톱** (`min-width: 1024px`) | 가로 상시 메뉴 유지 | 최대 너비 `1120px` 컨테이너 기준 안정적인 여백 확보 및 다열 카드 격자 확장 | Hero 제목 `2.7rem`, 섹션 제목 `1.9rem`, 섹션 패딩 `4.5rem` |

---

## 레이아웃 설계: Flexbox vs CSS Grid 비교 및 선택 이유

| 비교 기준 | Flexbox | CSS Grid |
| --- | --- | --- |
| **축 방향** | **1차축** (1차원): 가로(`row`) 또는 세로(`column`) 한 방향의 흐름 정렬에 특화 | **2차격자** (2차원): 행(Row)과 열(Column)을 동시에 제어하는 격자 배치에 특화 |
| **유연성 및 크기 제어** | 항목 수와 내용 길이에 따라 간격(`gap`, `justify-content`, `align-items`)을 유연하게 분배 | `repeat(auto-fit, minmax(최소폭, 1fr))`로 화면 폭에 맞춰 열 개수를 자동 계산하고 카드 크기를 균일하게 유지 |
| **적용 영역** | `.navbar`, `.nav-menu`, `.nav-actions`, `.hero-buttons`, `.filter-group`, `.card-top`, `.about-card`, `.memo-form`, `.memo-item`, `.project-footer`, `.footer-content`, 카드 내부 세로 배치 | `.card-grid`(AI·심리 뉴스 및 GitHub 프로젝트 카드 목록, `minmax(270px, 1fr)`), `.skills-grid`(관심·기술 카드, `minmax(230px, 1fr)`) |
| **선택 이유** | 좌우 양 끝 정렬 헤더, 길이가 제각각인 필터 버튼 묶음, 카드 내부의 위→아래 요소 배치처럼 **한 축 중심의 유연한 정렬**이 필요해 Flexbox를 선택했습니다. | 여러 카드가 화면 너비에 따라 1열→2열→3열로 자연스럽게 줄바꿈되면서도 **행과 열의 정렬선과 균등한 폭**을 유지해야 해 Grid를 선택했습니다. |

---

## 테마 토글 설계 (`classList` vs `data-theme`) 및 유지 이유

### `classList` 기반 토글과 `data-theme` 속성 방식의 구분 적용
- **`classList` 기반 토글 적용 영역**:
  - 햄버거 메뉴 열기/닫기: `navMenu.classList.toggle('active')`
  - 스크롤 상태 UI: `header.classList.add/remove('scrolled')`, `scrollTopBtn.classList.add/remove('visible')`
  - 스크롤 등장 효과: `entry.target.classList.add('visible')`
  - 필터 활성화 및 폼 오류 표시: `btn.classList.toggle('active', isActive)`, `input.classList.toggle('input-error', Boolean(errorMsg))`
- **전역 테마에 `data-theme` 속성을 선택한 이유**:
  - 다크 모드 2종 전환은 `document.documentElement.classList.toggle('dark')`로도 구현할 수 있지만, 전체 문서 테마는 개별 요소의 동작 상태 클래스(`.active`, `.visible`)와 성격이 다른 **전역 설정 값**입니다.
  - `document.documentElement.setAttribute('data-theme', state.theme)`를 사용하면 CSS의 `[data-theme="dark"]`에서 색상 변수만 덮어써 UI 상태 클래스와 충돌하지 않습니다. 또한 추후 `sepia`, `high-contrast` 같은 다중 테마를 추가할 때도 기존 클래스를 일일이 제거할 필요 없이 속성값 하나만 교체하면 되어 확장성이 높습니다.

### `localStorage`로 테마 상태를 유지하는 이유
- JavaScript 변수(`state.theme`)와 DOM 속성은 메모리 상태이므로 페이지를 새로고침하거나 재방문하면 초기값(`light`)으로 초기화됩니다.
- 사용자가 테마를 바꿀 때마다 `localStorage.setItem('ongi-theme', state.theme)`에 저장하고, 페이지 로드 시(`initTheme`) **1순위 `localStorage` 저장값 → 2순위 OS 다크 모드 설정(`prefers-color-scheme: dark`) → 3순위 기본 `light`** 순으로 적용해 새로고침 후에도 일관된 화면 경험을 유지합니다.

---

## 이벤트 처리: `addEventListener` 채택 이유

HTML 인라인 속성(`onclick="..."`)이나 프로퍼티 대입(`element.onclick = fn`) 대신 모든 상호작용에 `addEventListener`를 일관되게 적용했습니다.

1. **중복 등록 제어 및 핸들러 덮어쓰기 방지**: `element.onclick = fn` 방식은 같은 요소에 새 함수를 대입하면 이전 핸들러가 덮어써져 사라지지만, `addEventListener`는 동일 요소에 여러 리스너를 충돌 없이 병렬 등록하고 필요 시 조건·옵션별로 제어할 수 있습니다.
2. **관심사 분리 및 유지보수성**: HTML(구조)과 JavaScript(동작)를 완전히 분리해 마크업을 수정하지 않고도 이벤트 로직을 독립적으로 관리·확장할 수 있습니다.
3. **이벤트 위임(Event Delegation) 활용**: `newsFilters.addEventListener('click', ...)` 및 `projectFilters.addEventListener('click', ...)`처럼 상위 컨테이너에 리스너를 **단 1회만 등록**하고 `event.target.closest('.filter-btn')`으로 클릭 대상을 판별합니다. 덕분에 GitHub API 응답 후 언어 필터 버튼이 동적으로 재생성되어도 개별 버튼마다 리스너를 중복 등록할 필요가 없고 메모리 사용도 효율적입니다.

---

## 주요 인터랙션 기준값 및 기능 구현

- **햄버거 메뉴 토글**: 모바일 버튼 클릭 시 `navMenu.classList.toggle('active')` 및 `aria-expanded` 속성 동기화
- **부드러운 스크롤**: 상단 메뉴 클릭 시 `targetEl.scrollIntoView({ behavior: 'smooth' })`로 이동 후 모바일 메뉴 자동 닫힘
- **네비게이션 스타일 변경**: 스크롤 **`60px` 이상**에서 헤더에 `.scrolled` 클래스 추가(배경색·그림자 변경)
- **스크롤 탑 버튼**: 스크롤 **`300px` 이상**에서 `.visible` 클래스 추가, 클릭 시 `window.scrollTo({ top: 0, behavior: 'smooth' })`
- **스크롤 등장 애니메이션**: `IntersectionObserver` 임계값 `threshold: 0.2` 적용, 화면 진입 시 `.visible` 추가 후 `unobserve`
- **Contact 폼 유효성 검사**: `event.preventDefault()`로 기본 제출을 차단하고 이름·이메일(정규식)·메시지 필수 여부를 실시간(`input`) 및 제출(`submit`) 시 검증해 인접 오류·성공 메시지 출력

---

## GitHub API 연동 및 컴포넌트 생성(배열 변환) 흐름

- **비동기 데이터 연동**: `https://api.github.com/users/dden80-eng/repos?sort=updated&per_page=12`를 `fetch` + `async/await` + `try/catch`로 호출하며, `state.projectsStatus` 값에 따라 **4가지 상태 UI**(`loading` 스피너, `success` 카드 목록, `error` 403 레이트 리밋 포함 안내 및 재시도 버튼, `empty` 빈 상태 안내)를 분기 렌더링합니다.
- **배열 변환을 통한 컴포넌트 생성 흐름**:
  1. **뉴스 카드** (`renderNews`): 원본 `initialNews` → `filter()`(선택 카테고리 추출) → `map()`(각 뉴스 데이터를 `<article class="news-card">` 문자열로 변환, 내부 `summary.map()`으로 3줄 요약 `<li>` 생성) → `join('')`로 결합해 DOM에 일괄 반영
  2. **언어 필터 버튼** (`renderProjectFilters`): `state.repos` → `map()`(저장소별 `language` 추출, 미지정 시 `'기타'`) → `new Set()`(중복 제거) → `['전체', ...]`(배열 변환) → `map()`/`join('')`으로 버튼 컴포넌트 생성
  3. **프로젝트 카드** (`renderProjects`): `state.repos` → `filter()`(선택 언어 일치 저장소 추출) → `map()`(저장소별 `<article class="project-card">` 문자열 생성) → `join('')`으로 그리드 렌더링

---

## 전역 상태 관리 및 상태 → 렌더링 대응표

모든 화면 갱신은 **이벤트 발생 → `state` 변경 → 렌더 함수 실행 → DOM 갱신**의 단방향 흐름으로 동작합니다.

| 이벤트 핸들러 (트리거) | 변경되는 상태 (`state`) | 호출 렌더 함수 | 갱신되는 UI 및 부수 효과 |
| --- | --- | --- | --- |
| `initTheme` / `themeToggleBtn` 클릭 | `state.theme` | `renderTheme()` | `html[data-theme]`, 버튼 아이콘·`aria-label`, `localStorage` 저장 |
| `newsFilters` 클릭 (이벤트 위임) | `state.newsCategory` | `renderNews()` | `#news-grid` 뉴스 카드 재렌더링, 필터 버튼 `.active` 갱신 |
| `memoForm` 제출 / 메모 삭제 클릭 | `state.memos` | `renderMemos()` | `#memo-list` 항목 재렌더링 및 `saveMemos()`로 `localStorage` 동기화 |
| `fetchGitHubRepos` 실행 / 재시도 클릭 | `state.projectsStatus`, `state.projectsError`, `state.repos` | `renderProjects()`, `renderProjectFilters()` | 로딩 스피너·에러/재시도·빈 안내·저장소 카드 및 언어 필터 갱신 |
| `projectFilters` 클릭 (이벤트 위임) | `state.selectedLanguage` | `renderProjects()` | 선택 언어에 맞는 `#projects-grid` 카드 및 활성 버튼 갱신 |
| `contactForm` 입력(`input`) 및 제출(`submit`) | `validateField` 검증 결과 | 필드별 오류/성공 메시지 갱신 | `.input-error` 스타일, `aria-live` 오류·성공 문구 출력 |

### 상태 단일화(Single Source of Truth) 및 리렌더 제어의 이점 예시
- **비동기 상태 UI 충돌 방지**: 로딩 여부, 오류 문구, 저장소 목록, 선택 언어를 `state` 한곳에서 관리하고 `renderProjects()`가 현재 상태만 기준으로 화면을 다시 그리므로, 네트워크 재시도 시 로딩 스피너와 이전 에러 문구·카드 목록이 화면에 뒤섞여 남는 버그를 방지합니다.
- **메모장 화면과 저장소 데이터 불일치 방지**: DOM 요소를 직접 삭제하거나 개수를 세는 대신 `state.memos` 배열 하나만 수정한 뒤 `saveMemos()`와 `renderMemos()`를 함께 호출하므로, 화면 목록과 `localStorage` 저장 데이터가 항상 일치하고 예측 가능하게 리렌더링됩니다.

---

## 실행 화면 스크린샷

### 데스크톱 화면
![데스크톱 화면](images/desktop.png)

### 다크 모드 화면
![다크 모드 화면](images/darkmode.png)

### 모바일 화면
![모바일 화면](images/mobile.png)
