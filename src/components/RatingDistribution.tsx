import React from 'react';
import { ilryukgongReportData } from '../data/ilryukgong_report_data';

export const RatingDistribution: React.FC = () => {
  const { review_summary } = ilryukgongReportData.voc_analysis;
  const { average_rating, rating_distribution } = review_summary;

  const reversedDistribution = [...rating_distribution].reverse();
  const maxCount = Math.max(...rating_distribution.map((item) => item.count));

  // Monochromatic navy scales for rating bars
  const getBarColor = (rating: number): string => {
    if (rating >= 4) return 'var(--color-primary)';
    if (rating === 3) return 'rgba(18, 60, 105, 0.6)';
    return 'rgba(18, 60, 105, 0.3)';
  };

  return (
    <div className="card" style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
      <h4 className="h3-text" style={{ fontSize: '16px', marginBottom: '0' }}>리뷰 별점 분포</h4>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '24px', alignItems: 'center' }}>

        {/* Score Summary */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '16px 8px',
            borderRight: '1px solid var(--color-divider)',
            textAlign: 'center',
          }}
        >
          <div
            style={{
              fontSize: '52px',
              fontWeight: 800,
              color: 'var(--color-ink)',
              lineHeight: '58px',
              letterSpacing: '-0.03em',
            }}
          >
            {average_rating.toFixed(2)}
          </div>

          {/* Simple dot indicator in navy color */}
          <div style={{ display: 'flex', gap: '3px', margin: '8px 0 10px 0' }}>
            {[1, 2, 3, 4, 5].map((star) => {
              const filled = star <= Math.round(average_rating);
              return (
                <div
                  key={star}
                  style={{
                    width: '8px',
                    height: '8px',
                    borderRadius: '50%',
                    backgroundColor: filled ? 'var(--color-primary)' : 'rgba(18, 60, 105, 0.15)',
                  }}
                />
              );
            })}
          </div>

          <div style={{ color: 'var(--color-subtext)', fontSize: '11.5px', lineHeight: '17px' }}>
            전체 {review_summary.total_reviews}건 기준
            <br />
            중앙값 {review_summary.median_rating}점
          </div>
        </div>

        {/* Rating Bars */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '9px' }}>
          {reversedDistribution.map((item) => {
            const widthPercentage = maxCount > 0 ? (item.count / maxCount) * 100 : 0;
            const barColor = getBarColor(item.rating);
            return (
              <div key={item.rating} style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <span
                  style={{
                    fontWeight: 700,
                    color: 'var(--color-subtext)',
                    fontSize: '11.5px',
                    width: '28px',
                    textAlign: 'right',
                    flexShrink: 0,
                  }}
                >
                  {item.rating}점
                </span>

                <div
                  style={{
                    flexGrow: 1,
                    height: '7px',
                    backgroundColor: 'rgba(18, 60, 105, 0.08)',
                    borderRadius: '4px',
                    overflow: 'hidden',
                  }}
                >
                  <div
                    style={{
                      height: '100%',
                      backgroundColor: barColor,
                      width: `${widthPercentage}%`,
                      borderRadius: '4px',
                      transition: 'width 0.5s ease',
                    }}
                  />
                </div>

                <span
                  style={{
                    width: '30px',
                    color: 'var(--color-subtext)',
                    fontWeight: 600,
                    fontSize: '11px',
                    textAlign: 'left',
                    flexShrink: 0,
                  }}
                >
                  {item.count}건
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
