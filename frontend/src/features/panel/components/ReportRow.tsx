import React from "react";
import { type ReportResponse } from "../types/types";
import { ReportStatusBadge } from "./ReportStatusBadge";

interface ReportRowProps {
  report: ReportResponse;
  onInspect: (report: ReportResponse) => void;
}

export const ReportRow: React.FC<ReportRowProps> = ({ report, onInspect }) => (
  <tr className="flex flex-col md:table-row transition-all hover:bg-base-surface-200 group border-b border-base-border-subtle md:border-none p-4 md:p-0">
    <td className="md:p-6 text-xs font-mono text-base-text-400 mb-2 md:mb-0">
      <span className="md:hidden font-black text-base-text-500 mr-2">
        DOSYA:
      </span>
      #{report.id}
    </td>

    <td className="md:p-6 mb-4 md:mb-0">
      <div className="flex items-center gap-3">
        <div className="w-8 h-8 rounded-full bg-base-surface-300 flex items-center justify-center text-[10px] font-black text-base-text-400 border border-base-border-default">
          u/
        </div>
        <div className="flex flex-col">
          <span className="text-base-text-100 font-bold text-sm tracking-tight">
            {report.reportedUsername || "Bilinmiyor"}
          </span>
          <span className="md:hidden text-[10px] text-base-text-400 uppercase tracking-tighter">
            {report.reason}
          </span>
        </div>
      </div>
    </td>

    <td className="hidden md:table-cell md:p-6">
      <span className="inline-block max-w-30 truncate px-3 py-1.5 rounded-lg text-[10px] font-black bg-base-warning-soft text-base-warning border border-base-warning-soft/20 uppercase tracking-tighter">
        {report.reason}
      </span>
    </td>

    <td className="md:p-6 mb-4 md:mb-0">
      <ReportStatusBadge status={report.status} />
    </td>

    <td className="md:p-6 text-right">
      <button
        className="w-full md:w-10 h-12 md:h-10 flex items-center justify-center gap-2 rounded-xl bg-base-primary text-white hover:bg-base-primary-deep transition-all shadow-lg shadow-base-primary-soft group/btn"
        onClick={() => onInspect(report)}
      >
        <span className="md:hidden text-[10px] font-black uppercase tracking-widest">
          Dosyayı İncele
        </span>
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          className="group-hover/btn:rotate-12 transition-transform"
        >
          <circle cx="11" cy="11" r="8"></circle>
          <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
        </svg>
      </button>
    </td>
  </tr>
);
