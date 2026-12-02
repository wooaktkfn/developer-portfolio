# 개발 포트폴리오

C#/.NET 응용 소프트웨어와 자동화를 중심으로 작성한 한국어 정적 포트폴리오입니다. Astro 7, TypeScript와 Markdown 콘텐츠 컬렉션으로 구성합니다.

## 로컬 실행

Node.js 22.23.4 또는 지원되는 24 이상 버전과 npm을 사용합니다.

```sh
npm ci
npm run dev
npm run verify
npm run preview
```

기본 개발 서버와 미리보기는 `http://127.0.0.1:4321/`에서 실행됩니다. `verify`는 Astro 타입 검사, production build, 정적 경로와 링크 검사를 실행합니다. Markdown 스키마와 날짜 및 관계 검사는 빌드 과정에서 실행합니다.

## 콘텐츠 갱신

- 프로젝트는 `src/content/projects/<id>.md`에 추가합니다. 기술 글은 `src/content/blog/<id>.md`에 추가합니다.
- 파일명은 영문 소문자, 숫자, 하이픈으로 작성합니다. 링크에는 파일명을 사용합니다.
- 프로젝트의 기술 태그와 글의 태그는 동일한 기술에 같은 표기를 사용합니다. 예를 들어 `C#`, `Unity`, `SVG`를 사용합니다.
- 개인 프로젝트는 문제, 설계 선택과 확인된 결과를 다룹니다. 회사 실무 사례에는 공개 가능한 목적, 기능 및 업무만 기록합니다. 기술 글의 프로젝트 연결은 선택 항목이며 공개 글에서 회사 실무 사례에 연결할 수 없습니다.
- `publication: "approved"`는 제목, 본문, 수치, 링크, 시각 자료까지 검토한 항목에만 붙입니다. 일반 빌드는 다른 상태의 콘텐츠를 거부합니다. 승인 전 글과 조사 자료는 별도 로컬 작업 경로에서 관리합니다.
- [작성 템플릿](docs/CONTENT.md), [배포·롤백 절차](docs/DEPLOYMENT.md)

## 배포

GitHub Pages 후보 주소는 `https://wooaktkfn.github.io/developer-portfolio/`입니다. 배포와 같은 경로로 검증하려면 빌드와 미리보기 모두에 `PORTFOLIO_BASE=/developer-portfolio`를 설정합니다. PR은 빌드 검증을 실행합니다. Pages 배포는 승인된 main 브랜치에서 수동으로 실행하며, 환경 변수와 게시 콘텐츠 유무를 확인한 뒤 진행합니다.

[Astro GitHub Pages 가이드](https://docs.astro.build/en/guides/deploy/github/) · [GitHub Pages 배포 소스 안내](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)
