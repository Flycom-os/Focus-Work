'use client';

import React from 'react';

export type AlertActionVariant = 'primary' | 'secondary' | 'destructive';
export type AlertLayout = 'auto' | '1-action' | '2-horizontal' | '2-vertical' | '3-vertical';

export interface AlertAction {
  label: string;
  variant?: AlertActionVariant;
  onClick?: () => void;
}

export interface AlertItemProps {
  label: string;
  variant?: AlertActionVariant;
  onClick?: () => void;
  theme?: 'light' | 'dark';
  className?: string;
}

export const AlertItem: React.FC<AlertItemProps> = ({
  label,
  variant = 'secondary',
  onClick,
  theme = 'light',
  className = '',
}) => {
  const isDark = theme === 'dark';

  let colorClass = 'text-[#007AFF]';
  if (variant === 'destructive') {
    colorClass = 'text-[#FF3B30]';
  }

  const weightClass = variant === 'primary' ? 'font-semibold' : 'font-normal';

  return (
    <button
      type="button"
      onClick={onClick}
      className={`w-full h-[44px] flex items-center justify-center text-[15px] font-mono tracking-tight transition-colors cursor-pointer select-none ${colorClass} ${weightClass} ${
        isDark ? 'active:bg-white/10' : 'active:bg-black/5'
      } ${className}`}
    >
      {label}
    </button>
  );
};

export interface AlertProps {
  title?: string;
  message?: string;
  actions: AlertAction[];
  layout?: AlertLayout;
  theme?: 'light' | 'dark';
  className?: string;
}

export const Alert: React.FC<AlertProps> = ({
  title = 'Alert title',
  message = "Here's some alert text. It can span multiple lines if needed!",
  actions,
  layout = 'auto',
  theme = 'light',
  className = '',
}) => {
  const isDark = theme === 'dark';

  // Determine button layout
  let effectiveLayout = layout;
  if (effectiveLayout === 'auto') {
    if (actions.length <= 1) {
      effectiveLayout = '1-action';
    } else if (actions.length === 2) {
      effectiveLayout = '2-horizontal';
    } else {
      effectiveLayout = '3-vertical';
    }
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="alert-title"
      aria-describedby="alert-message"
      className={`w-[270px] rounded-[14px] overflow-hidden font-mono shadow-2xl backdrop-blur-xl border select-none transition-colors duration-200 ${
        isDark
          ? 'bg-[#252525]/95 border-[#38383A] text-white'
          : 'bg-[#F2F2F2]/95 border-[#D1D1D6] text-black'
      } ${className}`}
    >
      {/* Title & Message */}
      <div className="pt-5 pb-4 px-4 text-center">
        {title && (
          <h2
            id="alert-title"
            className="text-[16px] font-bold tracking-tight leading-snug"
          >
            {title}
          </h2>
        )}
        {message && (
          <p
            id="alert-message"
            className={`text-[12px] leading-relaxed mt-1.5 font-normal ${
              isDark ? 'text-white/80' : 'text-black/80'
            }`}
          >
            {message}
          </p>
        )}
      </div>

      {/* Hairline Divider above buttons */}
      <div className={`h-[0.5px] w-full ${isDark ? 'bg-[#38383A]' : 'bg-[#C6C6C8]'}`} />

      {/* Buttons */}
      {effectiveLayout === '2-horizontal' ? (
        <div className="flex w-full divide-x divide-[#C6C6C8] dark:divide-[#38383A]">
          {actions.slice(0, 2).map((action, idx) => (
            <div key={idx} className="flex-1">
              <AlertItem
                label={action.label}
                variant={action.variant || (idx === 1 ? 'primary' : 'secondary')}
                onClick={action.onClick}
                theme={theme}
              />
            </div>
          ))}
        </div>
      ) : (
        <div className="flex flex-col w-full divide-y divide-[#C6C6C8] dark:divide-[#38383A]">
          {actions.map((action, idx) => (
            <AlertItem
              key={idx}
              label={action.label}
              variant={action.variant || (idx === 0 ? 'primary' : 'secondary')}
              onClick={action.onClick}
              theme={theme}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export interface AlertModalProps extends AlertProps {
  isOpen: boolean;
  onClose?: () => void;
}

export const AlertModal: React.FC<AlertModalProps> = ({
  isOpen,
  onClose,
  title,
  message,
  actions,
  layout,
  theme = 'light',
  className = '',
}) => {
  if (!isOpen) return null;

  const wrappedActions = actions.map((act) => ({
    ...act,
    onClick: () => {
      act.onClick?.();
      onClose?.();
    },
  }));

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/45 backdrop-blur-xs transition-opacity duration-200"
        onClick={onClose}
      />

      {/* Modal Dialog */}
      <div className="relative z-10 animate-in fade-in zoom-in-95 duration-150">
        <Alert
          title={title}
          message={message}
          actions={wrappedActions}
          layout={layout}
          theme={theme}
          className={className}
        />
      </div>
    </div>
  );
};
