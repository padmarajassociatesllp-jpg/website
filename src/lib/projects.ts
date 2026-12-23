export const projectCategories = [
  { id: "new", label: "New Projects" },
  { id: "resale", label: "Resale Projects" },
  { id: "lands", label: "Lands" },
  { id: "landlords", label: "Landlords Projects" },
] as const;

export const projects = [
  // NEW PROJECTS
  {
    name: "Rajapushpa Pristinia",
    type: "Luxury Apartments",
    place: "NEOPOLIS, Hyderabad",
    price: "₹2.99 Cr onwards",
    status: "Under Construction",
    floors: 38,
    category: "new",
    bhk: "",
    size: "",
  },
  {
    name: "Western Springs",
    type: "Luxury Apartments",
    place: "Financial District, Hyderabad",
    price: "₹2.5 Cr onwards",
    status: "Under Construction",
    floors: 36,
    category: "new",
    bhk: "",
    size: "",
  },

  // LAND / VILLA PROJECTS
  {
    name: "EKtha Highland Park",
    type: "Luxury Villas",
    place: "Shankarpally, Hyderabad",
    price: "₹45 Cr onwards",
    status: "Now Launching",
    floors: 1,
    category: "lands",
    bhk: "",
    size: "",
  },

  // RESALE PROJECTS
  {
    name: "My Home Vihanga",
    type: "Luxury Resale Apartments",
    place: "Wipro Circle, Hyderabad",
    price: "Price on Request",
    status: "Resale Available",
    floors: 0,
    category: "resale",
    bhk: "2 BHK – 3 BHK",
    size: "1,275 – 2,160 SFT",
  },
  {
    name: "Jayabheri Orange County",
    type: "Luxury Resale Apartments",
    place: "Financial District, Hyderabad",
    price: "Price on Request",
    status: "Resale Available",
    floors: 0,
    category: "resale",
    bhk: "3 BHK – 4 BHK",
    size: "2,500 – 4,000+ SFT",
  },
] as const;