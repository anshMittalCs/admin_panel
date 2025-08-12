import SEO from "@/components/SEO";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useMemo, useState } from "react";

const MOCK_USERS = [
  { id: "U-1001", name: "A. Sharma", role: "superadmin", status: "active" },
  { id: "U-1002", name: "R. Patel", role: "ops-admin", status: "active" },
  { id: "U-1003", name: "K. Rao", role: "vendor-onboarding", status: "suspended" },
  { id: "U-1004", name: "M. Singh", role: "marketing", status: "active" },
];

export default function Users() {
  const [query, setQuery] = useState("");
  const [role, setRole] = useState<string>("all");
  const [status, setStatus] = useState<string>("all");

  const users = useMemo(() => {
    return MOCK_USERS.filter((u) =>
      (role === "all" || u.role === role) &&
      (status === "all" || u.status === status) &&
      (query === "" || u.name.toLowerCase().includes(query.toLowerCase()))
    );
  }, [query, role, status]);

  return (
    <div className="space-y-6">
      <SEO title="Users – Admin Panel" description="Manage registered users, roles and statuses." />
      <h1 className="text-2xl font-semibold">User Management</h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        <Input placeholder="Search users..." value={query} onChange={(e) => setQuery(e.target.value)} />
        <Select onValueChange={setRole} defaultValue="all">
          <SelectTrigger>
            <SelectValue placeholder="Role" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All roles</SelectItem>
            <SelectItem value="superadmin">Superadmin</SelectItem>
            <SelectItem value="ops-admin">Ops Admin</SelectItem>
            <SelectItem value="vendor-onboarding">Vendor Onboarding</SelectItem>
            <SelectItem value="marketing">Marketing</SelectItem>
          </SelectContent>
        </Select>
        <Select onValueChange={setStatus} defaultValue="all">
          <SelectTrigger>
            <SelectValue placeholder="Status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All status</SelectItem>
            <SelectItem value="active">Active</SelectItem>
            <SelectItem value="suspended">Suspended</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="overflow-hidden rounded-md border">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-muted/50 text-left">
              <th className="p-3">ID</th>
              <th className="p-3">Name</th>
              <th className="p-3">Role</th>
              <th className="p-3">Status</th>
              <th className="p-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {users.map((u) => (
              <tr key={u.id} className="border-t">
                <td className="p-3 font-medium">{u.id}</td>
                <td className="p-3">{u.name}</td>
                <td className="p-3">{u.role}</td>
                <td className="p-3">
                  <Badge variant={u.status === "active" ? "default" : "secondary"}>{u.status}</Badge>
                </td>
                <td className="p-3">
                  <div className="flex gap-2 justify-end">
                    <Button variant="outline" size="sm">Impersonate</Button>
                    <Button variant="ghost" size="sm">Suspend</Button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
