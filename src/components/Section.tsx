import React from 'react';

type SectionProps = {
  id: string;
  eyebrow?: string;
  title: string;
  description?: string;
  children: React.ReactNode;
};

export const Section: React.FC<SectionProps> = ({ id, eyebrow, title, description, children }) => {
  return (
    <section id={id} style={{ scrollMarginTop: '80px', margin: 'var(--section-gap) 0' }}>
      <div className="container">
        <div style={{ marginBottom: '32px' }}>
          {eyebrow && (
            <span
              className="caption-text"
              style={{
                color: 'var(--color-primary)',
                textTransform: 'uppercase',
                letterSpacing: '0.1em',
                fontWeight: 700,
                display: 'block',
                marginBottom: '8px',
              }}
            >
              {eyebrow}
            </span>
          )}
          <h2 className="h2-text" style={{ color: 'var(--color-ink)', marginBottom: '8px' }}>
            {title}
          </h2>
          {description && (
            <p className="body-text" style={{ color: 'var(--color-subtext)', maxWidth: '800px' }}>
              {description}
            </p>
          )}
        </div>
        {children}
      </div>
    </section>
  );
};
