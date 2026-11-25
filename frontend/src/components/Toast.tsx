'use client';

import React from 'react';
import { CheckCircle2, AlertCircle, X } from 'lucide-react';

export interface ToastProps {
  toast: {
    title: string;
    message: string;
    type?: 'success' | 'error';
  } | null;
  onClose: () => void;
}

export default function Toast({ toast, onClose }: ToastProps) {
  if (!toast) return null;

  const isSuccess = toast.type !== 'error';

  return (
    <div className="fixed bottom-6 right-6 z-50 flex items-center gap-3 bg-white/95 backdrop-blur-md px-5 py-3.5 rounded-2xl shadow-2xl border border-slate-200 animate-in fade-in slide-in-from-bottom-5 duration-200">
      <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
        isSuccess ? 'bg-emerald-50 text-emerald-600' : 'bg-rose-50 text-rose-600'
      }`}>
        {isSuccess ? <CheckCircle2 className="w-5 h-5" /> : <AlertCircle className="w-5 h-5" />}
      </div>
      <div>
        <p className="text-xs font-bold text-slate-900">{toast.title}</p>
        <p className="text-xs text-slate-500 mt-0.5">{toast.message}</p>
      </div>
      <button 
        onClick={onClose}
        className="ml-3 text-slate-400 hover:text-slate-600 p-1 rounded-lg transition-colors"
      >
        <X className="w-4 h-4" />
      </button>
    </div>
  );
}
