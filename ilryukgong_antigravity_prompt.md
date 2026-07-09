# Antigravity 전달용 프롬프트: 일육공 160 프로덕트 및 VOC 분석 보고서 웹 프로토타입

## 작업 목표

React 기반의 가벼운 단일 페이지 웹 앱을 만들어줘. 이 웹 앱은 메타로고스의 공모주 투자 서비스 `일육공 160`에 대한 프로덕트 정보와 Google Play 리뷰 VOC 분석 데이터를 시각적으로 보여주는 분석 보고서 형태여야 한다.

백엔드는 실제 서버를 만들지 말고, `src/data/ilryukgong_report_data.ts` 또는 `src/data/ilryukgong_report_backend_data.json`을 정적 데이터 소스처럼 사용해줘. 모든 숫자, 카테고리, VOC 원문, 프로덕트 정보, 출처, 디자인 토큰은 이 데이터 파일에서 불러오도록 설계해줘. 하드코딩은 섹션 제목과 UI 라벨 정도만 허용해줘.

응답과 화면 내 모든 텍스트는 한국어로 작성하고, 이모지는 사용하지 마.

---

## 권장 기술 스택

- Vite
- React
- TypeScript
- CSS Modules 또는 일반 CSS
- 외부 차트 라이브러리는 사용하지 않아도 됨. 가볍게 구현하기 위해 CSS 기반 막대 차트와 카드형 수치 시각화를 우선 사용해줘.
- 폰트는 `Pretendard, Noto Sans KR, Apple SD Gothic Neo, system-ui, sans-serif` 순서로 적용해줘.

---

## 프로젝트 구조

아래 구조로 만들어줘.

```text
src/
  main.tsx
  App.tsx
  data/
    ilryukgong_report_data.ts
  styles/
    tokens.css
    global.css
  components/
    Layout.tsx
    Header.tsx
    Section.tsx
    KpiCard.tsx
    ProductInfoSection.tsx
    MarketSection.tsx
    DesignSystemSection.tsx
    SentimentChart.tsx
    RatingDistribution.tsx
    ProblemCategoryChart.tsx
    VocQuoteAccordion.tsx
    OpportunitySection.tsx
    PainPointSection.tsx
    CompetitorTable.tsx
    SourceList.tsx
    FilterTabs.tsx
    DataBadge.tsx
```

---

## 전체 페이지 정보구조

### 1. Hero / Executive Summary

첫 화면은 분석 보고서 표지처럼 구성해줘.

포함 내용:

- 제목: `일육공 160 프로덕트 및 VOC 분석 보고서`
- 서브타이틀: `공모주 투자 자동화 서비스의 제품 구조, 시장성, 사용자 리뷰 기반 UX 기회요인 분석`
- 주요 KPI 카드 4개:
  - 전체 리뷰 수: 136건
  - 평균 별점: 3.20점
  - 긍정 VOC: 65건
  - 문제성 VOC: 89건
- 우측 또는 하단에 짧은 요약 문장:
  - `일육공은 공모주 매력지수, 실시간 경쟁률, 투자노트, 투자일임 자동화를 결합한 서비스다.`
  - `VOC 기준 핵심 개선 영역은 앱 안정성, 온보딩·계좌연동, 투자노트 신뢰성이다.`

### 2. 프로덕트 정보

`product_info` 데이터를 기반으로 다음 하위 블록을 만들어줘.

- 앱 출시 시점
- 서비스 기능
- 메인 타겟층
- 시장성
- 관련 기사
- 관련·유사 기능 프로덕트

각 블록은 카드 또는 타임라인 형태로 보여줘.

### 3. 디자인 시스템 분석

`design_system_for_report` 데이터를 기반으로 보여줘.

주의: 이 디자인 시스템은 공식 디자인 시스템이 아니라 분석 보고서용 제안 디자인 시스템이라는 안내 문구를 상단에 넣어줘.

포함 내용:

- 디자인 키워드
- 컬러 토큰 팔레트
- 폰트 스택
- 타이포그래피 스케일
- 주요 컴포넌트 스타일

### 4. VOC Overview

`voc_analysis.review_summary`, `sentiment_counts`, `rating_distribution`을 기반으로 구성해줘.

구성:

- 별점 분포 막대 차트
- 긍정/부정/중립 VOC 비교 막대 차트
- 분류 기준 카드

분류 기준은 반드시 화면에 노출해줘.

