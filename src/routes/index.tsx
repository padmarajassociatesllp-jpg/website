import { createFileRoute, Link } from "@tanstack/react-router";
import { ClientOnly } from "@tanstack/react-router";
import { lazy, Suspense, useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { ProjectBuilding as Building } from "@/components/ProjectBuilding";
import { projects } from "@/lib/projects";
import {FaFacebookF,FaLinkedinIn,FaTelegramPlane,FaYoutube,} from "react-icons/fa";
import { Building2 } from "lucide-react";

const CityScene = lazy(() => import("../components/CityScene"));

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Padmavyuha Realty — Homes Built Around You" },
      { name: "description", content: "Premium apartments, villas and plots by Padmavyuha Realty. Explore projects, amenities and book a site visit." },
      { property: "og:title", content: "Padmavyuha Realty — Homes Built Around You" },
      { property: "og:description", content: "Premium apartments, villas and plots by Padmavyuha Realty." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Reveal({ children, className = "", delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => { if (e?.isIntersecting) { setShown(true); io.disconnect(); } }, { threshold: 0.15 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <div ref={ref} style={{ transitionDelay: `${delay}ms` }} className={`transition-all duration-1000 ease-out ${shown ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"} ${className}`}>
      {children}
    </div>
  );
}

function Counter({ to, suffix = "" }: { to: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [n, setN] = useState(0);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => {
      if (!e?.isIntersecting) return;
      io.disconnect();
      const start = performance.now();
      const tick = (t: number) => {
        const p = Math.min((t - start) / 1800, 1);
        setN(Math.round(to * (1 - Math.pow(1 - p, 3))));
        if (p < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    });
    io.observe(el);
    return () => io.disconnect();
  }, [to]);
  return <span ref={ref}>{n.toLocaleString("en-IN")}{suffix}</span>;
}

const amenities = [
  "Hassle-Free Registration",
  "10+ Documentation Checkpoints",
  "Owner-to-Client Relationships",
  "NRI Property Transactions",
  "18 Years of Experience",
];

function Index() {
  return (
    <div className="bg-background text-foreground">
      <header className="fixed inset-x-0 top-0 z-30 border-b border-border/40 bg-navy/70 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <a href="#top" className="flex items-center gap-3 text-ivory">
             <img
               src="/logo.png"
               alt="Padmavyuha Realty"
               className="h-14 w-14 rounded-full object-cover border-2 border-gold"
             />
           
             <span className="font-display text-xl tracking-[0.2em]">
               PADMAVYUHA <span className="text-gold">REALTY</span>
             </span>
           </a>
          <nav className="hidden gap-8 text-sm text-ivory/80 md:flex">
            <Link to="/projects" className="hover:text-gold">Projects</Link>
            <a href="#amenities" className="hover:text-gold">Journey</a>
            <a href="#about" className="hover:text-gold">About</a>
            <a href="#contact" className="hover:text-gold">Contact</a>
          </nav>
          <a href="#contact" className="rounded-full bg-gold px-5 py-2 text-sm font-medium text-navy hover:bg-gold/90">Book a Visit</a>
        </div>
      </header>

      <section id="top" className="relative h-screen min-h-[640px] overflow-hidden bg-navy">
        <ClientOnly fallback={<div className="absolute inset-0 bg-navy" />}>
          <Suspense fallback={<div className="absolute inset-0 bg-navy" />}>
            <CityScene />
          </Suspense>
        </ClientOnly>
        <div className="pointer-events-none absolute inset-0 bg-linear-to-r from-navy via-navy/60 to-transparent" />
        <div className="relative z-10 mx-auto flex h-full max-w-7xl flex-col justify-center px-6">
          <p className="animate-[rise_1s_ease-out_both] text-sm uppercase tracking-[0.4em] text-gold">· Hyderabad ·</p>
          <h1 className="mt-6 max-w-2xl animate-[rise_1s_ease-out_0.2s_both] font-display text-5xl leading-[1.05] text-ivory md:text-7xl">
            Where every home is <em className="text-gold">built for you.</em>
          </h1>
          <p className="mt-6 max-w-lg animate-[rise_1s_ease-out_0.4s_both] text-lg text-ivory/75">
            Thoughtfully curated Villas | Apartments | Flats | Duplexes | Triplexes | Residential Plots | Commercial Properties — connecting you with the right property through the trust of Padmavyuha...
          </p>
          <div className="pointer-events-auto mt-10 flex animate-[rise_1s_ease-out_0.6s_both] flex-wrap gap-4">
            <Button asChild className="h-auto rounded-full bg-gold px-7 py-3 font-medium text-navy shadow-gold transition hover:-translate-y-0.5 hover:bg-gold/90"><Link to="/projects">Explore Projects</Link></Button>
            <a href="#contact" className="rounded-full border border-ivory/30 px-7 py-3 text-ivory transition hover:border-gold hover:text-gold">Book Visit</a>
          </div>
        </div>
        <div className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2 text-xs uppercase tracking-[0.3em] text-ivory/60">
          <span className="block animate-bounce">Scroll ↓</span>
        </div>
      </section>

      <section className="border-b border-border bg-card">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-8 px-6 py-14 md:grid-cols-4">
          {[{ n: 18, s: "+", l: "Years of Trust" }, { n: 699, s: "", l: "Transactions" }, { n: 5999, s: "+", l: "Followers" }, { n: 12, s: "M sq.ft", l: "saled" }].map((x, i) => (
            <Reveal key={x.l} delay={i * 120} className="text-center">
              <div className="font-display text-4xl text-primary md:text-5xl"><Counter to={x.n} suffix={x.s} /></div>
              <div className="mt-2 text-sm uppercase tracking-widest text-muted-foreground">{x.l}</div>
            </Reveal>
          ))}
        </div>
      </section>

      <section id="projects" className="mx-auto max-w-7xl px-6 py-24">
        <Reveal>
          <p className="text-sm uppercase tracking-[0.4em] text-gold-deep">Our Projects</p>
          <h2 className="mt-3 font-display text-4xl md:text-5xl">Signature addresses</h2>
        </Reveal>
        <div className="mt-14 grid gap-8 md:grid-cols-3">
          {projects.map((p, i) => (
            <Reveal key={p.name} delay={i * 150}>
              <article className="group overflow-hidden rounded-2xl border border-border bg-card shadow-sm transition duration-500 hover:-translate-y-2 hover:shadow-elegant">
                <div className="relative bg-navy px-6 pt-10">
                  <span className="absolute left-4 top-4 rounded-full bg-gold px-3 py-1 text-xs font-medium text-navy">{p.status}</span>
                  {p.category === "resale" ? (
                     <div className="flex h-36 flex-col items-center justify-center text-white">
                       <Building2 size={42} className="mb-3 text-gold" />
                       <p className="text-sm uppercase tracking-widest">Premium Resale</p>
                     </div>
                   ) : (
                     <Building floors={p.floors} />
                   )}
                </div>
                <div className="p-6">
                  <p className="text-xs uppercase tracking-widest text-muted-foreground">{p.type}</p>
                  <h3 className="mt-1 font-display text-2xl">{p.name}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">{p.place}</p>
                  <div className="mt-5 flex items-center justify-between border-t border-border pt-4">
                    <span className="font-medium text-primary">{p.price}</span>
                    <a href="#contact" className="text-sm text-gold-deep group-hover:underline">Enquire →</a>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <section id="amenities" className="bg-navy py-24 text-ivory">
        <div className="mx-auto max-w-7xl px-6">
         <Reveal>
  <p className="text-sm uppercase tracking-[0.4em] text-gold">
    The Padmavyuha...
  </p>

  <h2 className="mt-3 font-display text-4xl md:text-5xl">
    Successful Property Journeys
  </h2>
</Reveal>

<div className="mt-14 grid grid-cols-2 gap-4 md:grid-cols-4">
  {amenities.map((a, i) => (
    <Reveal key={a} delay={i * 80}>
      <div className="rounded-xl border border-ivory/10 p-6 transition hover:border-gold hover:bg-ivory/5">
        <div className="font-display text-3xl text-gold">
          0{i + 1}
        </div>

        <div className="mt-3">{a}</div>
      </div>
    </Reveal>
  ))}
</div>
        </div>
      </section>

      <section id="about" className="mx-auto grid max-w-7xl items-center gap-7 px-3 py-12 md:grid-cols-2">
        <Reveal>
         <div className="relative mx-auto aspect-square w-full max-w-md">
      
       
       
           {/* Orbiting gold dots */}
           <div className="absolute inset-0 animate-[spin_12s_linear_infinite]">
             <span className="absolute left-1/2 top-0 h-3 w-3 -translate-x-1/2 rounded-full bg-gold shadow-[0_0_15px_rgba(212,175,55,0.9)]" />
           </div>
       
           <div className="absolute inset-0 animate-[spin_18s_linear_infinite_reverse]">
             <span className="absolute bottom-0 left-1/2 h-3 w-3 -translate-x-1/2 rounded-full bg-gold shadow-[0_0_12px_rgba(212,175,55,0.9)]" />
           </div>
       
           
            <img
               src="/logo.png"
               alt="Padmavyuha Realty"
               className="h-full w-full rounded-full object-contain p-1"
             />
       
         </div>
       </Reveal>
        <Reveal delay={150}>
          <p className="text-sm uppercase tracking-[0.4em] text-gold-deep">About Us</p>
          <h2 className="mt-3 font-display text-4xl md:text-5xl">Padmavyuha Realty.</h2>
          <p className="mt-6 text-muted-foreground">Padmavyuha Realty, a real estate division of Padmaraj Associates, is a Hyderabad-based real estate company backed by over 18 years of industry experience. Under the leadership of our Managing Director, Mr. Padmaraj K.K., we are committed to delivering reliable real estate solutions through market expertise, transparency, and customer-focused services.

We specialize in residential properties in Hyderabad, offering a wide range of options, including premium 2 BHK flats, spacious 3 BHK apartments, and luxury 4 BHK residences. Our portfolio includes thoughtfully designed homes with modern amenities, spacious layouts, private home theatres, and dedicated maid rooms.

With strong knowledge of Hyderabad's real estate market, we assist customers in finding suitable residential properties across prominent locations, including Financial District, Kokapet, Gachibowli, Narsingi, Neopolis, Puppalaguda, and Tellapur.

Our services include:

Residential Flats for Sale in Hyderabad

Premium 2 BHK, 3 BHK & Luxury 4 BHK Apartments

Luxury Residential Properties

Real Estate Buying and Selling Assistance

Property Investment Guidance

Residential Resale Properties

Commercial Property Sales and Leasing

Land and Builder-Share Property Opportunities

At Padmavyuha Realty, we understand that buying or selling a property is an important decision. Our goal is to provide a seamless real estate experience through personalized assistance, transparent communication, and professional guidance at every stage.

Padmavyuha Realty – Your Trusted Real Estate Partner in Hyderabad.</p>
          <ul className="mt-6 space-y-2 text-sm">
            {["RERA approved projects", "Clear titles & transparent pricing", "Bank loan tie-ups with leading lenders"].map((x) => <li key={x} className="flex gap-3"><span className="text-gold-deep">◆</span>{x}</li>)}
          </ul>
        </Reveal>
      </section>

      
<section id="contact" className="bg-secondary py-24">
  <div className="mx-auto grid max-w-5xl gap-12 px-6 md:grid-cols-2">

    <Reveal>
      <h2 className="font-display text-4xl md:text-5xl">
        Book a site visit
      </h2>

      <p className="mt-4 text-muted-foreground">
        Share your details and our advisor will call you within 24 hours.
      </p>

      <div className="mt-8 space-y-2 text-sm">
        <p>📍 4th Floor, Spaces, Myscape Weave, Financial District, Hyderabad</p>
        <p>📞 +91 88975 98833</p>
        <p>📞 +91 77020 81818</p>
        <p>📞 +91 83411 56699</p>
        <p>✉️ sales@padmavyuharealty.com</p>
      </div>

      {/* Social Media */}
      <div className="mt-8">
        <p className="mb-4 text-sm uppercase tracking-[0.3em] text-gold">
          Connect With Us
        </p>

        <div className="flex items-center gap-4">

          <a
            href="https://www.facebook.com/PadmavyuhaRealty/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Facebook"
            className="flex h-11 w-11 items-center justify-center rounded-full border border-gold/30 text-gold transition hover:bg-gold hover:text-navy"
          >
            <FaFacebookF size={19} />
          </a>

          <a
            href="https://www.linkedin.com/company/padmavyuha-realy/home/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="flex h-11 w-11 items-center justify-center rounded-full border border-gold/30 text-gold transition hover:bg-gold hover:text-navy"
          >
            <FaLinkedinIn size={19} />
          </a>

          <a
            href="https://telegram.org/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Telegram"
            className="flex h-11 w-11 items-center justify-center rounded-full border border-gold/30 text-gold transition hover:bg-gold hover:text-navy"
          >
            <FaTelegramPlane size={19} />
          </a>

          <a
            href="https://www.youtube.com/@PadmavyuhaRealty"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="YouTube"
            className="flex h-11 w-11 items-center justify-center rounded-full border border-gold/30 text-gold transition hover:bg-gold hover:text-navy"
          >
            <FaYoutube size={19} />
          </a>

        </div>
      </div>
    </Reveal>

    <Reveal delay={150}>
      <ContactForm />
    </Reveal>

  </div>
</section>


      <footer className="bg-navy py-10 text-center text-sm text-ivory/60">© {2026} Padmavyuha Realty. All rights reserved.</footer>
    </div>
  );
}


function ContactForm() {
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    project: "",
  });

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const response = await fetch("/api/send-enquiry", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: formData.name,
          phone: formData.phone,
          property: formData.project,
          message: "Customer requested a callback.",
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Submission failed");
      }

      setSent(true);
    } catch (err) {
      setError("Unable to submit your enquiry. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  if (sent) {
    return (
      <div className="rounded-2xl bg-card p-8 text-center shadow-elegant">
        <p className="font-display text-2xl">Thank you!</p>
        <p className="mt-2 text-muted-foreground">
          We'll be in touch shortly.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">

      <input
        type="text"
        placeholder="Your Name"
        required
        value={formData.name}
        onChange={(e) =>
          setFormData({ ...formData, name: e.target.value })
        }
        className="w-full rounded-lg border border-gold/30 bg-transparent p-3 text-foreground outline-none focus:border-gold"
      />

      <input
        type="tel"
        placeholder="Phone Number"
        required
        value={formData.phone}
        onChange={(e) =>
          setFormData({ ...formData, phone: e.target.value })
        }
        className="w-full rounded-lg border border-gold/30 bg-transparent p-3 text-foreground outline-none focus:border-gold"
      />

      <input
        type="text"
        placeholder="Interested Project"
        value={formData.project}
        onChange={(e) =>
          setFormData({ ...formData, project: e.target.value })
        }
        className="w-full rounded-lg border border-gold/30 bg-transparent p-3 text-foreground outline-none focus:border-gold"
      />

      {error && (
        <p className="text-sm text-red-500">{error}</p>
      )}

      <button
        type="submit"
        disabled={loading}
        className="w-full rounded-lg bg-gold p-3 font-semibold text-navy transition-opacity hover:opacity-90 disabled:opacity-50"
      >
        {loading ? "Submitting..." : "Submit Enquiry"}
      </button>

    </form>
  );
}


function Logo({ size = 32 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      aria-hidden="true"
    >
      <circle
        cx="16"
        cy="16"
        r="14"
        className="text-gold"
        stroke="currentColor"
      />

      <circle
        cx="16"
        cy="16"
        r="9"
        strokeDasharray="3 2"
      />

      <path d="M16 8c2.5 3 2.5 7 0 10-2.5-3-2.5-7 0-10ZM9 15c3.5 0 6 1.5 7 4.5-3.5.5-6-1-7-4.5ZM23 15c-3.5 0-6 1.5-7 4.5 3.5.5 6-1-7-4.5Z" />
    </svg>
  );
}
