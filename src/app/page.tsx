import {
  Activity,
  AlertTriangle,
  ArrowRight,
  Banknote,
  Bell,
  Building2,
  CalendarCheck,
  CheckCircle2,
  ChevronRight,
  ClipboardList,
  Download,
  FileCheck2,
  FileText,
  Gauge,
  Home,
  Landmark,
  LockKeyhole,
  Mail,
  Menu,
  MessageSquareText,
  Phone,
  Search,
  ShieldCheck,
  UserCheck,
  Users,
  Wrench
} from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

const kpis = [
  { label: "Total units", value: "18,240", change: "+420 this quarter", icon: Building2 },
  { label: "Occupancy", value: "94.7%", change: "Dhaka estates at 97%", icon: Gauge },
  { label: "Rent collected", value: "৳12.8Cr", change: "89% of monthly target", icon: Banknote },
  { label: "Open requests", value: "312", change: "46 urgent SLA items", icon: Wrench }
];

const estates = [
  { name: "Mirpur Govt Housing Estate", district: "Dhaka", units: 2850, occupancy: 97, arrears: "৳18.4L", status: "Healthy" },
  { name: "Agrabad Officers Quarter", district: "Chattogram", units: 1210, occupancy: 91, arrears: "৳9.8L", status: "Watch" },
  { name: "Khalishpur Public Housing", district: "Khulna", units: 1788, occupancy: 88, arrears: "৳22.1L", status: "Action" },
  { name: "Uposhohor Estate", district: "Sylhet", units: 964, occupancy: 95, arrears: "৳4.7L", status: "Healthy" }
];

const workOrders = [
  { ticket: "WO-2408", unit: "MIR-B-07-12", issue: "Water leakage", priority: "Urgent", owner: "Rafiq Team", due: "2h 15m" },
  { ticket: "WO-2399", unit: "AGR-C-03-09", issue: "Circuit breaker", priority: "High", owner: "Electrical-2", due: "11h" },
  { ticket: "WO-2381", unit: "KHU-A-11-04", issue: "Stair railing", priority: "Medium", owner: "Civil-1", due: "2d" }
];

const applications = [
  { ref: "APP-2026-0419", applicant: "Nusrat Jahan", type: "2BR", district: "Dhaka", status: "Under Review" },
  { ref: "APP-2026-0397", applicant: "Md. Tahmid Hasan", type: "1BR", district: "Rajshahi", status: "Waitlisted" },
  { ref: "APP-2026-0372", applicant: "Ayesha Siddiqua", type: "3BR", district: "Chattogram", status: "Approved" }
];

const unitGrid = [
  "occupied",
  "occupied",
  "arrears",
  "vacant",
  "maintenance",
  "occupied",
  "occupied",
  "occupied",
  "reserved",
  "vacant",
  "occupied",
  "maintenance",
  "occupied",
  "occupied",
  "occupied",
  "arrears",
  "occupied",
  "vacant",
  "occupied",
  "occupied",
  "reserved",
  "occupied",
  "maintenance",
  "occupied"
];

const statusClass: Record<string, string> = {
  occupied: "bg-emerald-600",
  vacant: "bg-slate-300",
  maintenance: "bg-amber-500",
  arrears: "bg-red-500",
  reserved: "bg-sky-500"
};

