import React, { useState } from "react";
import { type ReportResponse } from "../types/types";
import { ReportRow } from "./ReportRow";
import { ReportModal } from "./ReportModal";

interface ReportsTableProps {
  reports: ReportResponse[];
  onApprove: (id: number) => void;
  onReject: (id: number) => void;
  onDeletePost: (id: number) => void;
  onBanUser: (userId: number) => void;
}

const ReportsTable: React.FC<ReportsTableProps> = ({
  reports,
  onApprove,
  onReject,
  onDeletePost,
  onBanUser,
}) => {
  const [selectedReport, setSelectedReport] = useState<ReportResponse | null>(
    null,
  );

  return (
    <section className="select-none w-full">
      <div className="overflow-hidden bg-base-surface-50 border border-base-border-default shadow-sm">
        <table className="w-full border-collapse text-left">
          <thead className="hidden md:table-header-group">
            <tr className="bg-base-surface-100 border-b border-base-border-default">
              {["DOSYA NO", "ŞÜPHELİ", "İHLAL TÜRÜ", "DURUM", "EYLEM"].map(
                (head, i) => (
                  <th
                    key={head}
                    className={`p-5 font-black text-[11px] tracking-widest text-base-text-400 uppercase ${
                      i === 4 ? "text-right" : ""
                    }`}
                  >
                    {head}
                  </th>
                ),
              )}
            </tr>
          </thead>

          <tbody className="flex flex-col md:table-row-group divide-y divide-base-border-subtle">
            {reports.length > 0 ? (
              reports.map((report) => (
                <ReportRow
                  key={report.id}
                  report={report}
                  onInspect={setSelectedReport}
                />
              ))
            ) : (
              <tr>
                <td
                  colSpan={5}
                  className="p-10 text-center text-base-text-400 text-sm italic"
                >
                  Görüntülenecek rapor bulunamadı.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {selectedReport && (
        <ReportModal
          report={selectedReport}
          onClose={() => setSelectedReport(null)}
          onApprove={onApprove}
          onReject={onReject}
          onDeletePost={onDeletePost}
          onBanUser={onBanUser}
        />
      )}
    </section>
  );
};

export default ReportsTable;
