# 플래닝펫 공식 다운로드 사이트 (`planning-pet-landing`)

[플래닝펫 (Planning Pet)](https://github.com/2026-2-software-system-design-11/planning-pet-app) 데스크톱 앱을 첫눈에 체험하고 바로 다운로드할 수 있는 공식 랜딩 페이지입니다.

- **라이브 주소 (Cloudflare Pages):** https://planningpet.pages.dev/
- **설치 파일 원본:** [planning-pet-app Releases](https://github.com/2026-2-software-system-design-11/planning-pet-app/releases)

## 주요 특징

- **웜 미니멀 데스크(Warm Minimal Desk) 디자인 동기화**: 앱의 최신 디자인 시스템(린넨·아이보리 페이퍼·보태니컬 세이지 그린·Pretendard)과 수채화 앱 아이콘을 그대로 반영했습니다.
- **첫 화면 인터랙티브 수채화 펫 & 자연어 빠른 추가 체험**: 실제 앱의 수채화 강아지(콩이)·고양이(나비)가 숨쉬고 커서를 따라보며, 자연어 빠른 추가(`내일 오후 3시 팀 회의`)와 할 일 체크로 Lv.2 수채화 왕관과 방 아이템을 즉시 체험할 수 있습니다.
- **OS 자동 감지 & 실시간 GitHub Releases 연동**: 방문자의 OS(macOS `.dmg` / Windows `.msi` / Linux·JAR)에 맞춰 메인 다운로드 버튼과 설치 가이드를 자동 구성합니다.
- **실제 데스크톱 앱 화면 5종**: 리디자인된 홈 대시보드, 주간 시간표 & 자동배치, 나의 방 & 수채화 꾸미기, 실천 통계, 반려동물 선택 화면을 탭으로 둘러볼 수 있습니다.
- **한/영 전환 (`KR / EN`)**, **움직임 줄이기(`prefers-reduced-motion`) 지원**, **첫 실행 보안 경고 10초 해결 가이드** 제공.

## 로컬 실행 & 배포

빌드 단계가 없는 순수 정적 사이트입니다.

```bash
# 로컬 미리보기
python3 -m http.server 8000

# Cloudflare Pages 배포
npx wrangler pages deploy . --project-name=planningpet --branch=main
```
