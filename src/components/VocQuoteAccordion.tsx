import React, { useState } from 'react';
import { ilryukgongReportData } from '../data/ilryukgong_report_data';
import { FilterTabs } from './FilterTabs';
import { DataBadge } from './DataBadge';

type VocQuoteAccordionProps = {
  selectedCategory: string;
  onCategoryChange: (category: string) => void;
};

export const VocQuoteAccordion: React.FC<VocQuoteAccordionProps> = ({
  selectedCategory,
  onCategoryChange,
}) => {
  const { reviews, problem_categories } = ilryukgongReportData.voc_analysis;

  const [searchQuery, setSearchQuery] = useState('');
  const [ratingFilter, setRatingFilter] = useState<number | null>(null);
  const [expandedQuotes, setExpandedQuotes] = useState<Set<number>>(new Set());

  const categoriesList = problem_categories.map((c) => ({
    key: c.name,
    label: c.name,
    count: reviews.filter((r) => r.primary_problem_category === c.name).length,
  }));

  const tabs = [
    { key: 'all', label: '전체 문제성 리뷰', count: reviews.filter((r) => r.is_included_in_problem_voc_category_analysis).length },
    ...categoriesList,
  ];

  const toggleExpand = (id: number) => {
    const next = new Set(expandedQuotes);
    if (next.has(id)) {
      next.delete(id);
    } else {
      next.add(id);
    }
    setExpandedQuotes(next);
  };

  const filteredReviews = reviews.filter((rev) => {
    if (selectedCategory !== 'all' && rev.primary_problem_category !== selectedCategory) {
      return false;
    }
    if (searchQuery.trim() !== '') {
      if (!rev.review.toLowerCase().includes(searchQuery.toLowerCase())) {
        return false;
      }
    }
    if (ratingFilter !== null && rev.rating !== ratingFilter) {
      return false;
    }
    if (selectedCategory === 'all' && !rev.is_included_in_problem_voc_category_analysis) {
      return false;
    }
    return true;
  });

  return (
    <div id="voc-quotes" style={{ scrollMarginTop: '80px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
      
      <FilterTabs tabs={tabs} activeTab={selectedCategory} onChange={onCategoryChange} />

      <div 
        className="card"
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: '16px',
          alignItems: 'center',
          padding: '18px 24px',
          borderRadius: '12px',
        }}
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
          <label className="caption-text" style={{ fontWeight: 700, color: 'var(--color-ink)' }}>리뷰 검색 검색어</label>
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="단어 또는 문구 검색 (예: 로그인, 비밀번호, 무한로딩...)"
            style={{
              padding: '10px 14px',
              borderRadius: '8px',
              border: '1px solid var(--color-border)',
              fontSize: '14px',
              fontFamily: 'inherit',
              width: '100%',
              backgroundColor: 'rgba(255, 255, 255, 0.4)',
              color: 'var(--color-text)',
              outline: 'none',
              transition: 'border-color 0.2s',
            }}
            onFocus={(e) => (e.target.style.borderColor = 'var(--color-primary)')}
            onBlur={(e) => (e.target.style.borderColor = 'var(--color-border)')}
          />
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
          <label className="caption-text" style={{ fontWeight: 700, color: 'var(--color-ink)' }}>별점 필터</label>
          <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
            <button
              onClick={() => setRatingFilter(null)}
              style={{
                padding: '8px 12px',
                borderRadius: '6px',
                border: '1px solid var(--color-border)',
                backgroundColor: ratingFilter === null ? 'var(--color-primary)' : 'rgba(255, 255, 255, 0.4)',
                color: ratingFilter === null ? 'white' : 'var(--color-text)',
                cursor: 'pointer',
                fontSize: '12.5px',
                fontWeight: 600,
                transition: 'all 0.2s ease',
              }}
            >
              전체
            </button>
            {[1, 2, 3, 4, 5].map((stars) => (
              <button
                key={stars}
                onClick={() => setRatingFilter(stars)}
                style={{
                  padding: '8px 12px',
                  borderRadius: '6px',
                  border: '1px solid var(--color-border)',
                  backgroundColor: ratingFilter === stars ? 'var(--color-primary)' : 'rgba(255, 255, 255, 0.4)',
                  color: ratingFilter === stars ? 'white' : 'var(--color-text)',
                  cursor: 'pointer',
                  fontSize: '12.5px',
                  fontWeight: 600,
                  display: 'flex',
                  alignItems: 'center',
                  gap: '4px',
                  transition: 'all 0.2s ease',
                }}
              >
                {stars}★
              </button>
            ))}
          </div>
        </div>
      </div>

      {filteredReviews.length === 0 ? (
        <div 
          className="card" 
          style={{ 
            padding: '48px', 
            textAlign: 'center', 
            color: 'var(--color-subtext)',
            fontSize: '14.5px',
          }}
        >
          필터링 조건과 일치하는 리뷰가 없습니다.
        </div>
      ) : (
        <div 
          style={{ 
            display: 'grid', 
            gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))', 
            gap: '20px' 
          }}
        >
          {filteredReviews.map((rev) => {
            const isExpanded = expandedQuotes.has(rev.id);
            const reviewText = rev.review;
            const needsTruncation = reviewText.length > 120;
            const displayedText = (needsTruncation && !isExpanded) 
              ? `${reviewText.slice(0, 110)}...` 
              : reviewText;

            return (
              <div 
                key={rev.id}
                className="card"
                style={{
                  padding: '20px',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '14px',
                  height: 'fit-content'
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <span className="body-text" style={{ fontWeight: 700, color: 'var(--color-ink)' }}>
                      {rev.author}
                    </span>
                    <span style={{ display: 'flex', gap: '1.5px' }}>
                      {Array.from({ length: 5 }).map((_, i) => {
                        const filled = i < rev.rating;
                        return (
                          <span 
                            key={i} 
                            style={{ 
                              color: filled ? 'var(--color-primary)' : 'rgba(18, 60, 105, 0.15)',
                              fontSize: '11px'
                            }}
                          >
                            ★
                          </span>
                        );
                      })}
                    </span>
                  </div>
                  <div>
                    {rev.primary_problem_category && (
                      <DataBadge 
                        label={rev.primary_problem_category} 
                        tone="primary" 
                        style={{ fontSize: '10px' }}
                      />
                    )}
                  </div>
                </div>

                <p 
                  className="body-text" 
                  style={{ 
                    fontSize: '14px', 
                    lineHeight: '22px', 
                    color: 'var(--color-text)',
                    whiteSpace: 'pre-line' 
                  }}
                >
                  {displayedText}
                </p>

                {needsTruncation && (
                  <button
                    onClick={() => toggleExpand(rev.id)}
                    style={{
                      border: 'none',
                      background: 'none',
                      color: 'var(--color-primary)',
                      fontWeight: 700,
                      fontSize: '12.5px',
                      cursor: 'pointer',
                      textAlign: 'left',
                      padding: 0,
                      alignSelf: 'flex-start',
                    }}
                  >
                    {isExpanded ? '접기' : '전체 보기'}
                  </button>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
