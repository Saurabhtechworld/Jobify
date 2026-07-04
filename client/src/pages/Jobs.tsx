import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Checkbox } from "@/components/ui/checkbox";
import { Slider } from "@/components/ui/slider";
import { Separator } from "@/components/ui/separator";
import { Search, MapPin, DollarSign, Clock, Filter, SlidersHorizontal, Locate } from "lucide-react";
import { Link } from "wouter";
import { jobs } from "@/lib/mockData";
import { useState } from "react";
import { Sheet, SheetContent, SheetTrigger, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { useToast } from "@/hooks/use-toast";

export default function Jobs() {
  const [searchTerm, setSearchTerm] = useState("");
  const { toast } = useToast();

  const handleNearMe = () => {
    toast({
      title: "Filtering Nearby Jobs",
      description: "Showing jobs within 10km of San Francisco, CA",
    });
    // Mock behavior
  };

  const filteredJobs = jobs.filter(job => 
    job.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
    job.company.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const Filters = () => (
    <div className="space-y-8">
      <div>
        <h3 className="font-bold mb-4 flex items-center gap-2">
          <MapPin className="w-4 h-4" /> Location
        </h3>
        <div className="space-y-3">
          {["Remote", "San Francisco, CA", "New York, NY", "Austin, TX", "London, UK"].map((loc) => (
            <div key={loc} className="flex items-center space-x-2">
              <Checkbox id={`loc-${loc}`} />
              <label htmlFor={`loc-${loc}`} className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 cursor-pointer">
                {loc}
              </label>
            </div>
          ))}
        </div>
      </div>

      <Separator />

      <div>
        <h3 className="font-bold mb-4 flex items-center gap-2">
          <BriefcaseIcon className="w-4 h-4" /> Job Type
        </h3>
        <div className="space-y-3">
          {["Full-time", "Part-time", "Contract", "Internship"].map((type) => (
            <div key={type} className="flex items-center space-x-2">
              <Checkbox id={`type-${type}`} />
              <label htmlFor={`type-${type}`} className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 cursor-pointer">
                {type}
              </label>
            </div>
          ))}
        </div>
      </div>

      <Separator />

      <div>
        <h3 className="font-bold mb-4 flex items-center gap-2">
          <DollarSign className="w-4 h-4" /> Salary Range
        </h3>
        <Slider defaultValue={[50]} max={100} step={1} className="mb-2" />
        <div className="flex justify-between text-xs text-muted-foreground">
          <span>$0k</span>
          <span>$200k+</span>
        </div>
      </div>
    </div>
  );

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-heading font-bold">Find Jobs</h1>
          <p className="text-muted-foreground mt-1">Showing {filteredJobs.length} jobs based on your preferences</p>
        </div>
        
        <div className="flex w-full md:w-auto gap-2">
          <div className="relative flex-1 md:w-80">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground w-4 h-4" />
            <Input 
              placeholder="Search jobs, companies..." 
              className="pl-9" 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          
          <Button variant="outline" className="hidden md:flex gap-2" onClick={handleNearMe}>
            <Locate className="w-4 h-4" /> Near Me
          </Button>
          
          {/* Mobile Filter Trigger */}
          <div className="md:hidden">
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="outline" size="icon">
                  <SlidersHorizontal className="w-4 h-4" />
                </Button>
              </SheetTrigger>
              <SheetContent side="left">
                <SheetHeader className="mb-6">
                  <SheetTitle>Filters</SheetTitle>
                </SheetHeader>
                <Filters />
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
        {/* Desktop Sidebar */}
        <aside className="hidden md:block space-y-6">
          <div className="bg-card border rounded-xl p-6 sticky top-24">
            <Filters />
          </div>
        </aside>

        {/* Job List */}
        <div className="md:col-span-3 space-y-4">
          {filteredJobs.map((job) => (
            <Link key={job.id} href={`/jobs/${job.id}`}>
              <Card className="hover:shadow-md transition-all duration-200 cursor-pointer border-border/60">
                <CardContent className="p-6">
                  <div className="flex flex-col sm:flex-row gap-4">
                    <div className={`w-14 h-14 rounded-xl ${job.logoColor} flex-shrink-0 flex items-center justify-center text-white font-bold text-xl`}>
                      {job.company.charAt(0)}
                    </div>
                    
                    <div className="flex-1">
                      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-2 mb-2">
                        <div>
                          <h3 className="font-bold text-lg text-foreground hover:text-primary transition-colors">
                            {job.title}
                          </h3>
                          <div className="text-muted-foreground font-medium">{job.company}</div>
                        </div>
                        <Badge variant={job.type === "Full-time" ? "default" : "secondary"}>
                          {job.type}
                        </Badge>
                      </div>

                      <div className="flex flex-wrap gap-4 text-sm text-muted-foreground mb-4">
                        <div className="flex items-center gap-1.5">
                          <MapPin className="w-4 h-4" /> {job.location}
                        </div>
                        <div className="flex items-center gap-1.5">
                          <DollarSign className="w-4 h-4" /> {job.salary}
                        </div>
                        <div className="flex items-center gap-1.5">
                          <Clock className="w-4 h-4" /> {job.postedAt}
                        </div>
                      </div>

                      <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
                        {job.description}
                      </p>

                      <div className="flex flex-wrap gap-2">
                        {job.tags.map((tag) => (
                          <span key={tag} className="px-2.5 py-0.5 rounded-md bg-muted/50 text-xs font-medium text-muted-foreground border border-border">
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}

          {filteredJobs.length === 0 && (
            <div className="text-center py-20">
              <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mx-auto mb-4">
                <Search className="w-8 h-8 text-muted-foreground" />
              </div>
              <h3 className="text-lg font-bold mb-2">No jobs found</h3>
              <p className="text-muted-foreground">Try adjusting your search filters</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function BriefcaseIcon({ className }: { className?: string }) {
  return (
    <svg 
      xmlns="http://www.w3.org/2000/svg" 
      viewBox="0 0 24 24" 
      fill="none" 
      stroke="currentColor" 
      strokeWidth="2" 
      strokeLinecap="round" 
      strokeLinejoin="round" 
      className={className}
    >
      <rect width="20" height="14" x="2" y="7" rx="2" ry="2" />
      <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
    </svg>
  );
}
