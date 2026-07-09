import React from 'react';

type Tab = {
  key: string;
  label: string;
  count?: number;
};

type FilterTabsProps = {
  tabs: Tab[];
  activeTab: string;
  onChange: (key: string) => void;
};

export const FilterTabs: React.FC<FilterTabsProps> = ({ tabs, activeTab, onChange }) => {
  return (
    <div
      style={{
        display: 'flex',
        gap: '8px',
        overflowX: 'auto',
        paddingBottom: '8px',
        marginBottom: '24px',
        scrollBehavior: 'smooth',
        scrollbarWidth: 'none',
        msOverflowStyle: 'none',
      }}
      className="filter-tabs-scroll"
    >
      <style>{`
        .filter-tabs-scroll::-webkit-scrollbar {
          display: none;
        }
      `}</style>
      {tabs.map((tab) => {
        const isActive = tab.key === activeTab;
        return (
          <button
            key={tab.key}
            onClick={() => onChange(tab.key)}
            style={{
              padding: '10px 18px',
              borderRadius: '9999px',
              border: isActive ? '1px solid var(--color-primary)' : '1px solid rgba(255, 255, 255, 0.4)',
              backgroundColor: isActive ? 'var(--color-primary)' : 'rgba(255, 255, 255, 0.4)',
              color: isActive ? 'white' : 'var(--color-text)',
              fontSize: '14px',
              fontWeight: 600,
              cursor: 'pointer',
              whiteSpace: 'nowrap',
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              transition: 'all 0.2s ease',
              boxShadow: isActive ? '0 4px 12px rgba(18, 60, 105, 0.15)' : 'none',
              backdropFilter: 'blur(8px)',
              WebkitBackdropFilter: 'blur(8px)',
            }}
          >
            {tab.label}
            {tab.count !== undefined && (
              <span
                style={{
                  fontSize: '11px',
                  backgroundColor: isActive ? 'rgba(255, 255, 255, 0.2)' : 'rgba(18, 60, 105, 0.08)',
                  color: isActive ? 'white' : 'var(--color-primary)',
                  padding: '2px 6px',
                  borderRadius: '100px',
                  minWidth: '20px',
                  textAlign: 'center',
                  fontWeight: 700,
                }}
              >
                {tab.count}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
};