- 긍정: 별점 4~5점
- 부정: 별점 1~2점
- 중립/혼합: 별점 3점
- 카테고리 분석은 별점과 무관하게 오류, 불편, 개선 요청, 신뢰 저하 표현이 있는 리뷰를 대표 문제 1개 기준으로 분류

### 5. 부정 VOC 대분류 분석

`voc_analysis.problem_categories` 데이터를 사용해줘.

구성:

- 카테고리별 건수 막대 차트
- 카테고리 카드 그리드
- 각 카드에는 다음 항목 표시:
  - 카테고리명
  - 건수
  - 문제성 VOC 내 비중
  - 핵심 문제 요약
  - UX 해석
  - 권장 개선 방향

카테고리 순서는 count가 높은 순서로 유지해줘.

### 6. 카테고리별 VOC 원문

`voc_analysis.problem_categories[].representative_quotes` 데이터를 사용해줘.

구성:

- 카테고리 탭 또는 아코디언
- 각 원문에는 별점, 작성자, 리뷰 원문 표시
- 긴 리뷰는 처음에는 2~3줄만 보이고 `전체 보기` 버튼으로 펼칠 수 있게 해줘.
- 검색 입력창을 추가해서 리뷰 원문에 포함된 단어로 필터링할 수 있게 해줘.

### 7. UX 기회요인

`voc_analysis.ux_opportunities` 데이터를 사용해줘.

구성:

- P0, P1, P2 우선순위 배지
- 카드형 리스트
- 각 카드에는 title, description 표시
- P0 항목은 시각적으로 가장 강조해줘.

### 8. 페인포인트

`voc_analysis.pain_points` 데이터를 사용해줘.

구성:

- 문제 제목과 설명을 번호형 리스트 또는 카드형 리스트로 표시
- 각 페인포인트가 어떤 VOC 카테고리와 연결되는지 작은 보조 라벨로 보여줘도 좋음

### 9. 출처 / Appendix

`sources` 데이터를 사용해 관련 기사와 공식 페이지 링크를 표 형태로 보여줘.

표 컬럼:

- 출처명
- 설명 또는 label
- URL

---

## 디자인 시스템 상세 요구사항

### 컬러

CSS 변수로 아래 토큰을 `tokens.css`에 정의해줘.

```css
:root {
  --color-bg: #F6F8FB;
  --color-surface: #FFFFFF;
  --color-surface-muted: #EEF3F8;
  --color-ink: #0B1220;
  --color-text: #111827;
  --color-subtext: #4B5563;
  --color-primary: #123C69;
  --color-primary-soft: #DCEBFA;
  --color-accent: #00A870;
  --color-accent-soft: #DDF7EA;
  --color-positive: #16A34A;
  --color-negative: #DC2626;
  --color-mixed: #F59E0B;
  --color-border: #E5E7EB;
  --color-divider: #D8DEE8;
}
```

색상 사용 의도:

- primary: 신뢰감 있는 금융 리포트 톤
- accent: 성장, 수익, 긍정 신호
- negative: 오류, 부정 VOC, 위험 신호
- mixed: 중립·혼합 VOC
- surface: 카드형 보고서 배경

### 폰트

```css
body {
  font-family: Pretendard, 'Noto Sans KR', 'Apple SD Gothic Neo', system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
}
```

### 레이아웃

- 최대 너비: 1180px
- 좌우 여백: 데스크톱 32px, 태블릿 24px, 모바일 18px
- 섹션 간격: 72px
- 카드 radius: 18px
- 카드 padding: 24px
- 카드 border: 1px solid var(--color-border)
- 카드 shadow: 0 16px 40px rgba(15, 23, 42, 0.06)

### 타이포그래피

- Display: 40px / 52px / 800
- H1: 32px / 42px / 800
- H2: 26px / 36px / 700
- H3: 20px / 30px / 700
- Body: 15px / 24px / 400
- Caption: 12px / 18px / 500

### 컴포넌트 톤

- 금융 서비스 분석 보고서처럼 차분하고 신뢰감 있게 구성
- 과도한 그래픽보다 데이터 위계와 가독성을 우선
- 카드, 표, 막대 차트, 아코디언 중심
- 모든 데이터 시각화는 수치와 라벨을 함께 보여줘야 함

---

## 컴포넌트별 상세 설계

### `KpiCard`

Props:

```ts
type KpiCardProps = {
  label: string;
  value: string | number;
  description?: string;
  tone?: 'primary' | 'positive' | 'negative' | 'mixed';
};
```

기획 의도:

- 보고서 첫 화면에서 핵심 숫자를 빠르게 이해시키는 역할
- value는 크게, description은 작게 표시

### `Section`

