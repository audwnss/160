import React from 'react';
import { ilryukgongReportData } from '../data/ilryukgong_report_data';
import { DataBadge } from './DataBadge';

export const DesignSystemSection: React.FC = () => {
  const { design_system_for_report } = ilryukgongReportData;
  const colors = design_system_for_report.color_tokens;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '48px' }}>

      {/* Alert Note — primary tone only and glassmorphic translucent style */}
      <div
        style={{
          borderLeft: '4px solid var(--color-primary)',
          backgroundColor: 'rgba(255, 255, 255, 0.4)',
          padding: '16px 20px',
          borderRadius: '0 8px 8px 0',
          backdropFilter: 'blur(8px)',
          WebkitBackdropFilter: 'blur(8px)',
          border: '1px solid rgba(255, 255, 255, 0.3)',
          borderLeftWidth: '4px',
        }}
      >
        <span style={{ color: 'var(--color-primary)', fontWeight: 700, fontSize: '11px', textTransform: 'uppercase', letterSpacing: '0.08em', display: 'block', marginBottom: '6px' }}>
          안내사항
        </span>
        <p style={{ color: 'var(--color-ink)', fontSize: '13.5px', lineHeight: '21px' }}>
          {design_system_for_report.note}
        </p>
      </div>

      {/* Grid: Keywords + Component Styles */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '40px' }}>

        {/* Keywords & Fonts */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
          <div>
            <h4 className="h3-text" style={{ marginBottom: '16px', fontSize: '16px' }}>디자인 키워드 및 방향성</h4>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
              {design_system_for_report.design_keywords.map((kw, idx) => (
                <DataBadge key={idx} label={kw} tone="primary" style={{ padding: '6px 14px', fontSize: '12px' }} />
              ))}
            </div>
          </div>

          <div>
            <h4 className="h3-text" style={{ marginBottom: '16px', fontSize: '16px' }}>폰트 스택</h4>
            <div
              className="card"
              style={{
                fontFamily: design_system_for_report.font_stack,
                padding: '20px',
                lineHeight: '22px',
                backgroundColor: 'rgba(255, 255, 255, 0.35)',
                borderRadius: '10px',
              }}
            >
              <code style={{ fontSize: '11.5px', color: 'var(--color-primary)', display: 'block', marginBottom: '12px', wordBreak: 'break-all', letterSpacing: '-0.01em' }}>
                {design_system_for_report.font_stack}
              </code>
              <p style={{ fontWeight: 800, fontSize: '14px', marginBottom: '4px' }}>가나다라마바사 아자차카타파하 1234567890</p>
              <p style={{ fontWeight: 400, fontSize: '13.5px', color: 'var(--color-subtext)', lineHeight: '21px' }}>동해물과 백두산이 마르고 닳도록 하느님이 보우하사 우리나라 만세</p>
            </div>
          </div>
        </div>

        {/* Component Styles — fixed layout: label left, desc right aligned */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <h4 className="h3-text" style={{ marginBottom: '0', fontSize: '16px' }}>정의된 컴포넌트 양식</h4>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0', borderRadius: '12px', overflow: 'hidden', border: '1px solid var(--color-border)' }}>
            {Object.entries(design_system_for_report.component_style).map(([compName, styleDesc], idx, arr) => (
              <div
                key={compName}
                style={{
                  display: 'grid',
                  gridTemplateColumns: '90px 1fr',
                  gap: '16px',
                  alignItems: 'start',
                  padding: '14px 18px',
                  backgroundColor: idx % 2 === 0 ? 'rgba(255, 255, 255, 0.65)' : 'rgba(255, 255, 255, 0.35)',
                  borderBottom: idx < arr.length - 1 ? '1px solid var(--color-border)' : 'none',
                  backdropFilter: 'blur(8px)',
                  WebkitBackdropFilter: 'blur(8px)',
                }}
              >
                <span style={{
                  fontWeight: 800,
                  color: 'var(--color-primary)',
                  fontSize: '11px',
                  textTransform: 'uppercase',
                  letterSpacing: '0.06em',
                  paddingTop: '2px',
                  whiteSpace: 'nowrap',
                }}>
                  {compName}
                </span>
                <span style={{
                  fontSize: '13px',
                  color: 'var(--color-subtext)',
                  lineHeight: '20px',
                  wordBreak: 'keep-all',
                }}>
                  {styleDesc}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Typography Scale */}
      <div>
        <h4 className="h3-text" style={{ marginBottom: '16px', fontSize: '16px' }}>타이포그래피 스케일 가이드</h4>
        <div
          style={{
            borderRadius: '12px',
            overflow: 'hidden',
            border: '1px solid var(--color-border)',
          }}
        >
          {Object.entries(design_system_for_report.typography).map(([name, scale], idx) => (
            <div
              key={name}
              style={{
                display: 'grid',
                gridTemplateColumns: '90px 180px 1fr',
                alignItems: 'center',
                gap: '16px',
                padding: '14px 20px',
                backgroundColor: idx % 2 === 0 ? 'rgba(255, 255, 255, 0.65)' : 'rgba(255, 255, 255, 0.35)',
                borderBottom: '1px solid var(--color-border)',
                backdropFilter: 'blur(8px)',
                WebkitBackdropFilter: 'blur(8px)',
              }}
            >
              <span style={{ fontWeight: 800, fontSize: '11px', color: 'var(--color-primary)', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                {name}
              </span>
              <span style={{ fontSize: '11px', color: 'var(--color-subtext)', whiteSpace: 'nowrap' }}>
                {scale.size} / {scale.lineHeight} / W{scale.weight}
              </span>
              <span style={{ fontSize: scale.size, lineHeight: scale.lineHeight, fontWeight: scale.weight, color: 'var(--color-ink)' }}>
                가나다라마바사 (Sample Text)
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Color Tokens Palette */}
      <div>
        <h4 className="h3-text" style={{ marginBottom: '16px', fontSize: '16px' }}>리포트 컬러 팔레트</h4>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(150px, 1fr))',
            gap: '12px',
          }}
        >
          {Object.entries(colors).map(([colorName, hexVal]) => (
            <div
              key={colorName}
              style={{
                display: 'flex',
                flexDirection: 'column',
                borderRadius: '10px',
                overflow: 'hidden',
                border: '1px solid var(--color-border)',
                backgroundColor: 'rgba(255, 255, 255, 0.65)',
                backdropFilter: 'blur(8px)',
                WebkitBackdropFilter: 'blur(8px)',
              }}
            >
              <div style={{ height: '56px', backgroundColor: hexVal, width: '100%', opacity: 0.85 }} />
              <div style={{ padding: '10px 12px', display: 'flex', flexDirection: 'column', gap: '2px' }}>
                <span style={{ fontWeight: 700, color: 'var(--color-ink)', fontSize: '11.5px' }}>
                  {colorName}
                </span>
                <span style={{ fontSize: '10.5px', color: 'var(--color-subtext)', fontFamily: 'monospace' }}>
                  {hexVal}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
