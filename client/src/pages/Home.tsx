import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Search, MapPin, ArrowRight, Briefcase, Clock, DollarSign, Locate } from "lucide-react";
import { Link, useLocation } from "wouter";
import { jobs } from "@/lib/mockData";
import heroImage from "@assets/generated_images/modern_diverse_professionals_in_bright_coworking_space.png";
import { motion } from "framer-motion";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";

export default function Home() {
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const [locationInput, setLocationInput] = useState("");
  const [isLocating, setIsLocating] = useState(false);

  const featuredJobs = jobs.slice(0, 4);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setLocation("/jobs");
  };

  const handleUseLocation = () => {
    setIsLocating(true);
    if ("geolocation" in navigator) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          // Mock reverse geocoding
          setTimeout(() => {
            setLocationInput("San Francisco, CA");
            setIsLocating(false);
            toast({
              title: "Location Found",
              description: "We've detected your location as San Francisco, CA",
            });
          }, 1000);
        },
        (error) => {
          setIsLocating(false);
          toast({
            variant: "destructive",
            title: "Location Error",
            description: "Could not access your location. Please enter it manually.",
          });
        }
      );
    } else {
      setIsLocating(false);
      toast({
        variant: "destructive",
        title: "Not Supported",
        description: "Geolocation is not supported by your browser.",
      });
    }
  };

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-muted/20 pt-16 pb-24 md:pt-24 md:pb-32">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div className="space-y-8 z-10">
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
              >
                <Badge variant="outline" className="mb-4 px-4 py-1.5 border-primary/20 text-primary bg-primary/5 rounded-full text-sm">
                  #1 Job Search Platform
                </Badge>
                <h1 className="text-4xl md:text-6xl font-heading font-bold leading-[1.1] text-foreground">
                  Find Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-purple-600">Dream Job</span><br />
                  Near You
                </h1>
                <p className="text-lg md:text-xl text-muted-foreground max-w-lg mt-4">
                  Smart, location-based job search to connect you with the best opportunities around your city.
                </p>
              </motion.div>

              <motion.form 
                onSubmit={handleSearch}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="flex flex-col sm:flex-row gap-3 p-2 bg-white dark:bg-card rounded-xl shadow-lg border border-border/50"
              >
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground w-5 h-5" />
                  <Input 
                    placeholder="Job title or keyword" 
                    className="pl-10 border-0 shadow-none focus-visible:ring-0 bg-transparent h-12" 
                  />
                </div>
                <div className="w-px bg-border hidden sm:block my-2"></div>
                <div className="relative flex-1">
                  <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground w-5 h-5" />
                  <Input 
                    placeholder="City or zip code" 
                    className="pl-10 pr-10 border-0 shadow-none focus-visible:ring-0 bg-transparent h-12" 
                    value={locationInput}
                    onChange={(e) => setLocationInput(e.target.value)}
                  />
                  <Button 
                    type="button"
                    size="icon"
                    variant="ghost"
                    className="absolute right-2 top-1/2 -translate-y-1/2 hover:bg-primary/10 hover:text-primary"
                    onClick={handleUseLocation}
                    disabled={isLocating}
                  >
                    <Locate className={`w-4 h-4 ${isLocating ? 'animate-spin' : ''}`} />
                  </Button>
                </div>
                <Button type="submit" size="lg" className="h-12 px-8 rounded-lg shadow-md shadow-primary/25">
                  Search
                </Button>
              </motion.form>

              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.4 }}
                className="flex items-center gap-4 text-sm text-muted-foreground"
              >
                <span className="font-medium text-foreground">Popular:</span>
                <div className="flex flex-wrap gap-2">
                  <Badge variant="secondary" className="cursor-pointer hover:bg-primary/10">Remote</Badge>
                  <Badge variant="secondary" className="cursor-pointer hover:bg-primary/10">Frontend</Badge>
                  <Badge variant="secondary" className="cursor-pointer hover:bg-primary/10">Design</Badge>
                </div>
              </motion.div>
            </div>

            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="relative"
            >
              <div className="absolute -inset-4 bg-gradient-to-r from-primary to-purple-600 rounded-[2rem] blur-2xl opacity-20"></div>
              <img 
                src={heroImage} 
                alt="Happy professionals" 
                className="relative rounded-[2rem] shadow-2xl object-cover w-full aspect-[4/3]"
              />
              
              {/* Floating cards */}
              <div className="absolute -left-8 top-12 bg-white dark:bg-card p-4 rounded-xl shadow-xl border border-border/50 max-w-[200px] hidden md:block animate-in fade-in slide-in-from-bottom-4 duration-1000 delay-500">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center text-green-600">
                    <Briefcase className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="font-bold text-sm">New Job!</p>
                    <p className="text-xs text-muted-foreground">Just posted</p>
                  </div>
                </div>
              </div>

              <div className="absolute -right-4 bottom-12 bg-white dark:bg-card p-4 rounded-xl shadow-xl border border-border/50 max-w-[200px] hidden md:block animate-in fade-in slide-in-from-bottom-4 duration-1000 delay-700">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-600">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="font-bold text-sm">Near You</p>
                    <p className="text-xs text-muted-foreground">24 jobs found</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 border-y bg-white dark:bg-card">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { label: "Jobs Posted", value: "10k+" },
              { label: "Companies", value: "500+" },
              { label: "Active Users", value: "50k+" },
              { label: "Hired", value: "25k+" },
            ].map((stat, index) => (
              <div key={index} className="space-y-2">
                <h3 className="text-3xl md:text-4xl font-heading font-bold text-primary">{stat.value}</h3>
                <p className="text-muted-foreground font-medium">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Jobs */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="text-3xl font-heading font-bold mb-4">Featured Opportunities</h2>
              <p className="text-muted-foreground max-w-xl">
                Explore the latest job openings from top companies tailored to your profile.
              </p>
            </div>
            <Link href="/jobs">
              <Button variant="outline" className="hidden md:flex gap-2">
                View All Jobs <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {featuredJobs.map((job) => (
              <Link key={job.id} href={`/jobs/${job.id}`}>
                <Card className="group hover:shadow-lg transition-all duration-300 border-border/60 cursor-pointer hover:-translate-y-1">
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex gap-4">
                        <div className={`w-12 h-12 rounded-lg ${job.logoColor} flex items-center justify-center text-white font-bold text-lg`}>
                          {job.company.charAt(0)}
                        </div>
                        <div>
                          <h3 className="font-bold text-lg group-hover:text-primary transition-colors">{job.title}</h3>
                          <p className="text-muted-foreground">{job.company}</p>
                        </div>
                      </div>
                      <Badge variant="secondary">{job.type}</Badge>
                    </div>
                    
                    <div className="flex flex-wrap gap-4 text-sm text-muted-foreground mb-6">
                      <div className="flex items-center gap-1">
                        <MapPin className="w-4 h-4" />
                        {job.location}
                      </div>
                      <div className="flex items-center gap-1">
                        <DollarSign className="w-4 h-4" />
                        {job.salary}
                      </div>
                      <div className="flex items-center gap-1">
                        <Clock className="w-4 h-4" />
                        {job.postedAt}
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-2">
                      {job.tags.map((tag) => (
                        <span key={tag} className="px-2.5 py-0.5 rounded-md bg-muted text-xs font-medium text-muted-foreground group-hover:bg-primary/10 group-hover:text-primary transition-colors">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>

          <div className="mt-8 text-center md:hidden">
            <Link href="/jobs">
              <Button className="w-full">View All Jobs</Button>
            </Link>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="relative rounded-3xl bg-primary overflow-hidden px-6 py-16 md:px-16 md:py-20 text-center md:text-left">
            <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=2000&q=80')] bg-cover bg-center opacity-10 mix-blend-overlay"></div>
            <div className="relative z-10 grid md:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-3xl md:text-4xl font-heading font-bold text-white mb-6">
                  Ready to start your career journey?
                </h2>
                <p className="text-primary-foreground/80 text-lg mb-8 max-w-md">
                  Create your profile today and let companies find you. Join thousands of professionals finding their dream jobs.
                </p>
                <div className="flex flex-col sm:flex-row gap-4">
                  <Link href="/auth">
                    <Button size="lg" variant="secondary" className="w-full sm:w-auto font-bold">
                      Create Free Account
                    </Button>
                  </Link>
                  <Link href="/jobs">
                    <Button size="lg" variant="outline" className="w-full sm:w-auto border-white/30 text-white hover:bg-white/10 hover:text-white">
                      Browse Jobs
                    </Button>
                  </Link>
                </div>
              </div>
              {/* Decoration */}
              <div className="hidden md:block relative">
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-white/20 rounded-full blur-3xl"></div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
