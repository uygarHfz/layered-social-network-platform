import React from "react";
import { type ReportStatus } from "../types/types";

export const ReportStatusBadge: React.FC<{ status: ReportStatus }> = ({
  status,
}) => {
  const styles = {
    PENDING: "bg-base-warning-soft text-base-warning border-base-warning-soft",
    RESOLVED: "bg-base-success-soft text-base-success border-base-success-soft",
    REJECTED: "bg-base-error-soft text-base-error border-base-error-soft",
  };

  return (
    <span
      className={`px-2 py-1 rounded-md text-[9px] font-black tracking-wider uppercase border ${styles[status]}`}
    >
      {status}
    </span>
  );
};
