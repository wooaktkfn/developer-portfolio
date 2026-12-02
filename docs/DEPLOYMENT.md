# GitHub Pages 배포 및 롤백

예정 저장소는 `wooaktkfn/developer-portfolio`이며 예정 주소는 `https://wooaktkfn.github.io/developer-portfolio/`입니다. 이 저장소 이름과 주소는 배포 승인 뒤 확인합니다.

1. 배포 전 공개할 문안과 자산, 소스 파일, 정적 산출물을 검토합니다. 확인이 끝난 파일로 새 저장소의 `main`을 구성합니다. 해당 이름의 저장소가 이미 있으면 기존 내용을 보존하고 배포 대상을 다시 확인합니다.
2. 설치한 Node 버전과 잠금 파일을 사용해 `npm ci`를 실행합니다. `PORTFOLIO_BASE=/developer-portfolio`로 `npm run verify`를 수행합니다. `node scripts/require-publication.mjs`로 게시 콘텐츠가 있는지 확인합니다.
3. 공개 및 업로드를 승인받은 뒤 소스를 일반 push로 반영하고 Pages Source를 GitHub Actions로 지정합니다. `github-pages` 환경에는 `main` 브랜치를 설정합니다. 워크플로는 PR 검증과 수동 실행을 지원합니다.
4. 최종 배포 승인 뒤 저장소 변수 `PAGES_APPROVED`를 `true`로 설정하고 `main`에서 Deploy GitHub Pages를 수동 실행합니다. 검증·빌드·업로드 과정은 같은 base를 사용합니다.
5. 워크플로 성공, 실제 사이트 응답, 내부 링크와 주요 화면, RSS와 sitemap을 확인합니다.
6. 롤백은 직전 정상 소스를 되돌리는 새 커밋에서 검증한 뒤 수동 재배포합니다. 새 배포를 차단해야 하면 `PAGES_APPROVED`를 해제합니다. 이미 게시된 자료와 외부 캐시는 별도 대응이 필요합니다.

기존 사용자 사이트 저장소를 선택할 경우 전체 이력과 공개 권리, 기본 브랜치와 경로를 따로 검토하고 승인받은 계획을 적용합니다.

[Astro GitHub Pages 구성](https://docs.astro.build/en/guides/deploy/github/) · [GitHub Pages 게시 소스](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site) · [GitHub Actions 수동 실행](https://docs.github.com/en/actions/how-tos/manage-workflow-runs/manually-run-a-workflow)

