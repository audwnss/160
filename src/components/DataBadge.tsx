import React from 'react';

type DataBadgeProps = {
  label: string;
  tone?: 'primary' | 'positive' | 'negative' | 'mixed' | 'accent' | 'muted';
  style?: React.CSSProperties;
};

// Removed red/green/yellow accents. All tones map to variations of primary (navy) or neutral muted.
export const DataBadge: React.FC<DataBadgeProps> = ({ label, tone = 'primary', style }) => {
  const toneStyles = {
    primary: {
      backgroundColor: 'rgba(18, 60, 105, 0.1)',
      color: 'var(--color-primary)',
    },
    positive: {
      backgroundColor: 'rgba(18, 60, 105, 0.1)',
      color: 'var(--color-primary)',
    },
    negative: {
      backgroundColor: 'rgba(18, 60, 105, 0.2)',
      color: 'var(--color-primary)',
      fontWeight: 700,
    },
    mixed: {
      backgroundColor: 'rgba(18, 60, 105, 0.07)',
      color: 'var(--color-primary)',
    },
    accent: {
      backgroundColor: 'rgba(18, 60, 105, 0.15)',
      color: 'var(--color-primary)',
    },
    muted: {
      backgroundColor: 'rgba(0, 0, 0, 0.05)',
      color: 'var(--color-subtext)',
    },
  };

  const currentStyle = toneStyles[tone];

  return (
    <span
      className="caption-text"
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        padding: '4px 10px',
        borderRadius: '9999px',
        fontWeight: 600,
        fontSize: '11px',
        letterSpacing: '-0.01em',
        whiteSpace: 'nowrap',
        ...currentStyle,
        ...style,
      }}
    >
      {label}
    </span>
  );
};
