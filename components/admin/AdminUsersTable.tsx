import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeaderCell,
} from "@/components/ui/Table";
import TableRow from "@/components/ui/TableRow";
import type { AdminClinicUser } from "@/store/slices/adminSlice";

const roleBadgeClass: Record<string, string> = {
  admin: "bg-purple-100 text-purple-700",
  doctor: "bg-teal-100 text-teal-700",
  receptionist: "bg-blue-100 text-blue-700",
  patient: "bg-gray-100 text-gray-600",
};

type AdminUsersTableProps = {
  users: AdminClinicUser[];
  isUsersLoading: boolean;
  usersError: string | null;
};

export default function AdminUsersTable({
  users,
  isUsersLoading,
  usersError,
}: AdminUsersTableProps) {
  return (
    <div className="rounded-xl bg-white shadow-sm">
      <div className="border-b border-gray-100 px-6 py-4">
        <h2 className="text-base font-semibold text-gray-800">
          Users in this clinic
        </h2>
      </div>

      {isUsersLoading && (
        <p className="px-6 py-4 text-sm text-gray-400">Loading users...</p>
      )}
      {usersError && (
        <p className="px-6 py-4 text-sm text-red-500">{usersError}</p>
      )}

      {users.length > 0 && (
        <Table>
          <TableHead>
            <tr className="border-b border-gray-100 text-left text-gray-500">
              <TableHeaderCell>Name</TableHeaderCell>
              <TableHeaderCell>Email</TableHeaderCell>
              <TableHeaderCell>Role</TableHeaderCell>
              <TableHeaderCell>Phone</TableHeaderCell>
            </tr>
          </TableHead>
          <TableBody>
            {users.map((user) => (
              <TableRow key={user.id}>
                <TableCell className="text-gray-800">{user.name}</TableCell>
                <TableCell className="text-gray-600">{user.email}</TableCell>
                <TableCell>
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-xs font-medium capitalize ${roleBadgeClass[user.role] ?? "bg-gray-100 text-gray-600"}`}
                  >
                    {user.role}
                  </span>
                </TableCell>
                <TableCell className="text-gray-500">
                  {user.phone ?? "—"}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      )}

      {!isUsersLoading && !usersError && users.length === 0 && (
        <p className="px-6 py-4 text-sm text-gray-400">
          No users in this clinic yet.
        </p>
      )}
    </div>
  );
}
