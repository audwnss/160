import { useState } from 'react';
import { ilryukgongReportData } from './data/ilryukgong_report_data';
import { Layout } from './components/Layout';
import { Section } from './components/Section';
import { KpiCard } from './components/KpiCard';
import { ProductInfoSection } from './components/ProductInfoSection';
import { MarketSection } from './components/MarketSection';
import { CompetitorTable } from './components/CompetitorTable';
import { DesignSystemSection } from './components/DesignSystemSection';
import { SentimentChart } from './components/SentimentChart';
import { RatingDistribution } from './components/RatingDistribution';
import { ProblemCategoryChart } from './components/ProblemCategoryChart';
import { VocQuoteAccordion } from './components/VocQuoteAccordion';
import { OpportunitySection } from './components/OpportunitySection';
import { PainPointSection } from './components/PainPointSection';
import { SourceList } from './components/SourceList';

export default function App() {
  const { metadata, voc_analysis } = ilryukgongReportData;

  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  return (
    <Layout>
      {/* 1. Hero / Executive Summary — Glassmorphic Overlay */}
      <section
        id="hero-summary"
        style={{
          padding: '60px 0 40px 0',
          background: 'rgba(255, 255, 255, 0.25)',
          backdropFilter: 'blur(16px)',
          WebkitBackdropFilter: 'blur(16px)',
          borderBottom: '1px solid rgba(255, 255, 255, 0.25)',
        }}
      >
        <div className="container">
          <div style={{ marginBottom: '40px' }}>
            <h1 className="display-text" style={{ marginBottom: '12px', fontSize: '38px', lineHeight: '48px' }}>
              {metadata.title}
            </h1>
            <p className="body-text" style={{ fontSize: '18px', lineHeight: '28px', color: 'var(--color-ink)', opacity: 0.9, maxWidth: '900px' }}>
              공모주 투자 자동화 서비스의 제품 구조, 시장성, 사용자 리뷰 기반 UX 기회요인 분석
            </p>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
              gap: '24px',
              marginBottom: '40px',
            }}
          >
            <KpiCard
              label="전체 리뷰 수"
              value={`${metadata.review_total_count}건`}
              description="도출된 구글 플레이 기준 총 리뷰 건수"
              tone="primary"
            />
            <KpiCard
              label="평균 별점"
              value={`${voc_analysis.review_summary.average_rating.toFixed(2)}점`}
              description="1점과 5점이 공존하는 양극화 구조"
              tone="primary"
            />
            <KpiCard
              label="긍정 VOC"
              value={`${voc_analysis.sentiment_counts.find(item => item.label.includes('긍정'))?.count || 0}건`}
              description="별점 4점 내지 5점 영역에 분포된 사용자 경험"
              tone="primary"
            />
            <KpiCard
              label="문제성 VOC"
              value={`${voc_analysis.problem_voc_total}건`}
              description="불편, 오류, 신뢰 저하가 식별된 핵심 리뷰"
              tone="primary"
            />
          </div>

          <div
            className="card"
            style={{
              borderLeft: '6px solid var(--color-primary)',
              padding: '24px',
            }}
          >
            <h3 className="h3-text" style={{ marginBottom: '12px', color: 'var(--color-primary)', fontSize: '16px', fontWeight: 800 }}>
              핵심 요약 리포트
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              <p className="body-text" style={{ color: 'var(--color-text)', fontSize: '14.5px', lineHeight: '22px', fontWeight: 600 }}>
                일육공은 공모주 매력지수, 실시간 경쟁률, 투자노트, 투자일임 자동화를 결합한 서비스다.
              </p>
              <p className="body-text" style={{ color: 'var(--color-text)', fontSize: '14.5px', lineHeight: '22px', fontWeight: 600 }}>
                VOC 기준 핵심 개선 영역은 앱 안정성, 온보딩·계좌연동, 투자노트 신뢰성이다.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 2. 프로덕트 정보 */}
      <Section
        id="product-info"
        eyebrow="PRODUCT STRUCTURE"
        title="일육공 서비스 구조 분석"
        description="서비스 출시 이력, 주요 핵심 기능 구성 및 대상 타겟층에 대한 제품 프로덕트 정리"
      >
        <ProductInfoSection />
      </Section>

      <div className="container"><hr className="section-divider" /></div>

      {/* 3. 시장성 및 유사 프로덕트 */}
      <Section
        id="marketability"
        eyebrow="MARKET & COMPETITORS"
        title="시장 요건 및 타 프로덕트 비교"
        description="공모 청약 시장성 분석과 유사 서비스군 분석을 통한 차별 성과 요소 파악"
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: '48px' }}>
          <MarketSection />
          <CompetitorTable />
        </div>
      </Section>

      <div className="container"><hr className="section-divider" /></div>

      {/* 4. 디자인 시스템 분석 */}
      <Section
        id="design-system"
        eyebrow="REPORT DESIGN SYSTEM"
        title="보고서 제안 디자인 시스템"
        description="가독성과 데이터 신뢰성을 극대화하기 위해 설계된 보고서 전용 테마와 디자인 가이드라인"
      >
        <DesignSystemSection />
      </Section>

      <div className="container"><hr className="section-divider" /></div>

      {/* 5. VOC Overview */}
      <Section
        id="voc-overview"
        eyebrow="VOC INDEX"
        title="VOC 원문 데이터 총평 및 분류 기준"
        description="리뷰 별점 분포 및 긍정/부정/중립 감성 지수 분석에 따른 통계 정보"
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '24px' }}>
            <RatingDistribution />
            <SentimentChart />
          </div>

          <div
            className="card"
            style={{
              padding: '20px 24px',
            }}
          >
            <h4 className="caption-text" style={{ fontWeight: 800, color: 'var(--color-ink)', textTransform: 'uppercase', marginBottom: '12px', fontSize: '13px' }}>
              감성 및 분류 카테고리 적용 기준
            </h4>
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                gap: '20px',
              }}
            >
              <div>
                <span style={{ fontWeight: 700, fontSize: '11px', textTransform: 'uppercase', letterSpacing: '0.06em', color: 'var(--color-primary)', display: 'block', marginBottom: '4px' }}>
                  긍정 VOC
                </span>
                <p className="caption-text" style={{ color: 'var(--color-subtext)', lineHeight: '18px' }}>
                  별점 4점에서 5점 사이의 만족 리뷰
                </p>
              </div>
              <div>
                <span style={{ fontWeight: 700, fontSize: '11px', textTransform: 'uppercase', letterSpacing: '0.06em', color: 'var(--color-primary)', display: 'block', marginBottom: '4px' }}>
                  부정 VOC
                </span>
                <p className="caption-text" style={{ color: 'var(--color-subtext)', lineHeight: '18px' }}>
                  별점 1점에서 2점 사이의 오류·불편 리뷰
                </p>
              </div>
              <div>
                <span style={{ fontWeight: 700, fontSize: '11px', textTransform: 'uppercase', letterSpacing: '0.06em', color: 'var(--color-primary)', display: 'block', marginBottom: '4px' }}>
                  중립/혼합 VOC
                </span>
                <p className="caption-text" style={{ color: 'var(--color-subtext)', lineHeight: '18px' }}>
                  별점 3점 리뷰 또는 건의 형태
                </p>
              </div>
              <div>
                <span style={{ fontWeight: 700, fontSize: '11px', textTransform: 'uppercase', letterSpacing: '0.06em', color: 'var(--color-primary)', display: 'block', marginBottom: '4px' }}>
                  카테고리 분석 기준
                </span>
                <p className="caption-text" style={{ color: 'var(--color-subtext)', lineHeight: '18px' }}>
                  {voc_analysis.sentiment_rule.note}
                </p>
              </div>
            </div>
          </div>
        </div>
      </Section>

      <div className="container"><hr className="section-divider" /></div>

      {/* 6. 부정 VOC 대분류 분석 */}
      <Section
        id="voc-deep-dive"
        eyebrow="VOC DEEP DIVE"
        title="부정 및 요구 개선 VOC 카테고리 상세"
        description="전체 89건의 문제성 VOC 분석을 토대로 산출한 세부 원인 점유율 및 항목별 설명 요약"
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
          
          <ProblemCategoryChart onSelectCategory={setSelectedCategory} />
          
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
              gap: '24px',
            }}
          >
            {voc_analysis.problem_categories.map((category) => (
              <div
                key={category.name}
                className="card"
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '16px',
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
                  <h4 className="h3-text" style={{ fontSize: '16px', color: 'var(--color-ink)', fontWeight: 800 }}>
                    {category.name}
                  </h4>
                  <span className="caption-text" style={{ fontWeight: 700, color: 'var(--color-primary)' }}>
                    {category.count}건 ({category.percentage_of_problem_voc}%)
                  </span>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                  <div>
                    <span style={{ display: 'block', marginBottom: '4px', fontWeight: 700, fontSize: '11px', textTransform: 'uppercase', letterSpacing: '0.06em', color: 'var(--color-subtext)' }}>
                      핵심 문제 요약
                    </span>
                    <p className="body-text" style={{ fontSize: '13.5px', lineHeight: '20px' }}>
                      {category.summary}
                    </p>
                  </div>

                  <div>
                    <span style={{ display: 'block', marginBottom: '4px', fontWeight: 700, fontSize: '11px', textTransform: 'uppercase', letterSpacing: '0.06em', color: 'var(--color-primary)' }}>
                      UX 리서치 해석
                    </span>
                    <p className="body-text" style={{ fontSize: '13.5px', lineHeight: '20px', color: 'var(--color-text)' }}>
                      {category.ux_implication}
                    </p>
                  </div>

                  <div>
                    <span style={{ display: 'block', marginBottom: '4px', fontWeight: 700, fontSize: '11px', textTransform: 'uppercase', letterSpacing: '0.06em', color: 'var(--color-primary)' }}>
                      권장 개선 방향
                    </span>
                    <ul style={{ paddingLeft: '18px', margin: 0 }}>
                      {category.recommended_direction.map((dir, idx) => (
                        <li key={idx} className="body-text" style={{ fontSize: '13px', lineHeight: '18px', marginBottom: '2px' }}>
                          {dir}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>
      </Section>

      <div className="container"><hr className="section-divider" /></div>

      {/* 7. 카테고리별 VOC 원문 */}
      <Section
        id="voc-quotes-section"
        eyebrow="VOC QUOTES"
        title="유형별 사용자 리뷰 원문 아카이브"
        description="실제 구글 플레이 사용자가 응답한 문제적 리뷰를 카테고리별 검색 필터를 활용해 확인"
      >
        <VocQuoteAccordion
          selectedCategory={selectedCategory}
          onCategoryChange={setSelectedCategory}
        />
      </Section>

      <div className="container"><hr className="section-divider" /></div>

      {/* 8. UX 기회요인 & 페인포인트 */}
      <Section
        id="ux-opportunities"
        eyebrow="UX IMPROVEMENTS"
        title="UX 개선 기회 및 주요 페인포인트 정리"
        description="실제 고객들의 정성 리뷰 총론을 기반으로 도출된 개선 요건의 리스트"
      >
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '32px', alignItems: 'start' }}>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            <h3 className="h3-text" style={{ borderLeft: '4px solid var(--color-primary)', paddingLeft: '12px' }}>
              우선순위별 UX 기회요인
            </h3>
            <OpportunitySection />
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            <h3 className="h3-text" style={{ borderLeft: '4px solid var(--color-primary)', paddingLeft: '12px' }}>
              사용자 페인포인트 종합
            </h3>
            <PainPointSection />
          </div>

        </div>
      </Section>

      <div className="container"><hr className="section-divider" /></div>

      {/* 9. 출처 / Appendix */}
      <Section
        id="sources"
        eyebrow="APPENDIX"
        title="각종 원문 출처 및 수집 목록"
        description="본 조사 보고서 제작에 활용된 기사, 공식 도메인 및 다운로드 대상 사이트의 정보 모음"
      >
        <SourceList />
      </Section>

    </Layout>
  );
}
