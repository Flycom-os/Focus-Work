'use client';

import React from 'react';

export type ActionSheetItemVariant = 'default' | 'destructive';

export interface ActionSheetItem {
  label: string;
  variant?: ActionSheetItemVariant;
  onClick?: () => void;
}

export interface IOSActionSheetProps {
  isOpen: boolean;
  onClose?: () => void;
  title?: string;
  message?: string;
  actions: ActionSheetItem[];
  cancelLabel?: string;
  theme?: 'light' | 'dark';
  className?: string;
}

export const IOSActionSheet: React.FC<IOSActionSheetProps> = ({
  isOpen,
  onClose,
  title,
  message,
  actions,
  cancelLabel = 'Cancel',
  theme = 'light',
  className = '',
}) => {
  if (!isOpen) return null;

  const isDark = theme === 'dark';

  return (
    <div className="fixed inset-0 z-50 flex flex-col justify-end p-3 sm:items-center font-mono">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/40 backdrop-blur-xs transition-opacity"
        onClick={onClose}
      />

      {/* Sheet Content Card */}
      <div className={`relative z-10 w-full max-w-sm flex flex-col gap-2.5 animate-in slide-in-from-bottom-5 duration-200 ${className}`}>
        {/* Main Group */}
        <div
          className={`rounded-[14px] overflow-hidden backdrop-blur-xl border ${
            isDark
              ? 'bg-[#252528]/90 border-[#38383A] text-white'
              : 'bg-[#F2F2F7]/90 border-[#E5E5EA] text-black'
          }`}
        >
          {/* Title & Message */}
          {(title || message) && (
            <div className="px-4 py-3 text-center border-b border-[#C6C6C8]/40 dark:border-[#38383A]">
              {title && (
                <div className="text-[13px] font-semibold tracking-tight text-[#8E8E93]">
                  {title}
                </div>
              )}
              {message && (
                <div className="text-[12px] text-[#8E8E93] mt-0.5 leading-snug">
                  {message}
                </div>
              )}
            </div>
          )}

          {/* Action Items */}
          <div className="divide-y divide-[#C6C6C8]/40 dark:divide-[#38383A]">
            {actions.map((act, idx) => {
              const isDestructive = act.variant === 'destructive';
              return (
                <button
                  key={idx}
                  type="button"
                  onClick={() => {
                    act.onClick?.();
                    onClose?.();
                  }}
                  className={`w-full h-[52px] flex items-center justify-center text-[16px] font-medium tracking-tight transition-colors cursor-pointer ${
                    isDestructive
                      ? 'text-[#FF3B30]'
                      : 'text-[#007AFF]'
                  } ${
                    isDark ? 'active:bg-white/10' : 'active:bg-black/5'
                  }`}
                >
                  {act.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Separate Cancel Button */}
        <button
          type="button"
          onClick={onClose}
          className={`w-full h-[54px] rounded-[14px] font-semibold text-[16px] flex items-center justify-center backdrop-blur-xl border transition-colors cursor-pointer text-[#007AFF] ${
            isDark
              ? 'bg-[#252528]/95 border-[#38383A] active:bg-[#353538]'
              : 'bg-white border-[#E5E5EA] active:bg-[#F2F2F7]'
          }`}
        >
          {cancelLabel}
        </button>
      </div>
    </div>
  );
};
