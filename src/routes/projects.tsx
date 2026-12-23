import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowUpRight, Building2, Home, MapPin, Trees, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ProjectBuilding } from "@/components/ProjectBuilding";
import { projectCategories, projects } from "@/lib/projects";

export const Route = createFileRoute("/projects")({
  head: () => ({
    meta: [
      { title: "Projects — Padmavyuha Realty" },
      { name: "description", content: "Browse new projects, resale projects, lands and landlords projects at Padmavyuha Realty." },
      { property: "og:title", content: "Projects — Padmavyuha Realty" },
      { property: "og:description", content: "Explore new homes, resale properties, lands and landlords projects." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ProjectsPage,
});

const categoryIcons = { new: Building2, resale: Home, lands: Trees, landlords: Users };

function ProjectsPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="border-b border-gold/20 bg-navy text-ivory">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-6 py-5">
          <Link to="/" className="font-display text-xl">PADMAVYUHA <span className="text-gold">REALTY</span></Link>
          <Button asChild variant="ghost" className="text-ivory hover:bg-ivory/10 hover:text-gold">
            <Link to="/"><ArrowLeft /> Back to Home</Link>
          </Button>
        </div>
      </header>
      <main className="mx-auto max-w-7xl px-6 py-12 md:py-16">
        <p className="text-sm uppercase tracking-widest text-gold-deep">Padmavyuha Realty</p>
        <h1 className="mt-3 font-display text-5xl md:text-6xl">Our projects</h1>
        <Tabs defaultValue="new" className="mt-10">
          <TabsList aria-label="Project categories" className="grid h-auto w-full grid-cols-2 gap-2 rounded-lg bg-secondary p-2 md:w-fit md:grid-cols-4">
            {projectCategories.map((category) => {
              const Icon = categoryIcons[category.id];
              return <TabsTrigger key={category.id} value={category.id} className="min-h-12 gap-2 whitespace-normal px-3 py-3 text-left data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"><Icon className="size-4 shrink-0" />{category.label}</TabsTrigger>;
            })}
          </TabsList>
          {projectCategories.map((category) => {
            const listings = projects.filter((project) => project.category === category.id);
            const Icon = categoryIcons[category.id];
            return (
              <TabsContent key={category.id} value={category.id} className="mt-10">
                <div className="flex items-center justify-between gap-4 border-b border-border pb-5">
                  <h2 className="font-display text-3xl">{category.label}</h2>
                  <span className="text-sm text-muted-foreground">{listings.length} {listings.length === 1 ? "listing" : "listings"}</span>
                </div>
                {listings.length > 0 ? (
                  <div className="mt-7 grid gap-7 md:grid-cols-2 lg:grid-cols-3">
                    {listings.map((project) => (
                      <article key={project.name} className="group overflow-hidden rounded-lg border border-border bg-card transition duration-500 motion-safe:hover:-translate-y-1">
                        <div className="relative bg-navy px-6 pt-12">
                          <span className="absolute left-4 top-4 text-xs font-medium text-gold">{project.status}</span>
                          <ProjectBuilding floors={project.floors} />
                        </div>
                        <div className="p-6">
                          <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-muted-foreground"><span>{project.type}</span><span>Sample listing</span></div>
                          <h3 className="mt-2 font-display text-3xl">{project.name}</h3>
                          <p className="mt-2 flex items-center gap-2 text-sm text-muted-foreground"><MapPin className="size-4 shrink-0" />{project.place}</p>
                          <div className="mt-6 flex flex-wrap items-center justify-between gap-2 border-t border-border pt-4">
                            <span className="font-medium text-primary">{project.price}</span>
                            <Button asChild variant="link" className="px-0 text-gold-deep"><Link to="/" hash="contact">Enquire <ArrowUpRight /></Link></Button>
                          </div>
                        </div>
                      </article>
                    ))}
                  </div>
                ) : (
                  <div className="flex min-h-72 flex-col items-center justify-center py-12 text-center">
                    <Icon className="size-10 text-gold-deep" strokeWidth={1.25} />
                    <h3 className="mt-5 font-display text-2xl">No listings available yet</h3>
                    <Button asChild variant="outline" className="mt-6"><Link to="/" hash="contact">Contact Padmavyuha Realty <ArrowUpRight /></Link></Button>
                  </div>
                )}
              </TabsContent>
            );
          })}
        </Tabs>
      </main>
    </div>
  );
}