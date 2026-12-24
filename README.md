# 온기서재 (마음 & AI 트렌드 기록장)

상담심리학 대학원 진학을 준비하며 청년·청소년, 가족·대인관계, 정신건강 및 AI 트렌드 소식을 정리하고 학습 프로젝트를 기록하는 반응형 웹사이트입니다.  
외부 프레임워크나 라이브러리 없이 순수 **HTML5, CSS3, JavaScript(ES6+)**만으로 구현했습니다.

---

## 배포 및 저장소 주소

- **배포 URL (GitHub Pages)**: https://dden80-eng.github.io/ongi-seojae/
- **GitHub 저장소 URL**: https://github.com/dden80-eng/ongi-seojae

---

## 사용 기술

- **HTML5**: 시맨틱 태그(`<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<footer>`), 접근성 속성(`alt`, `label` for-id 매칭, `aria-live`)
- **CSS3**: CSS 변수(`:root`, `[data-theme="dark"]`), 모바일 퍼스트 반응형(브레이크포인트 `768px`, `1024px`), Flexbox(네비게이션·레이아웃), Grid(`auto-fit`, `minmax`), `transition` 및 `box-shadow`
- **JavaScript (ES6+)**: `const`/`let`, 화살표 함수, 템플릿 리터럴, 구조분해 할당, 배열 메서드(`map`, `filter`, `forEach`), `fetch` + `async/await` + `try/catch`, `IntersectionObserver`, `localStorage`
- **외부 API & 폰트**: GitHub REST API, Google Fonts (`Noto Sans KR`)

---

## 주요 기능 및 구현 기준값

### 1. 반응형 레이아웃 & 다크 모드
- **모바일 퍼스트**로 설계하고 `768px`(태블릿), `1024px`(데스크톱) 브레이크포인트에서 레이아웃이 전환됩니다.
- **시스템 다크 모드 감지**(`prefers-color-scheme`) 및 토글 버튼으로 밝은 화면(베이지 톤)과 어두운 화면(커피 톤)을 전환하며, `localStorage`에 저장되어 새로고침 후에도 유지됩니다.

### 2. 인터랙션 구현 기준값
- **햄버거 메뉴 토글**: 모바일 환경에서 버튼 클릭 시 `classList.toggle('active')`로 메뉴를 열고 닫습니다.
- **부드러운 스크롤**: 상단 네비게이션 클릭 시 해당 섹션으로 부드럽게 이동합니다.
- **네비게이션 스타일 변경**: 스크롤 **`60px` 이상**에서 헤더 배경색과 그림자 스타일이 변경됩니다.
- **스크롤 탑 버튼**: 스크롤 **`300px` 이상**에서 우측 하단 버튼이 나타나며, 클릭 시 최상단으로 이동합니다.
- **스크롤 애니메이션**: `IntersectionObserver` 임계값(**`threshold: 0.2`**)을 적용해 각 섹션이 자연스럽게 나타납니다.

### 3. GitHub API 연동 & 언어 필터 (Projects)
- `https://api.github.com/users/dden80-eng/repos` 엔드포인트를 비동기 호출하여 저장소 목록을 동적으로 렌더링합니다.
- **4가지 상태 UI**를 제공합니다: 로딩(스피너), 성공(카드 리스트), 에러(403 레이트 리밋 포함 안내 + 재시도 버튼), 빈 상태 안내.
- `array.filter()`를 활용한 **언어별 프로젝트 필터링** 기능을 포함합니다.

### 4. AI·심리 뉴스 아카이브, 한 줄 메모장 & 문의 폼 검증
- 주제별 필터링이 가능한 **AI·심리 뉴스 3줄 요약 카드**와 `localStorage` 기반 **공부 한 줄 메모장**을 제공합니다.
- **Contact 폼**은 이름·이메일·메시지 필수값과 이메일 형식을 실시간(`input`) 및 제출 시(`submit`) 검사하며, `event.preventDefault()`로 기본 제출을 막고 오류/성공 메시지를 표시합니다.

---

## 상태 → 렌더링 흐름 설계

사용자 이벤트가 전역 상태(`state`)를 변경하고, 렌더링 함수가 DOM을 갱신하는 단방향 흐름으로 구현했습니다.
1. **다크 모드 토글** → `state.theme` 변경 & `localStorage` 저장 → `renderTheme()` 호출로 전체 테마 반영
2. **GitHub API 호출 / 언어 필터 클릭** → `state.projectsStatus`·`state.selectedLanguage` 변경 → `renderProjects()`로 상태 UI 및 카드 갱신
3. **뉴스 필터 클릭 / 메모 추가·삭제** → `state.newsCategory`·`state.memos` 변경 → `renderNews()` / `renderMemos()`로 목록 갱신
4. **문의 폼 입력 및 제출** → 필드별 유효성 상태 검사 → 입력칸 근처 에러·성공 메시지 즉시 반영

---

## 실행 화면 스크린샷

### 데스크톱 화면
![데스크톱 화면](images/desktop.png)

### 다크 모드 화면
![다크 모드 화면](images/darkmode.png)

### 모바일 화면
![모바일 화면](images/mobile.png)
