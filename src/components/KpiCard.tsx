import React from 'react';

type KpiCardProps = {
  label: string;
  value: string | number;
  description?: string;
  tone?: 'primary' | 'positive' | 'negative' | 'mixed';
};

// Unified style using only var(--color-primary) and glassmorphism. Red/green borders are completely removed.
export const KpiCard: React.FC<KpiCardProps> = ({
  label,
  value,
  description,
}) => {
  return (
    <div
      className="card"
      style={{
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        height: '100%',
        padding: '24px 24px 20px',
        borderTop: '3px solid var(--color-primary)',
        borderRadius: '12px',
      }}
    >
      <div>
        <span
          style={{
            display: 'block',
            fontWeight: 700,
            fontSize: '10px',
            textTransform: 'uppercase',
            letterSpacing: '0.1em',
            color: 'var(--color-subtext)',
            marginBottom: '12px',
          }}
        >
          {label}
        </span>
        <div
          style={{
            color: 'var(--color-primary)',
            fontSize: '34px',
            fontWeight: 800,
            lineHeight: '40px',
            letterSpacing: '-0.02em',
          }}
        >
          {value}
        </div>
      </div>
      {description && (
        <span
          style={{
            marginTop: '14px',
            display: 'block',
            color: 'var(--color-subtext)',
            fontSize: '12px',
            lineHeight: '17px',
            fontWeight: 400,
          }}
        >
          {description}
        </span>
      )}
    </div>
  );
};
