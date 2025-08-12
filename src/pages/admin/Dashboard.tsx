import SEO from "@/components/SEO";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Link } from "react-router-dom";

const kpis = [
  { label: "Total Users", value: "1,248" },
  { label: "Vendors", value: "82" },
  { label: "Pending Approvals", value: "7" },
];

const pendingVendors = [
  { id: "V-1021", name: "GreenGrocers", category: "Groceries", city: "Pune" },
  { id: "V-1022", name: "FreshBakes", category: "Bakery", city: "Mumbai" },
  { id: "V-1023", name: "TechFix", category: "Repairs", city: "Delhi" },
];

export default function Dashboard() {
  return (
    <div className="space-y-8">
      <SEO title="Dashboard – Admin Panel" description="Overview of users and vendors with quick insights." />
      <section>
        <h1 className="text-2xl md:text-3xl font-semibold">Overview</h1>
        <p className="text-muted-foreground mt-1">Quick snapshot of activity across the platform.</p>
      </section>

      <section className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {kpis.map((k) => (
          <Card key={k.label} className="hover:shadow transition-shadow">
            <CardHeader>
              <CardTitle className="text-base text-muted-foreground">{k.label}</CardTitle>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="text-3xl font-bold">{k.value}</div>
            </CardContent>
          </Card>
        ))}
      </section>

      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-semibold">Pending Vendors</h2>
          <Button asChild variant="outline" size="sm">
            <Link to="/admin/vendors">View all</Link>
          </Button>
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
              </tr>
            </thead>
            <tbody>
              {pendingVendors.map((v) => (
                <tr key={v.id} className="border-t">
                  <td className="p-3 font-medium">{v.id}</td>
                  <td className="p-3">{v.name}</td>
                  <td className="p-3">{v.category}</td>
                  <td className="p-3">{v.city}</td>
                  <td className="p-3"><Badge>Pending</Badge></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
