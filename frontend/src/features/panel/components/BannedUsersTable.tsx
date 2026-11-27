import React from "react";
import type { User } from "../../auth/types/auth";
import { BannedUserRow } from "./BannedUserRow";

interface BannedUsersTableProps {
  bannedUsers: User[];
  onUnban: (id: number) => void;
}

const BannedUsersTable: React.FC<BannedUsersTableProps> = ({
  bannedUsers,
  onUnban,
}) => {
  return (
    <section className="select-none w-full">
      <div className="overflow-hidden bg-base-surface-50 border border-base-border-default shadow-sm">
        <table className="w-full border-collapse text-left">
          <thead className="hidden md:table-header-group">
            <tr className="bg-base-surface-100 border-b border-base-border-default">
              {["KULLANICI", "İHLAL NEDENİ", "İŞLEM TARİHİ", "AKSİYON"].map(
                (head, i) => (
                  <th
                    key={head}
                    className={`p-5 font-black text-[11px] tracking-widest text-base-text-400 uppercase ${
                      i === 3 ? "text-right" : ""
                    }`}
                  >
                    {head}
                  </th>
                ),
              )}
            </tr>
          </thead>

          <tbody className="flex flex-col md:table-row-group divide-y divide-base-border-subtle">
            {bannedUsers.length > 0 ? (
              bannedUsers.map((user) => (
                <BannedUserRow key={user.id} user={user} onUnban={onUnban} />
              ))
            ) : (
              <tr>
                <td
                  colSpan={4}
                  className="p-16 text-center text-base-text-400 text-sm italic font-medium"
                >
                  Kayıtlı kısıtlama bulunmuyor.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
};

export default BannedUsersTable;
