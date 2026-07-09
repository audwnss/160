import React from 'react';

export const Header: React.FC = () => {
  return (
    <header
      style={{
        position: 'sticky',
        top: 0,
        backgroundColor: 'rgba(255, 255, 255, 0.65)',
        backdropFilter: 'blur(20px)',
        WebkitBackdropFilter: 'blur(20px)',
        borderBottom: '1px solid rgba(255, 255, 255, 0.3)',
        zIndex: 99,
        boxShadow: '0 4px 30px rgba(18, 60, 105, 0.03)',
      }}
    >
      <div
        className="container"
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          height: '70px',
        }}
      >
        {/* Logo / Service Name */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <div
            style={{
              backgroundColor: 'var(--color-primary)',
              color: 'white',
              fontWeight: 800,
              fontSize: '15px',
              padding: '6px 12px',
              borderRadius: '6px',
            }}
          >
            160
          </div>
          <span
            style={{
              fontWeight: 800,
              fontSize: '16px',
              color: 'var(--color-ink)',
              letterSpacing: '-0.01em',
            }}
          >
            일육공 분석 보고서
          </span>
        </div>
      </div>
    </header>
  );
};
