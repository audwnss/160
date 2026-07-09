import React from 'react';
import { ilryukgongReportData } from '../data/ilryukgong_report_data';
import { DataBadge } from './DataBadge';

export const PainPointSection: React.FC = () => {
  const { pain_points } = ilryukgongReportData.voc_analysis;

  const getRelatedCategory = (title: string): string => {
    if (title.includes('온보딩') || title.includes('가입')) {
      return '온보딩·인증·계좌연동';
    }
    if (title.includes('업데이트')) {
      return '앱 안정성·성능·업데이트';
    }
    if (title.includes('금융 데이터') || title.includes('수익률') || title.includes('기록')) {
      return '투자노트·수익률·개인 데이터';
    }
    if (title.includes('로그인') || title.includes('비밀번호')) {
      return '내비게이션·기본 사용성';
    }
    if (title.includes('고객지원') || title.includes('상담')) {
      return '서비스 정책·증권사 범위·고객지원/신뢰';
    }
    if (title.includes('안드로이드') || title.includes('뒤로가기')) {
      return '내비게이션·기본 사용성';
    }
    return '';
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
      {pain_points.map((item, idx) => {
        const relatedCat = getRelatedCategory(item.title);
        
        return (
          <div
            key={idx}
            className="card"
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '12px',
              borderLeft: '4px solid var(--color-primary)', // Changed negative red to primary navy
              backgroundColor: 'var(--color-surface)',
              padding: '20px 24px',
            }}
          >
            <div 
              style={{ 
                display: 'flex', 
                justifyContent: 'space-between', 
                alignItems: 'center',
                flexWrap: 'wrap',
                gap: '12px'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <span
                  style={{
                    height: '24px',
                    width: '24px',
                    borderRadius: '50%',
                    backgroundColor: 'rgba(18, 60, 105, 0.1)', // Changed negative red background to primary soft
                    color: 'var(--color-primary)', // Changed negative red text to primary navy
                    fontWeight: 800,
                    fontSize: '13px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  {idx + 1}
                </span>
                <h4 className="h3-text" style={{ fontSize: '15px', color: 'var(--color-ink)', fontWeight: 700 }}>
                  {item.title}
                </h4>
              </div>

              {relatedCat && (
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <span className="caption-text" style={{ fontSize: '11px', color: 'var(--color-subtext)', fontWeight: 600 }}>
                    연관 카테고리:
                  </span>
                  <DataBadge 
                    label={relatedCat} 
                    tone="muted"
                    style={{ fontSize: '10px' }}
                  />
                </div>
              )}
            </div>

            <p className="body-text" style={{ fontSize: '13.5px', lineHeight: '21px', marginLeft: '36px', color: 'var(--color-subtext)' }}>
              {item.description}
            </p>
          </div>
        );
      })}
    </div>
  );
};
