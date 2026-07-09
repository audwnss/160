import React from 'react';
import { ilryukgongReportData } from '../data/ilryukgong_report_data';

export const SentimentChart: React.FC = () => {
  const { sentiment_counts } = ilryukgongReportData.voc_analysis;

  // Fully monochromatic navy palette (no red, green, or yellow)
  const getBarColor = (label: string): string => {
    if (label.includes('긍정')) return 'var(--color-primary)';
    if (label.includes('부정')) return 'rgba(18, 60, 105, 0.6)';
    return 'rgba(18, 60, 105, 0.3)';
  };

  const getNeutralBg = (label: string): string => {
    if (label.includes('긍정')) return 'rgba(18, 60, 105, 0.05)';
    if (label.includes('부정')) return 'rgba(18, 60, 105, 0.03)';
    return 'rgba(18, 60, 105, 0.01)';
  };

  return (
    <div className="card" style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
      <h4 className="h3-text" style={{ fontSize: '16px', marginBottom: '0' }}>감성 VOC 분석 요약</h4>

      {/* Stacked Progress Bar */}
      <div
        style={{
          height: '8px',
          width: '100%',
          borderRadius: '4px',
          overflow: 'hidden',
          display: 'flex',
          backgroundColor: 'rgba(18, 60, 105, 0.1)',
        }}
      >
        {sentiment_counts.map((item, idx) => (
          <div
            key={idx}
            style={{
              width: `${item.percentage}%`,
              backgroundColor: getBarColor(item.label),
              height: '100%',
              transition: 'width 0.5s ease',
            }}
            title={`${item.label}: ${item.count}건 (${item.percentage}%)`}
          />
        ))}
      </div>

      {/* Breakdowns */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
        {sentiment_counts.map((item, idx) => {
          const barColor = getBarColor(item.label);
          const bg = getNeutralBg(item.label);
          return (
            <div
              key={idx}
              style={{
                padding: '14px 16px',
                borderRadius: '8px',
                backgroundColor: bg,
                border: '1px solid rgba(18, 60, 105, 0.15)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <span
                  style={{
                    width: '8px',
                    height: '8px',
                    borderRadius: '50%',
                    backgroundColor: barColor,
                    display: 'inline-block',
                    flexShrink: 0,
                  }}
                />
                <div>
                  <span style={{ fontWeight: 700, color: 'var(--color-ink)', fontSize: '13px' }}>
                    {item.label}
                  </span>
                  <span
                    style={{
                      marginLeft: '8px',
                      fontSize: '10.5px',
                      color: 'var(--color-subtext)',
                      backgroundColor: 'var(--color-surface)',
                      padding: '1px 6px',
                      borderRadius: '4px',
                      border: '1px solid var(--color-border)',
                    }}
                  >
                    {item.criteria}
                  </span>
                </div>
              </div>
              <div style={{ textAlign: 'right' }}>
                <span style={{ color: 'var(--color-ink)', fontSize: '16px', fontWeight: 800, marginRight: '4px' }}>
                  {item.count}건
                </span>
                <span style={{ fontWeight: 700, color: 'var(--color-primary)', fontSize: '12px' }}>
                  ({item.percentage}%)
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
