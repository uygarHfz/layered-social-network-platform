import React from "react";
import { type ReportResponse } from "../types/types";
import { ReportStatusBadge } from "./ReportStatusBadge";

interface ReportModalProps {
  report: ReportResponse;
  onClose: () => void;
  onApprove: (id: number) => void;
  onReject: (id: number) => void;
  onDeletePost: (id: number) => void;
  onBanUser: (id: number) => void; // 🚀 1. DÜZELTME: Artık userId değil, id (Şikayet ID'si) bekliyoruz
}

export const ReportModal: React.FC<ReportModalProps> = ({
  report,
  onClose,
  onApprove,
  onReject,
  onDeletePost,
  onBanUser,
}) => (
  <div
    className="fixed inset-0 z-100 flex items-center justify-center p-4 bg-base-overlay backdrop-blur-md"
    onClick={onClose}
  >
    <div
      className="bg-base-surface-50 border border-base-border-strong w-full max-w-xl shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-200"
      onClick={(e) => e.stopPropagation()}
    >
      <div className="p-8 pb-6 border-b border-base-border-subtle flex justify-between items-start bg-base-surface-100">
        <div className="flex flex-col gap-1">
          <div className="flex items-center gap-4">
            <h3 className="text-2xl font-black text-base-text-50 tracking-tighter uppercase">
              DOSYA #{report.id}
            </h3>
            <ReportStatusBadge status={report.status} />
          </div>
          <span className="text-[10px] font-bold text-base-text-400 tracking-widest uppercase italic">
            Adli İnceleme Paneli
          </span>
        </div>
        <button
          onClick={onClose}
          className="w-10 h-10 flex items-center justify-center bg-base-surface-200 hover:bg-base-error hover:text-white transition-all font-black"
        >
          ✕
        </button>
      </div>

      <div className="p-8 space-y-8">
        <div className="grid grid-cols-2 gap-1 bg-base-border-default border border-base-border-strong overflow-hidden">
          <div className="bg-base-surface-50 p-6 text-center">
            <span className="block text-[9px] font-black text-base-text-400 uppercase mb-1 tracking-widest">
              Şikayetçi
            </span>
            <span className="text-base-text-100 font-bold text-md">
              @{report.reporterUsername}
            </span>
          </div>
          <div className="bg-base-surface-50 p-6 text-center border-l border-base-border-default">
            <span className="block text-[9px] font-black text-base-error uppercase mb-1 tracking-widest">
              Hedef Kullanıcı
            </span>
            <span className="text-base-error font-black text-md">
              @{report.reportedUsername}
            </span>
          </div>
        </div>

        <div className="space-y-3">
          <label className="text-[10px] font-black text-base-text-400 uppercase tracking-[0.3em] italic">
            İhlal Gerekçesi / Kanıt
          </label>
          <div className="bg-base-surface-100 border-l-4 border-base-primary p-6 text-sm text-base-text-100 italic shadow-inner">
            "{report.description || "Ek açıklama belirtilmemiş."}"
          </div>
        </div>
      </div>

      <div className="p-8 pt-0 flex flex-col gap-3">
        <div className="flex gap-3">
          {report.reportedPostId && (
            <button
              className="flex-1 py-4 font-black text-[11px] bg-base-error text-white hover:bg-red-700 transition-all uppercase tracking-widest"
              onClick={() => {
                onDeletePost(report.id);
                onClose();
              }}
            >
              GÖNDERİYİ SİL
            </button>
          )}
          <button
            className="flex-1 py-4 font-black text-[11px] bg-black text-white hover:bg-zinc-800 transition-all uppercase tracking-widest border border-white/10"
            onClick={() => {
              onBanUser(report.id); // 🚀 2. DÜZELTME: İşte asıl olay bu! reportedUserId yerine report.id gönderiyoruz.
              onClose();
            }}
          >
            KULLANICIYI YASAKLA
          </button>
        </div>

        <button
          className="w-full py-4 font-black text-[11px] bg-base-surface-200 text-base-text-200 hover:bg-base-surface-300 transition-all uppercase tracking-widest"
          onClick={() => {
            onReject(report.id); 
            onClose();
          }}
        >
          RAPORU REDDET VE KAPAT
        </button>
      </div>
    </div>
  </div>
);