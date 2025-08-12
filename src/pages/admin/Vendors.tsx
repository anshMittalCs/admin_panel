import SEO from "@/components/SEO";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useMemo, useState } from "react";

const MOCK_VENDORS = [
  { id: "V-1021", name: "GreenGrocers", category: "Groceries", city: "Pune", status: "pending" },
  { id: "V-1022", name: "FreshBakes", category: "Bakery", city: "Mumbai", status: "approved" },
  { id: "V-1023", name: "TechFix", category: "Repairs", city: "Delhi", status: "pending" },
  { id: "V-1024", name: "DailyDairy", category: "Dairy", city: "Bengaluru", status: "rejected" },
];

export default function Vendors() {
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState<string>("all");

  const vendors = useMemo(() => {
    return MOCK_VENDORS.filter((v) =>
      (status === "all" || v.status === status) &&
      (query === "" || v.name.toLowerCase().includes(query.toLowerCase()))
    );
  }, [query, status]);

  return (
    <div className="space-y-6">
      <SEO title="Vendors – Admin Panel" description="Review, approve, or reject vendor registrations." />
      <h1 className="text-2xl font-semibold">Vendor Management</h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        <Input placeholder="Search vendors..." value={query} onChange={(e) => setQuery(e.target.value)} />
        <Select onValueChange={setStatus} defaultValue="all">
          <SelectTrigger>
            <SelectValue placeholder="Status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All</SelectItem>
            <SelectItem value="pending">Pending</SelectItem>
            <SelectItem value="approved">Approved</SelectItem>
            <SelectItem value="rejected">Rejected</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="overflow-hidden rounded-md border">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-muted/50 text-left">
              <th className="p-3">ID</th>
              <th className="p-3">Vendor</th>
              <th className="p-3">Category</th>
              <th className="p-3">City</th>
              <th className="p-3">Status</th>
              <th className="p-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {vendors.map((v) => (
              <tr key={v.id} className="border-t">
                <td className="p-3 font-medium">{v.id}</td>
                <td className="p-3">{v.name}</td>
                <td className="p-3">{v.category}</td>
                <td className="p-3">{v.city}</td>
                <td className="p-3">
                  <Badge variant={v.status === "approved" ? "default" : v.status === "pending" ? "secondary" : "destructive"}>
                    {v.status}
                  </Badge>
                </td>
                <td className="p-3">
                  <div className="flex gap-2 justify-end">
                    <Button size="sm" variant="outline">Approve</Button>
                    <Button size="sm" variant="ghost">Reject</Button>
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