Props:

```ts
type SectionProps = {
  id: string;
  eyebrow?: string;
  title: string;
  description?: string;
  children: React.ReactNode;
};
```

기획 의도:

- 모든 섹션의 제목 위계를 통일
- 보고서형 페이지의 스캔 가능성 개선

### `SentimentChart`

데이터:

```ts
voc_analysis.sentiment_counts
```

기획 의도:

- 긍정/부정/중립 VOC의 양적 비교를 즉시 파악
- 막대 끝에 건수와 퍼센트 표시

### `RatingDistribution`

데이터:

```ts
voc_analysis.review_summary.rating_distribution
```

기획 의도:

- 별점 기반 분포를 보여줘 데이터의 전체 톤을 설명
- 1점과 5점이 동시에 많은 양극화 구조를 보여줄 수 있어야 함

### `ProblemCategoryChart`

데이터:

```ts
voc_analysis.problem_categories
```

기획 의도:

- 어떤 문제가 가장 큰 비중을 차지하는지 보여줌
- 상위 3개 카테고리를 시각적으로 강조

### `VocQuoteAccordion`

데이터:

```ts
voc_analysis.problem_categories[].representative_quotes
voc_analysis.reviews
```

기획 의도:

- 정량 분석 뒤에 실제 원문 근거를 연결
- UX 리서치 보고서처럼 카테고리별 대표 VOC를 확인 가능하게 함

기능:

- 카테고리별 펼치기/접기
- 검색어 필터
- 별점 필터는 선택사항

### `OpportunitySection`

데이터:

```ts
voc_analysis.ux_opportunities
```

기획 의도:

- 분석 결과를 실제 UX 개선 방향으로 연결
- P0, P1, P2 우선순위가 명확히 보이도록 함

### `PainPointSection`

데이터:

```ts
voc_analysis.pain_points
```

기획 의도:

- 사용자가 겪는 핵심 고통을 제품 관점의 문제 문장으로 재구성
- 포트폴리오나 내부 발표에서 바로 읽히는 텍스트 위계를 제공

### `SourceList`

데이터:

```ts
sources
```

기획 의도:

- 프로덕트 정보와 기사 기반 내용의 출처를 명확히 표시
- 보고서의 신뢰성을 높임

---

## 인터랙션 요구사항

- 상단에 sticky navigation을 만들어 섹션 이동 가능하게 해줘.
- 모바일에서는 navigation을 가로 스크롤 pill 메뉴로 바꿔줘.
- VOC 원문은 검색 가능해야 해.
- 카테고리 차트의 막대를 클릭하면 해당 카테고리 VOC 원문 섹션으로 이동하게 해줘.
- 긴 원문은 기본 접힘 상태로 보여주고 확장 가능하게 해줘.
- 모든 링크는 새 탭으로 열리게 해줘.

---

## 반응형 요구사항

- 데스크톱: 2~3열 카드 그리드 사용
- 태블릿: 2열 카드 그리드
- 모바일: 1열 카드 그리드
- 표는 모바일에서 가로 스크롤 처리
- Hero 영역은 모바일에서 텍스트와 KPI 카드가 세로로 쌓이게 구성

---

## 데이터 사용 방식

`src/data/ilryukgong_report_data.ts`에 아래처럼 데이터를 넣고 사용해줘.

```ts
import { ilryukgongReportData } from './data/ilryukgong_report_data';
```

혹은 JSON을 직접 import해도 된다.

주의:

- 숫자와 텍스트는 데이터 파일에서 읽어오기
- 카테고리명과 건수는 하드코딩하지 않기
- 대표 VOC 원문은 데이터의 `representative_quotes`와 `reviews`를 기반으로 표시하기
- 출처 URL은 `sources`에서 가져오기

---

## 완성 기준

완성된 결과물은 다음을 만족해야 한다.

1. 첫 화면에서 제품과 분석 목적이 명확히 보인다.
2. 프로덕트 정보와 VOC 분석이 분리되어 있으면서도 하나의 보고서 흐름으로 연결된다.
3. 긍정/부정 VOC 기준과 부정 VOC 카테고리 기준이 화면에 명확히 표시된다.
4. 카테고리별 VOC 원문을 실제 리뷰 기반으로 확인할 수 있다.
5. UX 기회요인과 페인포인트가 분석 결과와 자연스럽게 연결된다.
6. 디자인은 금융 리포트처럼 신뢰감 있고, 포트폴리오에 넣어도 어색하지 않을 정도로 정돈되어야 한다.
7. 이모지는 사용하지 않는다.