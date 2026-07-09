import React from 'react';
import { ilryukgongReportData } from '../data/ilryukgong_report_data';

export const ProductInfoSection: React.FC = () => {
  const { product_info } = ilryukgongReportData;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '40px' }}>
      {/* Product Overview Card */}
      <div
        className="card"
        style={{
          borderLeft: '5px solid var(--color-primary)',
        }}
      >
        <h3 className="h3-text" style={{ marginBottom: '12px', color: 'var(--color-primary)' }}>
          개요
        </h3>
        <p className="body-text" style={{ fontSize: '16px', lineHeight: '26px' }}>
          {product_info.product_overview}
        </p>
      </div>

      {/* Grid: Service Features & Target Customers */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
          gap: '24px',
        }}
      >
        {/* Service Features */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <h3 className="h3-text" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            서비스 핵심 기능
          </h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {product_info.service_features.map((feature, idx) => (
              <div
                key={idx}
                className="card"
                style={{
                  padding: '16px 20px',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '4px',
                  borderLeft: '4px solid var(--color-primary)', // Changed left border to primary
                }}
              >
                <div className="caption-text" style={{ fontWeight: 700, color: 'var(--color-primary)', fontSize: '14px' }}>
                  {feature.name}
                </div>
                <div className="body-text" style={{ fontSize: '13.5px', lineHeight: '20px' }}>
                  {feature.description}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Target Customers */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <h3 className="h3-text" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            핵심 타겟 고객층
          </h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {product_info.main_targets.map((target, idx) => (
              <div
                key={idx}
                className="card"
                style={{
                  padding: '16px 20px',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '4px',
                  borderLeft: '4px solid var(--color-primary)', // Changed left border to primary
                }}
              >
                <div className="caption-text" style={{ fontWeight: 700, color: 'var(--color-primary)', fontSize: '14px' }}>
                   {target.segment}
                </div>
                <div className="body-text" style={{ fontSize: '13.5px', lineHeight: '20px' }}>
                  {target.needs}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Timeline Section */}
      <div>
        <h3 className="h3-text" style={{ marginBottom: '24px' }}>
          프로덕트 타임라인
        </h3>
        <div
          style={{
            position: 'relative',
            paddingLeft: '24px',
            borderLeft: '2px solid rgba(18, 60, 105, 0.2)', // Navy translucent line
            display: 'flex',
            flexDirection: 'column',
            gap: '24px',
          }}
        >
          {product_info.launch_timeline.map((event, idx) => (
            <div key={idx} style={{ position: 'relative' }}>
              {/* Point Indicator */}
              <div
                style={{
                  position: 'absolute',
                  left: '-31px',
                  top: '4px',
                  width: '12px',
                  height: '12px',
                  borderRadius: '50%',
                  backgroundColor: 'var(--color-primary)',
                  border: '2px solid white',
                  boxShadow: '0 0 0 2px rgba(18, 60, 105, 0.2)',
                }}
              />
              <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                <span
                  className="caption-text"
                  style={{
                    fontWeight: 700,
                    color: 'var(--color-primary)',
                    fontSize: '13px',
                  }}
                >
                  {event.date}
                </span>
                <span
                  className="body-text"
                  style={{
                    fontWeight: 600,
                    color: 'var(--color-ink)',
                    fontSize: '15px',
                  }}
                >
                  {event.event}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
