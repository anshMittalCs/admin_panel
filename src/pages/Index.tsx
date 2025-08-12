import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import SEO from "@/components/SEO";

const Index = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-background">
      <SEO title="Admin Panel – Vendor Management" description="Modern admin panel UI to manage users and vendors efficiently." />
      <div className="container mx-auto px-6 py-16 text-center">
        <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">Admin Panel for Vendor Management</h1>
        <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
          A clean, fast interface to manage users, approve vendors, and control access.
        </p>
        <div className="flex items-center justify-center gap-4">
          <Button asChild variant="hero">
            <Link to="/admin/dashboard">Open Admin Panel</Link>
          </Button>
          <Button asChild variant="outline">
            <Link to="/admin/vendors">Review Vendors</Link>
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
          <Card className="shadow-sm">
            <CardHeader>
              <CardTitle>Role-Based Access</CardTitle>
            </CardHeader>
            <CardContent className="text-muted-foreground">Superadmin, Ops Admin, Vendor Onboarding, Marketing</CardContent>
          </Card>
          <Card className="shadow-sm">
            <CardHeader>
              <CardTitle>Fast Vendor Approvals</CardTitle>
            </CardHeader>
            <CardContent className="text-muted-foreground">Approve, reject, or request edits in one place.</CardContent>
          </Card>
          <Card className="shadow-sm">
            <CardHeader>
              <CardTitle>Search & Filters</CardTitle>
            </CardHeader>
            <CardContent className="text-muted-foreground">Filter by role, status, location for clarity.</CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Index;
