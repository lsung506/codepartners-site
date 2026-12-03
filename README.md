# CodePartners 퍼블리싱 포트폴리오

코드파트너즈 웹사이트를 허가받아 정적 HTML, CSS, JavaScript로 재구현한 개인 포트폴리오입니다. 원본은 http://codepartners.co.kr/ 입니다.

## 실행과 배포

1. ZIP을 압축 해제합니다.
2. 폴더에서 `python -m http.server 8000`을 실행하고 http://localhost:8000/ 에 접속합니다.
3. GitHub Pages에서는 폴더 안의 파일을 저장소 루트에 올리고 Settings → Pages → Deploy from a branch에서 브랜치와 /(root)를 지정합니다.

로컬 파일의 경로는 저장소 하위 URL에서도 동작하도록 상대경로로 지정했습니다. 별도 빌드가 필요 없습니다.

## 구성과 동작

- 원본과 동일한 순서의 Home, History, Client, About, Works, Services, Story, Contact 섹션
- Groupware는 원본의 외부 링크
- 이미지, 글꼴, 아이콘, Company Profile PDF, 애니메이션 라이브러리 포함
- 메뉴 이동, 모바일 메뉴, 가로 스크롤 서비스, 스토리 캐러셀, 연락처 탭
- 견적문의는 입력 검증과 결과 안내를 제공하는 데모입니다. 정보를 서버에 전송하지 않습니다.
- 지도 탭에는 주소와 카카오맵 링크를 제공합니다.
