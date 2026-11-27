import React from "react";
import { type User } from "../../auth/types/auth";

interface BannedUserRowProps {
  user: User;
  onUnban: (id: number) => void;
}

export const BannedUserRow: React.FC<BannedUserRowProps> = ({
  user,
  onUnban,
}) => (
  <tr className="flex flex-col md:table-row transition-all hover:bg-base-surface-200 group border-b border-base-border-subtle md:border-none p-6 md:p-0">
    <td className="md:p-6 mb-4 md:mb-0">
      <div className="flex items-center gap-3">
        <div className="w-9 h-9 bg-base-surface-300 border border-base-border-default flex items-center justify-center text-[11px] font-black text-base-text-400 group-hover:border-base-primary/30 transition-colors uppercase">
          {user.username.charAt(0)}
        </div>
        <div className="flex flex-col">
          <span className="font-bold text-base-text-100 text-sm tracking-tight">
            u/{user.username}
          </span>
          <span className="text-[10px] text-base-text-400 font-medium">
            ID: #{user.id}
          </span>
        </div>
      </div>
    </td>

    <td className="md:p-6 mb-3 md:mb-0">
      <span className="md:hidden text-[10px] font-black text-base-text-500 uppercase tracking-widest block mb-1">
        İhlal Nedeni:
      </span>
      <p
        className="text-base-text-300 text-sm max-w-full md:max-w-75xl truncate font-medium"
        title={user.status || "Kural İhlali"}
      >
        {user.status || "Kural İhlali"}
      </p>
    </td>

    <td className="md:p-6 mb-4 md:mb-0">
      <span className="md:hidden text-[10px] font-black text-base-text-500 uppercase tracking-widest block mb-1">
        Tarih:
      </span>
      <span className="text-base-text-400 text-xs font-mono">
        {new Date().toLocaleDateString()}
      </span>
    </td>

    <td className="md:p-6 text-right">
      <button
        className="w-full md:w-auto px-6 py-3 md:py-2.5 font-black text-[10px] transition-all bg-base-text-50 text-base-bg hover:bg-base-success hover:text-white uppercase tracking-widest"
        onClick={() => onUnban(user.id)}
      >
        BANI KALDIR
      </button>
    </td>
  </tr>
);
