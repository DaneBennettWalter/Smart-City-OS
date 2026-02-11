import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import VintageButton from "@/components/ui/VintageButton";
import { Lock, FileText, TrendingUp, Calendar, Download } from "lucide-react";
import logo from "@assets/HSM_1765151033540.png";

// Simple client-side protection credentials
const CREDENTIALS = {
  username: "homestead",
  password: "smtx2024" // In a real app, never do this. Use backend auth.
};

const loginSchema = z.object({
  username: z.string().min(1, "Username is required"),
  password: z.string().min(1, "Password is required"),
});

export default function Investors() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [error, setError] = useState("");

  const form = useForm<z.infer<typeof loginSchema>>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      username: "",
      password: "",
    },
  });

  function onLogin(data: z.infer<typeof loginSchema>) {
    if (data.username === CREDENTIALS.username && data.password === CREDENTIALS.password) {
      setIsAuthenticated(true);
      setError("");
    } else {
      setError("Invalid credentials. Please try again.");
    }
  }

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-tex-oak flex flex-col items-center justify-center p-4">
        <div className="mb-8 text-center">
          <img 
            src={logo} 
            alt="Homestead San Marcos" 
            className="h-24 w-24 object-contain mx-auto mb-6 opacity-90 grayscale brightness-200 contrast-125" 
          />
          <h1 className="font-heading-western text-4xl text-tex-cream mb-2">Investor Portal</h1>
          <p className="text-tex-dawn/60 font-heading-main tracking-widest uppercase">Restricted Access</p>
        </div>

        <Card className="w-full max-w-md bg-tex-cream border-4 border-tex-clay shadow-2xl">
          <CardHeader className="text-center pb-2">
            <div className="mx-auto bg-tex-oak/10 p-3 rounded-full w-fit mb-4">
              <Lock className="w-6 h-6 text-tex-oak" />
            </div>
            <CardTitle className="font-heading-main text-2xl text-tex-oak">Enter Credentials</CardTitle>
            <CardDescription>Please log in to view the financial model.</CardDescription>
          </CardHeader>
          <CardContent>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onLogin)} className="space-y-4">
                <FormField
                  control={form.control}
                  name="username"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-tex-oak font-bold">Username</FormLabel>
                      <FormControl>
                        <Input {...field} className="bg-white border-tex-oak/20" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="password"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-tex-oak font-bold">Password</FormLabel>
                      <FormControl>
                        <Input type="password" {...field} className="bg-white border-tex-oak/20" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                {error && <p className="text-red-600 text-sm font-bold text-center">{error}</p>}
                <VintageButton type="submit" className="w-full">
                  Access Portal
                </VintageButton>
              </form>
            </Form>
          </CardContent>
        </Card>
        
        <p className="mt-8 text-tex-cream/40 text-sm">
          &copy; {new Date().getFullYear()} Homestead San Marcos. Confidential.
        </p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-tex-cream font-body text-tex-oak pb-24">
      {/* Portal Header */}
      <header className="bg-tex-oak text-tex-cream py-6 border-b-4 border-tex-clay sticky top-0 z-50">
        <div className="container mx-auto px-4 flex justify-between items-center">
          <div className="flex items-center gap-4">
            <img 
              src={logo} 
              alt="Logo" 
              className="h-10 w-10 object-contain grayscale brightness-200" 
            />
            <div>
              <h1 className="font-heading-western text-xl leading-none">Investor Portal</h1>
              <p className="text-xs text-tex-dawn/60 uppercase tracking-widest">Confidential</p>
            </div>
          </div>
          <button 
            onClick={() => setIsAuthenticated(false)}
            className="text-sm font-bold uppercase tracking-wider text-tex-dawn hover:text-white"
          >
            Log Out
          </button>
        </div>
      </header>

      <main className="container mx-auto px-4 py-12 max-w-5xl">
        <div className="flex justify-between items-end mb-12 border-b-2 border-tex-oak/10 pb-6">
          <div>
            <h2 className="font-heading-main text-5xl text-tex-oak mb-2">Project Overview</h2>
            <p className="text-tex-oak/60 text-lg">Homestead San Marcos • Mixed-Use Development</p>
          </div>
          <VintageButton size="sm" variant="outline" className="hidden md:block">
            <span className="flex items-center gap-2"><Download size={16}/> Download PDF Packet</span>
          </VintageButton>
        </div>

        {/* Dashboard Grid */}
        <div className="grid md:grid-cols-3 gap-6 mb-12">
          <Card className="bg-white border-2 border-tex-oak/10 shadow-sm">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 font-heading-main text-tex-clay">
                <TrendingUp size={20} /> Projected ROI
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-4xl font-heading-slab text-tex-oak">390%</p>
              <p className="text-sm text-tex-oak/60 mt-1">Total Return on Investment</p>
            </CardContent>
          </Card>
          
          <Card className="bg-white border-2 border-tex-oak/10 shadow-sm">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 font-heading-main text-tex-clay">
                <FileText size={20} /> Cash Invested
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-4xl font-heading-slab text-tex-oak">$509k</p>
              <p className="text-sm text-tex-oak/60 mt-1">Total Cash Invested</p>
            </CardContent>
          </Card>

          <Card className="bg-white border-2 border-tex-oak/10 shadow-sm">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 font-heading-main text-tex-clay">
                <Calendar size={20} /> Land Acquired
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-4xl font-heading-slab text-tex-oak">Fall '25</p>
              <p className="text-sm text-tex-oak/60 mt-1">Project Inception</p>
            </CardContent>
          </Card>
        </div>

        {/* Development Timeline */}
        <div className="bg-white p-8 border border-tex-oak/10 shadow-sm mb-12">
          <h3 className="font-heading-western text-2xl mb-8 text-tex-oak">Development Phases</h3>
          <div className="space-y-8 relative before:absolute before:left-2 md:before:left-[8.5rem] before:top-2 before:bottom-2 before:w-0.5 before:bg-tex-oak/20">
            {[
              { year: "Fall 2025", title: "Land Acquisition", status: "Complete" },
              { year: "Phase 1", title: "14 Homes + 14 RV Pads", status: "In Progress" },
              { year: "Refinance", title: "Capital Extraction ($3.5M Valuation)", status: "Projected" },
              { year: "Phase 2", title: "75 Tiny Homes (Self-Funded)", status: "Future" }
            ].map((item, i) => (
              <div key={i} className="flex flex-col md:flex-row gap-4 md:gap-8 relative">
                <div className="font-heading-main text-xl text-tex-clay w-32 flex-shrink-0 bg-white z-10 md:text-right">
                  {item.year}
                </div>
                <div className="absolute left-2 md:left-[8.5rem] top-1.5 w-3 h-3 bg-tex-oak rounded-full -translate-x-1.5 ring-4 ring-white" />
                <div className="pl-6 md:pl-0">
                  <h4 className="font-bold text-lg">{item.title}</h4>
                  <span className="inline-block bg-tex-oak/5 text-tex-oak/70 text-xs px-2 py-1 rounded mt-1 uppercase tracking-wider font-bold">
                    {item.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Investment Details */}
        <div className="grid md:grid-cols-2 gap-8">
          <div className="bg-white p-8 border border-tex-oak/10">
            <h3 className="font-heading-western text-2xl mb-6 text-tex-oak">Financial Model Highlights</h3>
            <ul className="space-y-4">
              <li className="flex justify-between border-b border-dashed border-tex-oak/20 pb-2">
                <span>Total Cash Invested</span>
                <span className="font-bold">$509,093</span>
              </li>
              <li className="flex justify-between border-b border-dashed border-tex-oak/20 pb-2">
                <span>Phase 1 Stabilized NOI</span>
                <span className="font-bold">$264,400/yr</span>
              </li>
              <li className="flex justify-between border-b border-dashed border-tex-oak/20 pb-2">
                <span>Phase 1 Appraised Value</span>
                <span className="font-bold">$3,500,000</span>
              </li>
              <li className="flex justify-between border-b border-dashed border-tex-oak/20 pb-2">
                <span>Stabilized DSCR</span>
                <span className="font-bold">3.62x</span>
              </li>
               <li className="flex justify-between border-b border-dashed border-tex-oak/20 pb-2">
                <span>Cash-on-Cash Return</span>
                <span className="font-bold">108% Annually</span>
              </li>
            </ul>
          </div>
          
          <div className="bg-tex-oak text-tex-cream p-8">
            <h3 className="font-heading-western text-2xl mb-6 text-tex-dawn">Contact Investment Team</h3>
            <p className="mb-6 opacity-80">
              For full access to the data room and legal documents, please contact us.
            </p>
            <div className="space-y-2 font-heading-main text-xl">
              <p>John Mark Slack</p>
              <p className="text-tex-dawn">Homestead San Marcos</p>
              <p className="mt-4 pt-4 border-t border-tex-cream/10">John@homesteadSMTX.com</p>
              <p>830-255-8733</p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
