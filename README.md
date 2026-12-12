# 🥕 당근 Biz Sales Intel (GitHub Pages PWA 배포 패키지)

`https://www.daangn.com/kr/` 에 광고 중인 지역 업체를 탐색하고, 광고 노출 지면·집행 이력, 리뷰 및 댓글 감성 분석을 바탕으로 **B2B 광고 고객 유치 전략 및 영업 스크립트**를 생성하는 프로그레시브 웹 앱(PWA)입니다.

## 📁 패키지 파일 구조
```text
daangn-b2b-sales-pwa/
├── index.html          # 메인 대시보드 UI 및 PWA 등록 스크립트
├── app.js              # 검색/필터, 이력 관리, 감성 분석, AI/규칙 기반 영업 전략 엔진
├── manifest.json       # PWA 앱 매니페스트 (상대 경로 기반 GitHub Pages 호환)
├── sw.js               # 오프라인 캐싱을 지원하는 Service Worker
├── .nojekyll           # GitHub Pages 정적 파일 서빙 최적화
├── icons/
│   ├── icon-192.svg
│   └── icon-512.svg
└── README.md           # 배포 및 사용 가이드
```

## 🚀 GitHub Pages 3분 배포 방법
1. GitHub에서 새 저장소(Repository)를 생성합니다. (예: `daangn-sales-intel`)
2. 압축을 해제한 폴더 내 모든 파일(`index.html`, `app.js`, `manifest.json`, `sw.js`, `.nojekyll`, `icons/` 폴더)을 저장소 루트에 업로드(Push)합니다.
3. 저장소 상단 **Settings** → 왼쪽 메뉴 **Pages**로 이동합니다.
4. **Build and deployment** → Source를 `Deploy from a branch`로 선택하고, Branch를 `main` / `/(root)`로 설정 후 **Save**를 클릭합니다.
5. 약 1~2분 후 생성되는 `https://<사용자아이디>.github.io/<저장소이름>/` 주소로 접속하면 모바일/데스크톱에서 **앱 설치(PWA)** 및 오프라인 사용이 가능합니다.

## 💡 주요 기능 및 보안 안내
- **CORS 및 플랫폼 정책 준수**: 브라우저 보안 정책상 `daangn.com`의 실시간 외부 스크래핑은 차단되므로, 내장된 **로컬 샘플 DB**와 사용자가 실제 당근 화면에서 복사한 데이터를 붙여넣어 즉시 분석하는 **직접 입력 분석 모달**을 제공합니다.
- **오프라인 & API 선택 지원**: 우측 상단 `🔑 AI 설정`에서 Google Gemini API 키를 입력하면 실시간 AI 분석이 동작하며, 키가 없어도 내장 스마트 분석 엔진이 오프라인에서 완벽하게 작동합니다.
