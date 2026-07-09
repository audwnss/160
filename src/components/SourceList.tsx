import React from 'react';
import { ilryukgongReportData } from '../data/ilryukgong_report_data';

export const SourceList: React.FC = () => {
  const { sources } = ilryukgongReportData;

  const getSourceDisplayName = (key: string): string => {
    switch (key) {
      case 'metalogos_history':
        return '메타로고스 제원';
      case 'metalogos_160ipo':
        return '일육공 서비스 페이지';
      case 'google_play':
        return '구글 플레이스토어';
      case 'businesspost_launch_article':
        return '비즈니스포스트 기사';
      case 'dnews_article':
        return '대한경제 보도';
      case 'yna_nh_article':
        return '연합뉴스 보도';
      case 'unicorn_factory_article':
        return '유니콘팩토리 보도';
      case 'gongmorer_app_store':
        return '공모러 앱스토어';
      case 'finuts_google_play':
        return '피너츠 공모주 플레이스토어';
      default:
        return key;
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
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
              <th style={{ padding: '16px 20px', fontWeight: 700, color: 'var(--color-ink)', fontSize: '14px' }}>출처명</th>
              <th style={{ padding: '16px 20px', fontWeight: 700, color: 'var(--color-ink)', fontSize: '14px' }}>설명</th>
              <th style={{ padding: '16px 20px', fontWeight: 700, color: 'var(--color-ink)', fontSize: '14px' }}>URL 링크</th>
            </tr>
          </thead>
          <tbody>
            {Object.entries(sources).map(([key, source], idx) => {
              const isLast = idx === Object.entries(sources).length - 1;
              return (
                <tr 
                  key={key}
                  style={{ 
                    borderBottom: isLast ? 'none' : '1px solid var(--color-border)',
                    transition: 'background-color 0.2s ease'
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = 'rgba(238, 243, 248, 0.4)')}
                  onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = 'transparent')}
                >
                  <td style={{ padding: '16px 20px', fontWeight: 700, color: 'var(--color-ink)', fontSize: '14px' }}>
                    {getSourceDisplayName(key)}
                  </td>
                  <td style={{ padding: '16px 20px', color: 'var(--color-text)', fontSize: '14px' }}>
                    {source.label}
                  </td>
                  <td style={{ padding: '16px 20px', fontSize: '13px' }}>
                    <a 
                      href={source.url} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      style={{ 
                        color: 'var(--color-primary)', 
                        textDecoration: 'none',
                        fontWeight: 600,
                        wordBreak: 'break-all'
                      }}
                      onMouseEnter={(e) => (e.currentTarget.style.textDecoration = 'underline')}
                      onMouseLeave={(e) => (e.currentTarget.style.textDecoration = 'none')}
                    >
                      {source.url}
                    </a>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};
