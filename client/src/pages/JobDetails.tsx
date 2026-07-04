import { useParams, Link } from "wouter";
import { jobs } from "@/lib/mockData";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { 
  MapPin, 
  DollarSign, 
  Clock, 
  Briefcase, 
  Globe, 
  ChevronLeft, 
  Share2, 
  Bookmark 
} from "lucide-react";
import NotFound from "./not-found";
import { useToast } from "@/hooks/use-toast";

export default function JobDetails() {
  const { id } = useParams();
  const { toast } = useToast();
  
  const job = jobs.find((j) => j.id === Number(id));

  if (!job) return <NotFound />;

  const handleApply = () => {
    toast({
      title: "Application Started",
      description: `You are applying for ${job.title} at ${job.company}.`,
    });
  };

  const handleSave = () => {
    toast({
      title: "Job Saved",
      description: "This job has been added to your saved list.",
    });
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <Link href="/jobs">
        <Button variant="ghost" className="mb-6 pl-0 hover:pl-2 transition-all text-muted-foreground">
          <ChevronLeft className="w-4 h-4 mr-1" /> Back to Jobs
        </Button>
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-8">
          {/* Header Card */}
          <Card className="overflow-hidden">
            <div className="h-32 bg-gradient-to-r from-primary/10 to-purple-500/10"></div>
            <CardContent className="pt-0 pb-8 px-8">
              <div className="flex flex-col sm:flex-row gap-6 items-start -mt-12">
                <div className={`w-24 h-24 rounded-2xl ${job.logoColor} flex items-center justify-center text-white font-bold text-4xl shadow-lg border-4 border-background`}>
                  {job.company.charAt(0)}
                </div>
                <div className="flex-1 pt-2 space-y-2">
                  <h1 className="text-3xl font-heading font-bold text-foreground">{job.title}</h1>
                  <div className="flex flex-wrap items-center gap-4 text-muted-foreground">
                    <span className="font-medium text-foreground">{job.company}</span>
                    <span className="w-1 h-1 bg-muted-foreground rounded-full"></span>
                    <span className="flex items-center gap-1"><MapPin className="w-4 h-4" /> {job.location}</span>
                    <span className="w-1 h-1 bg-muted-foreground rounded-full"></span>
                    <span className="flex items-center gap-1"><Clock className="w-4 h-4" /> {job.postedAt}</span>
                  </div>
                </div>
                <div className="flex gap-2 pt-4 sm:pt-12">
                  <Button variant="outline" size="icon" onClick={handleSave}>
                    <Bookmark className="w-4 h-4" />
                  </Button>
                  <Button variant="outline" size="icon">
                    <Share2 className="w-4 h-4" />
                  </Button>
                </div>
              </div>

              <div className="mt-8 flex flex-wrap gap-3">
                <Badge variant="secondary" className="px-3 py-1 text-sm font-medium">
                  {job.type}
                </Badge>
                <Badge variant="outline" className="px-3 py-1 text-sm font-medium border-primary/20 text-primary bg-primary/5">
                  {job.salary}
                </Badge>
                <Badge variant="outline" className="px-3 py-1 text-sm font-medium">
                  On-site
                </Badge>
              </div>
            </CardContent>
          </Card>

          {/* Job Description */}
          <div className="space-y-6">
            <section>
              <h2 className="text-xl font-heading font-bold mb-4">About the Role</h2>
              <p className="text-muted-foreground leading-relaxed">
                {job.description}
                <br /><br />
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-heading font-bold mb-4">Requirements</h2>
              <ul className="space-y-3">
                {job.requirements.map((req, index) => (
                  <li key={index} className="flex items-start gap-3 text-muted-foreground">
                    <div className="w-1.5 h-1.5 rounded-full bg-primary mt-2"></div>
                    {req}
                  </li>
                ))}
                <li className="flex items-start gap-3 text-muted-foreground">
                  <div className="w-1.5 h-1.5 rounded-full bg-primary mt-2"></div>
                  Bachelor's degree in Computer Science or related field
                </li>
                <li className="flex items-start gap-3 text-muted-foreground">
                  <div className="w-1.5 h-1.5 rounded-full bg-primary mt-2"></div>
                  Experience working in an Agile environment
                </li>
              </ul>
            </section>
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          <Card>
            <CardContent className="p-6 space-y-6">
              <h3 className="font-heading font-bold text-lg">Overview</h3>
              
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
                    <DollarSign className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">Salary</p>
                    <p className="font-semibold">{job.salary}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-lg bg-blue-500/10 flex items-center justify-center text-blue-600">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">Location</p>
                    <p className="font-semibold">{job.location}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-lg bg-purple-500/10 flex items-center justify-center text-purple-600">
                    <Briefcase className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">Job Type</p>
                    <p className="font-semibold">{job.type}</p>
                  </div>
                </div>
              </div>

              <Separator />

              <Button size="lg" className="w-full font-bold shadow-lg shadow-primary/25" onClick={handleApply}>
                Apply Now
              </Button>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <h3 className="font-heading font-bold text-lg mb-4">Company Info</h3>
              <div className="flex items-center gap-3 mb-4">
                <div className={`w-10 h-10 rounded-lg ${job.logoColor} flex items-center justify-center text-white font-bold`}>
                  {job.company.charAt(0)}
                </div>
                <div>
                  <p className="font-bold">{job.company}</p>
                  <Link href="#" className="text-sm text-primary hover:underline flex items-center gap-1">
                    Visit website <Globe className="w-3 h-3" />
                  </Link>
                </div>
              </div>
              <p className="text-sm text-muted-foreground">
                We are a fast-growing technology company focused on innovation and delivering value to our customers.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
