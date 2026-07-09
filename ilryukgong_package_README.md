# 일육공 160 분석 보고서 데이터 패키지

이 패키지는 메타로고스의 일육공 160 프로덕트 정보와 Google Play 리뷰 raw data 기반 VOC 분석을 웹 프로토타입에 넣기 좋게 정리한 자료입니다.

## 파일 구성

- `ilryukgong_report_backend_data.json`
  - 프로덕트 정보, 디자인 시스템, VOC 분석 요약, 카테고리별 원문, UX 기회요인, 페인포인트, 출처가 포함된 정적 백엔드 데이터입니다.

- `ilryukgong_report_data.ts`
  - React + TypeScript 프로젝트에서 바로 import할 수 있는 데이터 모듈입니다.

- `ilryukgong_antigravity_prompt.md`
  - Antigravity에 전달할 상세 제작 프롬프트입니다. 컴포넌트 구조, 디자인 시스템, 인터랙션, 설계 의도가 포함되어 있습니다.

- `metalogos_googleplay.csv`
  - 사용자가 제공한 Google Play 리뷰 원본 CSV입니다.

## 권장 사용 방식

1. Antigravity에서 Vite + React + TypeScript 프로젝트를 생성합니다.
2. `ilryukgong_report_data.ts`를 `src/data/` 폴더에 넣습니다.
3. `ilryukgong_antigravity_prompt.md`의 내용을 Antigravity에 전달합니다.
4. 화면의 수치와 텍스트는 데이터 파일에서 import하여 구성합니다.

## 주요 분석 기준

- 긍정 VOC: 별점 4~5점
- 부정 VOC: 별점 1~2점
- 중립/혼합 VOC: 별점 3점
- 부정 VOC 카테고리 분석: 별점과 무관하게 오류, 불편, 개선 요청, 신뢰 저하 표현이 명시된 리뷰 중 대표 문제 1개를 기준으로 분류

## 핵심 수치

- 전체 리뷰 수: 136건
- 평균 별점: 3.20점
- 긍정 VOC: 65건
- 부정 VOC: 51건
- 중립/혼합 VOC: 20건
- 문제성 VOC: 89건