export default function HomePage() {
  return (
    <main className="min-h-screen bg-[linear-gradient(180deg,#f8fafc_0%,#eef3f7_42%,#f8fafc_100%)]">
      <header className="sticky top-0 z-40 border-b bg-white/92 backdrop-blur">
        <div className="container flex h-16 items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-md bg-primary text-white">
              <Landmark className="h-5 w-5" aria-hidden="true" />
            </div>
            <div>
              <p className="text-base font-bold leading-tight">GovHouse</p>
              <p className="text-xs text-muted-foreground">Bangladesh Housing Authority</p>
            </div>
          </div>
          <nav className="hidden items-center gap-6 text-sm font-medium text-muted-foreground lg:flex" aria-label="Main navigation">
            <a className="text-foreground" href="#admin">Admin</a>
            <a href="#resident">Resident</a>
            <a href="#applications">Applications</a>
            <a href="#compliance">Compliance</a>
          </nav>
          <div className="flex items-center gap-2">
            <Button variant="outline" className="hidden sm:inline-flex">
              <Phone className="h-4 w-4" />
              OTP login
            </Button>
            <Button>
              Open portal
              <ArrowRight className="h-4 w-4" />
            </Button>
            <Button variant="ghost" size="icon" className="lg:hidden" aria-label="Open menu">
              <Menu className="h-5 w-5" />
            </Button>
          </div>
        </div>
      </header>

      <section className="container grid gap-8 py-8 lg:grid-cols-[1.05fr_0.95fr] lg:py-10">
        <div className="flex flex-col justify-center gap-6">
          <Badge variant="outline" className="w-fit border-primary/20 bg-white text-primary">
            Secure digital housing operations for Bangladesh
          </Badge>
          <div className="space-y-4">
            <h1 className="balanced max-w-3xl text-4xl font-bold leading-tight tracking-normal text-foreground sm:text-5xl">
              One platform for estates, tenants, rent, maintenance, and public service delivery.
            </h1>
            <p className="max-w-2xl text-lg leading-8 text-muted-foreground">
              Real-time oversight for housing officers, simple self-service for residents, and audit-ready workflows for every lease, payment, inspection, and work order.
            </p>
          </div>
          <figure className="overflow-hidden rounded-lg border bg-white shadow-soft">
            <img
              src="https://commons.wikimedia.org/wiki/Special:FilePath/National_Parliament_of_Bangladesh_25.jpg?width=900"
              alt="Jatiya Sangsad Bhaban in Dhaka, Bangladesh"
              className="h-44 w-full object-cover sm:h-56"
            />
            <figcaption className="px-4 py-2 text-xs text-muted-foreground">
              Jatiya Sangsad Bhaban, Dhaka. Photo: Asivechowdhury, CC BY-SA 4.0.
            </figcaption>
          </figure>
          <div className="grid gap-3 sm:grid-cols-3">
            {([
              ["WCAG 2.1 AA", ShieldCheck],
              ["RBAC + audit trails", LockKeyhole],
              ["Low-bandwidth ready", Activity]
            ] as const).map(([label, Icon]) => (
              <div key={label as string} className="flex items-center gap-2 rounded-lg border bg-white p-3 text-sm font-semibold">
                <Icon className="h-4 w-4 text-primary" />
                {label}
              </div>
            ))}
          </div>
        </div>

        <Card className="overflow-hidden">
          <div className="border-b bg-primary px-5 py-4 text-white">
            <div className="flex items-center justify-between gap-3">
              <div>
                <p className="text-sm text-white/75">Live command center</p>
                <h2 className="text-xl font-semibold">National Estate Overview</h2>
              </div>
              <Badge className="bg-white text-primary">April 2026</Badge>
            </div>
          </div>
          <CardContent className="space-y-5 p-5">
            <div className="grid grid-cols-2 gap-3">
              {kpis.map((item) => (
                <div key={item.label} className="rounded-lg border bg-white p-4">
                  <item.icon className="mb-3 h-5 w-5 text-primary" />
                  <p className="text-2xl font-bold">{item.value}</p>
                  <p className="text-xs text-muted-foreground">{item.label}</p>
                </div>
              ))}
            </div>
            <div className="rounded-lg border bg-white p-4">
              <div className="mb-3 flex items-center justify-between">
                <p className="font-semibold">Rent collection target</p>
                <span className="text-sm text-muted-foreground">89%</span>
              </div>
              <Progress value={89} />
              <div className="mt-4 grid grid-cols-6 items-end gap-2" aria-label="Monthly rent trend chart">
                {[58, 72, 64, 81, 76, 89].map((height, index) => (
                  <div key={height} className="flex h-28 items-end rounded-md bg-muted">
                    <div
                      className="w-full rounded-md bg-primary"
                      style={{ height: `${height}%` }}
                      aria-label={`Month ${index + 1}: ${height}%`}
                    />
                  </div>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>
      </section>

      <section id="admin" className="container grid gap-5 pb-10">
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {kpis.map((item) => (
            <Card key={item.label}>
              <CardHeader className="flex-row items-center justify-between space-y-0 pb-3">
                <CardDescription>{item.label}</CardDescription>
                <item.icon className="h-5 w-5 text-primary" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{item.value}</div>
                <p className="mt-1 text-sm text-muted-foreground">{item.change}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="grid gap-5 xl:grid-cols-[1.35fr_0.65fr]">
          <Card>
            <CardHeader className="gap-4 md:flex-row md:items-center md:justify-between md:space-y-0">
              <div>
                <CardTitle>Estate Performance</CardTitle>
                <CardDescription>Occupancy, arrears, and operational status by district.</CardDescription>
              </div>
              <div className="relative w-full md:w-72">
                <Search className="pointer-events-none absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                <Input className="pl-9" placeholder="Search estate, district, tenant" />
              </div>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Estate</TableHead>
                    <TableHead>District</TableHead>
                    <TableHead>Units</TableHead>
                    <TableHead>Occupancy</TableHead>
                    <TableHead>Arrears</TableHead>
                    <TableHead>Status</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {estates.map((estate) => (
                    <TableRow key={estate.name}>
                      <TableCell className="font-semibold">{estate.name}</TableCell>
                      <TableCell>{estate.district}</TableCell>
                      <TableCell>{estate.units.toLocaleString()}</TableCell>
                      <TableCell>
                        <div className="flex min-w-28 items-center gap-2">
                          <Progress value={estate.occupancy} />
                          <span className="text-xs font-semibold">{estate.occupancy}%</span>
                        </div>
                      </TableCell>
                      <TableCell>{estate.arrears}</TableCell>
                      <TableCell>
                        <Badge
                          variant={
                            estate.status === "Healthy"
                              ? "success"
                              : estate.status === "Watch"
                                ? "warning"
                                : "destructive"
                          }
                        >
                          {estate.status}
                        </Badge>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Unit Grid</CardTitle>
              <CardDescription>Block B, Mirpur Estate. Visual status by floor.</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-6 gap-2">
                {unitGrid.map((status, index) => (
                  <div
                    key={`${status}-${index}`}
                    className={`aspect-square rounded-md ${statusClass[status]} shadow-sm`}
                    title={`Unit ${index + 1}: ${status}`}
                  />
                ))}
              </div>
              <div className="mt-5 grid grid-cols-2 gap-2 text-xs text-muted-foreground">
                {Object.entries(statusClass).map(([status, color]) => (
                  <div key={status} className="flex items-center gap-2 capitalize">
                    <span className={`h-3 w-3 rounded-sm ${color}`} />
                    {status}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid gap-5 xl:grid-cols-3">
          <Card className="xl:col-span-2">
            <CardHeader className="gap-3 md:flex-row md:items-center md:justify-between md:space-y-0">
              <div>
                <CardTitle>Work Order Board</CardTitle>
                <CardDescription>SLA countdowns and technician assignment for active requests.</CardDescription>
              </div>
              <Button variant="outline">
                <Wrench className="h-4 w-4" />
                Create order
              </Button>
            </CardHeader>
            <CardContent className="grid gap-3 md:grid-cols-3">
              {workOrders.map((order) => (
                <div key={order.ticket} className="rounded-lg border bg-white p-4">
                  <div className="mb-3 flex items-start justify-between gap-3">
                    <div>
                      <p className="font-semibold">{order.ticket}</p>
                      <p className="text-sm text-muted-foreground">{order.unit}</p>
                    </div>
                    <Badge variant={order.priority === "Urgent" ? "destructive" : order.priority === "High" ? "warning" : "secondary"}>
                      {order.priority}
                    </Badge>
                  </div>
                  <p className="text-sm">{order.issue}</p>
                  <div className="mt-4 flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">{order.owner}</span>
                    <span className="font-semibold text-destructive">{order.due}</span>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          <Card id="applications">
            <CardHeader>
              <CardTitle>Application Queue</CardTitle>
              <CardDescription>Digital review states with timestamped decisions.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              {applications.map((item) => (
                <div key={item.ref} className="flex items-center justify-between gap-3 rounded-lg border bg-white p-3">
                  <div>
                    <p className="font-semibold">{item.applicant}</p>
                    <p className="text-xs text-muted-foreground">
                      {item.ref} • {item.district} • {item.type}
                    </p>
                  </div>
                  <ChevronRight className="h-4 w-4 text-muted-foreground" />
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </section>

      <section id="resident" className="border-y bg-white py-10">
        <div className="container grid gap-6 lg:grid-cols-[0.8fr_1.2fr]">
          <div className="space-y-4">
            <Badge variant="success" className="w-fit">Resident self-service</Badge>
            <h2 className="balanced text-3xl font-bold">A simpler portal for rent, repairs, documents, and reminders.</h2>
            <p className="text-muted-foreground">
              Residents can sign in with NID, application reference, password, or OTP, then complete the most common housing tasks from a phone.
            </p>
            <div className="grid gap-3 sm:grid-cols-2">
              {([
                ["Next rent due", "৳9,500 on 01 May", CalendarCheck],
                ["Lease status", "Active until Jun 2027", FileCheck2],
                ["Last payment", "Receipt RC-44908", CheckCircle2],
                ["Notifications", "3 unread updates", Bell]
              ] as const).map(([label, value, Icon]) => (
                <Card key={label as string}>
                  <CardContent className="p-4">
                    <Icon className="mb-3 h-5 w-5 text-primary" />
                    <p className="font-semibold">{value}</p>
                    <p className="text-sm text-muted-foreground">{label}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          <Card className="overflow-hidden">
            <div className="grid border-b md:grid-cols-3">
              {([
                ["My Home", Home],
                ["Rent & Payments", Banknote],
                ["Maintenance", Wrench]
              ] as const).map(([label, Icon], index) => (
                <button
                  key={label as string}
                  className={`flex items-center justify-center gap-2 border-b p-4 text-sm font-semibold md:border-b-0 md:border-r ${index === 0 ? "bg-accent text-accent-foreground" : "bg-white"}`}
                >
                  <Icon className="h-4 w-4" />
                  {label}
                </button>
              ))}
            </div>
            <CardContent className="grid gap-5 p-5 lg:grid-cols-[0.9fr_1.1fr]">
              <div className="rounded-lg border bg-muted/40 p-4">
                <div className="flex items-start gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-md bg-primary text-white">
                    <Home className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="font-semibold">Mirpur Govt Housing Estate</p>
                    <p className="text-sm text-muted-foreground">Block B, Unit 07-12, Dhaka</p>
                  </div>
                </div>
                <div className="mt-5 space-y-3 text-sm">
                  <div className="flex justify-between"><span>Monthly rent</span><strong>৳9,500</strong></div>
                  <div className="flex justify-between"><span>Lease end</span><strong>30 Jun 2027</strong></div>
                  <div className="flex justify-between"><span>Household</span><strong>4 members</strong></div>
                </div>
                <Button className="mt-5 w-full">
                  Pay current invoice
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </div>
              <div className="space-y-3">
                {([
                  ["Submit repair request", "Plumbing, electrical, structural, pest control", MessageSquareText],
                  ["Download documents", "Lease, receipts, official letters", Download],
                  ["Update profile", "Phone, email, emergency contact", UserCheck]
                ] as const).map(([title, copy, Icon]) => (
                  <button key={title as string} className="flex w-full items-center justify-between rounded-lg border bg-white p-4 text-left hover:bg-muted/40">
                    <span className="flex items-center gap-3">
                      <Icon className="h-5 w-5 text-primary" />
                      <span>
                        <span className="block font-semibold">{title}</span>
                        <span className="text-sm text-muted-foreground">{copy}</span>
                      </span>
                    </span>
                    <ChevronRight className="h-4 w-4 text-muted-foreground" />
                  </button>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      <section id="compliance" className="container grid gap-5 py-10 lg:grid-cols-3">
        <Card>
          <CardHeader>
            <CardTitle>Compliance & Audit</CardTitle>
            <CardDescription>Immutable logs for every administrative change.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {[
              ["Lease renewed", "Admin Officer • 10:24"],
              ["Waiver requested", "Supervisor approval pending"],
              ["Unit reassigned", "Before/after snapshot stored"]
            ].map(([title, meta]) => (
              <div key={title} className="flex items-center gap-3">
                <ShieldCheck className="h-5 w-5 text-success" />
                <div>
                  <p className="font-semibold">{title}</p>
                  <p className="text-sm text-muted-foreground">{meta}</p>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Inspection Calendar</CardTitle>
            <CardDescription>Routine, safety, and vacate inspections.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {["Routine inspection • Mirpur B", "Safety audit • Agrabad C", "Vacate checklist • Khulna A"].map((item) => (
              <div key={item} className="rounded-lg border bg-white p-3 text-sm font-medium">
                <CalendarCheck className="mr-2 inline h-4 w-4 text-primary" />
                {item}
              </div>
            ))}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Communications</CardTitle>
            <CardDescription>Announcements through portal, email, and optional SMS.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            <Input placeholder="Announcement title" />
            <div className="min-h-24 rounded-md border bg-white p-3 text-sm text-muted-foreground">
              Eid holiday office schedule and emergency repair contacts...
            </div>
            <div className="grid grid-cols-2 gap-3">
              <Button variant="outline">
                <Mail className="h-4 w-4" />
                Save draft
              </Button>
              <Button>
                <Bell className="h-4 w-4" />
                Send
              </Button>
            </div>
          </CardContent>
        </Card>
      </section>

      <footer className="border-t bg-white">
        <div className="container grid gap-4 py-6 text-sm text-muted-foreground md:grid-cols-3">
          <div className="flex items-center gap-2 font-semibold text-foreground">
            <Landmark className="h-4 w-4 text-primary" />
            GovHouse Bangladesh
          </div>
          <div className="flex items-center gap-2">
            <Users className="h-4 w-4" />
            Roles: Super Admin, Officer, Supervisor, Technician, Resident
          </div>
          <div className="flex items-center gap-2 md:justify-end">
            <FileText className="h-4 w-4" />
            PDF and Excel exports for ministry reporting
          </div>
        </div>
      </footer>
    </main>
  );
}
