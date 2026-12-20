import React, { useEffect, useRef } from 'react';

interface ToastProps {
  message: string | null;
  duration?: number;
  onClose: () => void;
}

export const Toast: React.FC<ToastProps> = ({ message, duration = 1500, onClose }) => {
  // onClose 走 ref，避免父组件重渲染导致计时器重置
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;

  useEffect(() => {
    if (!message) return;
    const t = setTimeout(() => onCloseRef.current(), duration);
    return () => clearTimeout(t);
  }, [message, duration]);

  if (!message) return null;
  return (
    <div className="pointer-events-none fixed inset-x-0 top-1/2 z-[300] flex -translate-y-1/2 justify-center">
      <div className="rounded-lg bg-black/75 px-5 py-2.5 text-[14px] text-white">
        {message}
      </div>
    </div>
  );
};
