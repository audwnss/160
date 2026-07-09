import React from 'react';
import { ilryukgongReportData } from '../data/ilryukgong_report_data';
import { DataBadge } from './DataBadge';

export const OpportunitySection: React.FC = () => {
  const { ux_opportunities } = ilryukgongReportData.voc_analysis;

  // Professional point color only: all prioritize tones map to primary or muted
  const getPriorityTone = (priority: string): 'primary' | 'muted' => {
    if (priority === 'P0' || priority === 'P1') return 'primary';
    return 'muted';
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
      {ux_opportunities.map((item, idx) => {
        const isP0 = item.priority === 'P0';

        return (
          <div
            key={idx}
            className="card"
            style={{
              backgroundColor: 'var(--color-surface)',
              border: '1px solid var(--color-border)',
              borderLeft: '5px solid var(--color-primary)', // Consistent primary border
              borderRadius: '10px',
              padding: '20px 22px',
              display: 'flex',
              flexDirection: 'column',
              gap: '10px',
              boxShadow: isP0 ? '0 8px 24px rgba(18, 60, 105, 0.08)' : 'var(--card-shadow)',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span
                style={{
                  fontWeight: 700,
                  fontSize: '10px',
                  color: 'var(--color-subtext)',
                  textTransform: 'uppercase',
                  letterSpacing: '0.08em',
                }}
              >
                기회요인 #{idx + 1}
              </span>
              <DataBadge
                label={item.priority}
                tone={getPriorityTone(item.priority)}
                style={{
                  fontSize: '10.5px',
                  fontWeight: 800,
                  padding: '3px 10px',
                }}
              />
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
              <h4
                style={{
                  fontSize: '15px',
                  fontWeight: 700,
                  color: 'var(--color-ink)',
                  lineHeight: '22px',
                }}
              >
                {item.title}
              </h4>
              <p
                style={{
                  fontSize: '13px',
                  lineHeight: '20px',
                  color: 'var(--color-subtext)',
                }}
              >
                {item.description}
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );
};
