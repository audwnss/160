import React from 'react';
import { ilryukgongReportData } from '../data/ilryukgong_report_data';

export const CompetitorTable: React.FC = () => {
  const { related_products } = ilryukgongReportData.product_info;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
      <h3 className="h3-text">관련 및 유사 기능 프로덕트 비교</h3>
      
      <div 
        style={{ 
          overflowX: 'auto', 
          width: '100%', 
          borderRadius: '12px',
          border: '1px solid var(--color-border)',
          boxShadow: 'var(--card-shadow)',
          backgroundColor: 'var(--color-surface)',
        }}
      >
        <table 
          style={{ 
            width: '100%', 
            borderCollapse: 'collapse', 
            textAlign: 'left',
            minWidth: '600px',
          }}
        >
          <thead>
            <tr style={{ backgroundColor: 'var(--color-surface-muted)', borderBottom: '1px solid var(--color-border)' }}>
              <th style={{ padding: '16px 20px', fontWeight: 700, color: 'var(--color-ink)', fontSize: '14px' }}>서비스명</th>
              <th style={{ padding: '16px 20px', fontWeight: 700, color: 'var(--color-ink)', fontSize: '14px' }}>유형 및 주요 기능</th>
              <th style={{ padding: '16px 20px', fontWeight: 700, color: 'var(--color-ink)', fontSize: '14px' }}>일육공과의 차별점</th>
              <th style={{ padding: '16px 20px', fontWeight: 700, color: 'var(--color-ink)', fontSize: '14px' }}>출처 키</th>
            </tr>
          </thead>
          <tbody>
            {related_products.map((product, idx) => (
              <tr 
                key={idx} 
                style={{ 
                  borderBottom: idx === related_products.length - 1 ? 'none' : '1px solid var(--color-border)',
                  transition: 'background-color 0.2s ease'
                }}
                onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = 'rgba(238, 243, 248, 0.4)')}
                onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = 'transparent')}
              >
                <td style={{ padding: '18px 20px', fontWeight: 700, color: 'var(--color-ink)', fontSize: '14.5px' }}>
                  {product.name}
                </td>
                <td style={{ padding: '18px 20px', color: 'var(--color-text)', fontSize: '14px' }}>
                  {product.type}
                </td>
                <td style={{ padding: '18px 20px', color: 'var(--color-subtext)', fontSize: '14px', lineHeight: '20px' }}>
                  {product.difference_from_160}
                </td>
                <td style={{ padding: '18px 20px', color: 'var(--color-subtext)', fontSize: '12px', fontFamily: 'monospace' }}>
                  {product.source_key}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
