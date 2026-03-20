"use client";

import { MdLogout } from "react-icons/md";

interface LogoutModalProps {
  onClose: () => void;
  onConfirm: () => void;
}

export default function LogoutModal({ onClose, onConfirm }: LogoutModalProps) {
  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Modal Card */}
      <div className="relative z-10 glass border border-white/10 rounded-3xl p-8 w-[340px] shadow-2xl flex flex-col items-center gap-6 text-center">
        {/* Icon */}
        <div className="w-16 h-16 rounded-full bg-red-500/10 border border-red-500/20 flex items-center justify-center shadow-lg shadow-red-500/10">
          <MdLogout className="w-8 h-8 text-red-400" />
        </div>

        {/* Text */}
        <div>
          <h3 className="text-xl font-bold text-white mb-2">Logout</h3>
          <p className="text-white/50 text-sm leading-relaxed">
            Do you want to log out?
          </p>
        </div>

        {/* Actions */}
        <div className="flex gap-3 w-full">
          <button
            onClick={onClose}
            className="flex-1 py-3 rounded-2xl border border-white/10 text-white/70 font-semibold text-sm hover:bg-white/10 transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={onConfirm}
            className="flex-1 py-3 rounded-2xl bg-red-500 hover:bg-red-600 text-white font-bold text-sm transition-colors shadow-lg shadow-red-500/30 active:scale-95"
          >
            Yes
          </button>
        </div>
      </div>
    </div>
  );
}
