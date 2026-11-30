# 플래닝펫 공식 다운로드 사이트 (`planning-pet-landing`)

[플래닝펫 (Planning Pet)](https://github.com/2026-2-software-system-design-11/planning-pet-app) 데스크톱 앱을 첫눈에 체험하고 바로 다운로드할 수 있는 공식 랜딩 페이지입니다.

- **라이브 주소 (Cloudflare Pages):** https://planningpet.pages.dev/
- **설치 파일 원본:** [planning-pet-app Releases](https://github.com/2026-2-software-system-design-11/planning-pet-app/releases)

## 주요 특징

- **첫 화면 인터랙티브 펫 체험**: 강아지(콩이)·고양이(나비)를 선택해 할 일을 체크하면 경험치·포인트가 오르고 Lv.2 왕관과 방 아이템이 열립니다.
- **OS 자동 감지 & 실시간 GitHub Releases 연동**: 방문자의 OS(macOS `.dmg` / Windows `.msi` / Linux·JAR)에 맞춰 메인 다운로드 버튼과 설치 가이드를 자동 구성합니다.
- **실제 데스크톱 앱 화면 5종**: 홈, 주간 시간표 & 자동배치, 나의 방 & 꾸미기, 실천 통계, 반려동물 선택 화면을 탭으로 둘러볼 수 있습니다.
- **한/영 전환 (`KR / EN`)** 및 **첫 실행 보안 경고 10초 해결 가이드** 제공.

## 로컬 실행 & 배포

빌드 단계가 없는 순수 정적 사이트입니다.

```bash
# 로컬 미리보기
python3 -m http.server 8000

# Cloudflare Pages 배포
npx wrangler pages deploy . --project-name=planningpet --branch=main
```
