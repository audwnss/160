import React from 'react';
import { ilryukgongReportData } from '../data/ilryukgong_report_data';

type ProblemCategoryChartProps = {
  onSelectCategory: (categoryName: string) => void;
};

export const ProblemCategoryChart: React.FC<ProblemCategoryChartProps> = ({ onSelectCategory }) => {
  const { problem_categories } = ilryukgongReportData.voc_analysis;

  const maxCount = Math.max(...problem_categories.map((c) => c.count));

  const handleBarClick = (categoryName: string) => {
    onSelectCategory(categoryName);
    const element = document.getElementById('voc-quotes');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="card" style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h4 className="h3-text" style={{ fontSize: '16px' }}>문제성 VOC 유형별 집계</h4>
        <span style={{ color: 'var(--color-subtext)', fontWeight: 600, fontSize: '11px', letterSpacing: '0.03em' }}>
          클릭 시 해당 원문으로 이동
        </span>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
        {problem_categories.map((category, idx) => {
          const widthPercentage = maxCount > 0 ? (category.count / maxCount) * 100 : 0;
          const isTop3 = idx < 3;

          return (
            <div
              key={category.name}
              onClick={() => handleBarClick(category.name)}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '14px',
                cursor: 'pointer',
                padding: '6px 8px',
                borderRadius: '6px',
                transition: 'background-color 0.18s ease',
              }}
              onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = 'var(--color-surface-muted)')}
              onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = 'transparent')}
            >
              {/* Rank indicator (using var(--color-primary) or ink tone, no red) */}
              <span
                style={{
                  width: '18px',
                  flexShrink: 0,
                  fontWeight: 800,
                  fontSize: '11px',
                  color: isTop3 ? 'var(--color-primary)' : 'var(--color-subtext)',
                  textAlign: 'center',
                }}
              >
                {idx + 1}
              </span>

              {/* Category label */}
              <div
                style={{
                  width: '170px',
                  fontWeight: isTop3 ? 700 : 500,
                  fontSize: '13px',
                  color: isTop3 ? 'var(--color-ink)' : 'var(--color-subtext)',
                  whiteSpace: 'nowrap',
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                  flexShrink: 0,
                }}
              >
                {category.name}
              </div>

              {/* Bar (Using var(--color-primary) or light navy border color) */}
              <div
                style={{
                  flexGrow: 1,
                  height: '10px',
                  backgroundColor: 'rgba(18, 60, 105, 0.05)',
                  borderRadius: '5px',
                  overflow: 'hidden',
                }}
              >
                <div
                  style={{
                    height: '100%',
                    backgroundColor: isTop3 ? 'var(--color-primary)' : 'rgba(18, 60, 105, 0.25)',
                    width: `${widthPercentage}%`,
                    borderRadius: '5px',
                    transition: 'width 0.6s cubic-bezier(0.16, 1, 0.3, 1)',
                  }}
                />
              </div>

              {/* Count */}
              <div style={{ width: '72px', textAlign: 'right', display: 'flex', alignItems: 'baseline', justifyContent: 'flex-end', gap: '3px', flexShrink: 0 }}>
                <span style={{ fontWeight: 700, fontSize: '14px', color: 'var(--color-primary)' }}>
                  {category.count}건
                </span>
                <span style={{ fontSize: '10px', color: 'var(--color-subtext)' }}>
                  ({category.percentage_of_problem_voc}%)
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
