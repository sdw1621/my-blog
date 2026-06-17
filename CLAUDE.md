# my-blog

마크다운 파일을 읽어 정적 블로그 웹사이트로 변환하는 프로젝트.
프레임워크 없이 순수 HTML, CSS, JavaScript만 사용한다.

## 프로젝트 목표

- `posts/` 디렉토리의 `.md` 파일을 파싱해 블로그 포스트로 렌더링
- 깔끔하고 읽기 좋은 타이포그래피
- 다크 모드 지원 (시스템 설정 연동 + 수동 토글)
- 모바일 반응형 레이아웃

## 기술 스택

- **HTML / CSS / JavaScript** — 프레임워크, 번들러, 빌드 도구 없음
- **마크다운 파서**: `marked.js` (CDN) — 외부 의존성은 이것만 허용
- **폰트**: 시스템 폰트 스택 (웹폰트 로드 없음)

## 디렉토리 구조

```
my-blog/
├── CLAUDE.md
├── index.html          # 포스트 목록 페이지
├── post.html           # 개별 포스트 렌더링 페이지
├── css/
│   └── style.css       # 전체 스타일 (다크 모드 포함)
├── js/
│   ├── main.js         # index.html 로직 (포스트 목록 로드)
│   ├── post.js         # post.html 로직 (마크다운 파싱 및 렌더링)
│   └── theme.js        # 다크/라이트 모드 토글
└── posts/              # 마크다운 블로그 포스트
    └── posts.json      # 포스트 메타데이터 목록 (수동 관리)
```

## 포스트 형식

마크다운 파일 상단에 YAML 프론트매터 스타일 주석을 사용한다.

```markdown
---
title: 포스트 제목
date: 2026-06-17
tags: [tag1, tag2]
---

본문 내용...
```

`posts/posts.json`에 메타데이터를 등록해야 목록에 표시된다.

```json
[
  {
    "slug": "my-first-post",
    "title": "첫 번째 포스트",
    "date": "2026-06-17",
    "tags": ["일상"],
    "file": "posts/my-first-post.md"
  }
]
```

## 디자인 원칙

- **색상**: CSS 커스텀 프로퍼티(`--color-*`)로 다크/라이트 테마 관리
- **레이아웃**: 최대 너비 `720px`, 가운데 정렬, 좌우 패딩으로 모바일 대응
- **타이포그래피**: 본문 `1rem` / 줄높이 `1.75`, 제목은 명확한 계층 구조
- **애니메이션**: 최소화 — 테마 전환 시 `transition: background-color 0.2s` 정도만

## 구현 규칙

- `document.querySelector` 직접 사용, 유틸 래퍼 함수 만들지 않는다
- CSS 클래스 이름은 BEM 없이 단순한 시맨틱 이름 사용
- `fetch()`로 마크다운 파일 로드, URL 파라미터(`?post=slug`)로 포스트 전환
- `localStorage`에 테마 설정 저장

## 개발 방법

별도 빌드 없이 브라우저에서 직접 열거나 간단한 로컬 서버로 확인한다.

```bash
# Python 로컬 서버 (fetch API는 file:// 프로토콜에서 CORS 오류 발생)
python -m http.server 8080
# 또는
npx serve .
```

`index.html`을 `file://`로 열면 `fetch()`가 동작하지 않으므로 반드시 로컬 서버를 사용한다.
