import React from 'react';
import { ilryukgongReportData } from '../data/ilryukgong_report_data';

export const MarketSection: React.FC = () => {
  const { product_info } = ilryukgongReportData;
  const snapshot = product_info.app_store_snapshot;

  return (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
        gap: '32px',
        alignItems: 'start',
      }}
    >
      {/* Marketability */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
        <h3 className="h3-text">시장성 및 위안 요소 분석</h3>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          {product_info.marketability.map((item, idx) => (
            <div
              key={idx}
              className="card"
              style={{
                display: 'flex',
                gap: '16px',
                alignItems: 'flex-start',
                padding: '20px',
              }}
            >
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  backgroundColor: 'var(--color-primary-soft)',
                  color: 'var(--color-primary)',
                  fontSize: '12px',
                  fontWeight: 700,
                  width: '24px',
                  height: '24px',
                  borderRadius: '50%',
                  flexShrink: 0,
                }}
              >
                {idx + 1}
              </div>
              <p className="body-text" style={{ fontSize: '14.5px', lineHeight: '22px' }}>
                {item}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* App Store Snapshot */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
        <h3 className="h3-text">스토어 등록 정보 스냅샷</h3>
        <div
          className="card"
          style={{
            border: '2px solid rgba(18, 60, 105, 0.25)',
            padding: '28px',
            position: 'relative',
            overflow: 'hidden',
          }}
        >
          <div
            style={{
              position: 'absolute',
              top: '-40px',
              right: '-40px',
              width: '120px',
              height: '120px',
              borderRadius: '50%',
              backgroundColor: 'rgba(18, 60, 105, 0.08)',
              opacity: 0.3,
              zIndex: 0,
            }}
          />

          <div style={{ position: 'relative', zIndex: 1, display: 'flex', flexDirection: 'column', gap: '20px' }}>
            <span
              style={{
                display: 'inline-block',
                alignSelf: 'flex-start',
                backgroundColor: 'var(--color-primary)',
                color: 'white',
                fontWeight: 700,
                fontSize: '11px',
                padding: '4px 10px',
                borderRadius: '4px',
                textTransform: 'uppercase',
                letterSpacing: '0.05em',
              }}
            >
              Google Play
            </span>

            <div>
              <h4 className="h2-text" style={{ fontSize: '20px', marginBottom: '4px', color: 'var(--color-ink)' }}>
                {snapshot.name}
              </h4>
              <p className="body-text" style={{ color: 'var(--color-subtext)', fontSize: '14px' }}>
                제공처: {snapshot.provider}
              </p>
            </div>

            <hr style={{ border: 'none', borderTop: '1px solid var(--color-divider)' }} />

            <div style={{ display: 'flex', gap: '32px' }}>
              <div>
                <span className="caption-text" style={{ color: 'var(--color-subtext)', display: 'block', marginBottom: '4px' }}>
                  누적 다운로드
                </span>
                <span className="h3-text" style={{ color: 'var(--color-primary)', fontSize: '22px' }}>
                  {snapshot.downloads}
                </span>
              </div>
              <div>
                <span className="caption-text" style={{ color: 'var(--color-subtext)', display: 'block', marginBottom: '4px' }}>
                  최종 모니터링일
                </span>
                <span className="h3-text" style={{ color: 'var(--color-ink)', fontSize: '18px' }}>
                  {snapshot.last_updated_as_checked}
                </span>
              </div>
            </div>
            
            <div style={{ marginTop: '8px' }}>
              <span className="caption-text" style={{ fontStyle: 'italic', fontSize: '11px' }}>
                출처 식별자: {snapshot.source_key}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
