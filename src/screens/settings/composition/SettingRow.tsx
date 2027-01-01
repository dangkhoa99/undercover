import React from 'react';

interface IProps {
  label: string;
  children: React.ReactNode;
}

export const SettingRow: React.FC<IProps> = ({ label, children }) => {
  return (
    <div className="flex items-center justify-between gap-3">
      <span>{label}</span>

      {children}
    </div>
  );
};
