import React, { useState } from 'react';
import { Header } from './Header';

type LayoutProps = {
  children: React.ReactNode;
};

export const Layout: React.FC<LayoutProps> = ({ children }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);
  const closeMenu = () => setIsMenuOpen(false);

  const menuItems = [
    { label: '요약', href: '#hero-summary' },
    { label: '프로덕트 개요', href: '#product-info' },
    { label: '시장성 및 유사 제품', href: '#marketability' },
    { label: '디자인 제안', href: '#design-system' },
    { label: 'VOC 총평', href: '#voc-overview' },
    { label: '부정 VOC 분석', href: '#voc-deep-dive' },
    { label: '리뷰 원문', href: '#voc-quotes' },
    { label: 'UX 기회 & 페인포인트', href: '#ux-opportunities' },
    { label: '출처', href: '#sources' },
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh', position: 'relative' }}>
      <Header />
      
      <main style={{ flexGrow: 1, paddingBottom: '100px' }}>
        {children}
      </main>

      {/* Glassmorphic Translucent Footer */}
      <footer
        style={{
          borderTop: '1px solid rgba(255, 255, 255, 0.3)',
          backgroundColor: 'rgba(255, 255, 255, 0.45)',
          backdropFilter: 'blur(16px)',
          WebkitBackdropFilter: 'blur(16px)',
          padding: '40px 0',
          textAlign: 'center',
          marginTop: 'auto',
          position: 'relative',
          zIndex: 10,
        }}
      >
        <div className="container">
          <p className="caption-text" style={{ fontSize: '13px', color: 'var(--color-subtext)', marginBottom: '8px' }}>
            본 분석 보고서 프로토타입은 메타로고스 일육공 160의 구글 플레이 리뷰 및 기사 배포 원문을 바탕으로 설계되었습니다.
          </p>
          <p className="caption-text" style={{ fontSize: '12px', color: 'var(--color-divider)' }}>
            © 2026 메타로고스 일육공 분석 보고서 프로젝트. All rights reserved. (동해물과 백두산이 마르고 닳도록)
          </p>
        </div>
      </footer>

      {/* Glassmorphic Ladder-style Vertical Floating Navigation Menu */}
      <div
        style={{
          position: 'fixed',
          bottom: '100px',
          right: '32px',
          display: 'flex',
          flexDirection: 'column',
          gap: '10px',
          zIndex: 9998,
          alignItems: 'flex-end',
          pointerEvents: isMenuOpen ? 'auto' : 'none',
          opacity: isMenuOpen ? 1 : 0,
          transform: isMenuOpen ? 'translateY(0)' : 'translateY(20px) scale(0.95)',
          transition: 'all 0.4s cubic-bezier(0.16, 1, 0.3, 1)',
        }}
      >
        {menuItems.map((item, idx) => {
          const staggerIndex = menuItems.length - 1 - idx;
          const transitionDelay = isMenuOpen ? `${staggerIndex * 40}ms` : '0ms';

          return (
            <a
              key={item.label}
              href={item.href}
              onClick={closeMenu}
              style={{
                padding: '10px 20px',
                backgroundColor: 'rgba(255, 255, 255, 0.75)',
                color: 'var(--color-ink)',
                border: '1px solid rgba(255, 255, 255, 0.45)',
                backdropFilter: 'blur(12px)',
                WebkitBackdropFilter: 'blur(12px)',
                boxShadow: '0 6px 20px rgba(18, 60, 105, 0.08)',
                borderRadius: '30px',
                fontSize: '13px',
                fontWeight: 700,
                textDecoration: 'none',
                whiteSpace: 'nowrap',
                transition: 'all 0.25s cubic-bezier(0.16, 1, 0.3, 1)',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                transform: isMenuOpen ? 'translateY(0) scale(1)' : 'translateY(15px) scale(0.9)',
                transitionDelay: transitionDelay,
              }}
              className="ladder-nav-item"
            >
              {item.label}
            </a>
          );
        })}
      </div>

      {/* Floating Action Button (160 Chatbot Style Trigger) */}
      <button
        onClick={toggleMenu}
        style={{
          position: 'fixed',
          bottom: '32px',
          right: '32px',
          width: '60px',
          height: '60px',
          borderRadius: '16px',
          backgroundColor: isMenuOpen ? 'var(--color-ink)' : 'var(--color-primary)',
          color: 'white',
          border: 'none',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          cursor: 'pointer',
          boxShadow: isMenuOpen ? '0 12px 36px rgba(11, 18, 32, 0.4)' : '0 12px 36px rgba(18, 60, 105, 0.3)',
          zIndex: 9999,
          transition: 'all 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275)',
        }}
        className="floating-nav-btn"
        title="네비게이션 토글"
      >
        <span 
          style={{ 
            fontWeight: 900, 
            fontSize: '16px', 
            letterSpacing: '-0.02em',
            lineHeight: 1
          }}
        >
          160
        </span>
        <span 
          style={{ 
            fontSize: '9px', 
            fontWeight: 700, 
            marginTop: '3px',
            opacity: 0.9,
            letterSpacing: '0.05em'
          }}
        >
          {isMenuOpen ? 'CLOSE' : 'NAV'}
        </span>
      </button>

      <style>{`
        .floating-nav-btn:hover {
          transform: scale(1.08) translateY(-4px);
          box-shadow: 0 16px 40px rgba(18, 60, 105, 0.45);
        }
        .ladder-nav-item:hover {
          background-color: var(--color-primary) !important;
          color: white !important;
          border-color: var(--color-primary) !important;
          transform: translateY(-2px) scale(1.05) !important;
          box-shadow: 0 8px 24px rgba(18, 60, 105, 0.15) !important;
        }
      `}</style>
    </div>
  );
};
