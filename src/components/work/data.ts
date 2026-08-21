import type { StaticImageData } from "next/image";
import p1 from "@/assets/project-1.jpg";
import p2 from "@/assets/project-2.jpg";
import p3 from "@/assets/project-3.jpg";
import p4 from "@/assets/project-4.jpg";
import hero from "@/assets/hero.jpg";
import commercial from "@/assets/service-commercial.jpg";
import workshop from "@/assets/workshop.jpg";
import custom from "@/assets/custom-furniture.jpg";

export type ProjectType = "Residential" | "Commercial";
export type ProjectStyle = "Modern" | "Minimalist" | "Luxury" | "Classic";

export type Project = {
  id: string;
  name: string;
  img: StaticImageData | string;
  w: number;
  h: number;
  type: ProjectType;
  space: string;
  place: string;
  styles: ProjectStyle[];
  short: string;
  detail: string;
};

export const projects: Project[] = [
  {
    id: "residence-14",
    name: "Residence No. 14",
    img: p1,
    w: 1200,
    h: 1500,
    type: "Residential",
    space: "4BHK Apartment · 2,850 sq. ft.",
    place: "Hebbal, Bengaluru",
    styles: ["Luxury", "Modern"],
    short: "A family home built around fluted oak, stone and quiet, warm light.",
    detail:
      "A full turnkey fit-out across four bedrooms, living, dining and two work corners. Fluted white-oak veneer runs from the entry console into the living wall, grounded by honed Italian marble and brushed-brass detailing. Every wardrobe, bed, console and kitchen shutter was manufactured in our own workshop and installed in nineteen days on site.",
  },
  {
    id: "stone-light",
    name: "Stone & Light Flagship",
    img: p2,
    w: 1400,
    h: 1000,
    type: "Commercial",
    space: "Retail Showroom · 3,400 sq. ft.",
    place: "Indiranagar, Bengaluru",
    styles: ["Minimalist", "Modern"],
    short: "A retail floor designed so the product, not the interior, holds the eye.",
    detail:
      "A flagship showroom where the architecture recedes: microcement floors, a matte-black display armature and concealed linear lighting calibrated at 3000K. Modular display units were manufactured off-site in eleven days and assembled overnight so trading was never interrupted.",
  },
  {
    id: "meridian-hq",
    name: "Meridian Corporate HQ",
    img: p3,
    w: 1400,
    h: 1000,
    type: "Commercial",
    space: "Workplace · 12,000 sq. ft.",
    place: "Whitefield, Bengaluru",
    styles: ["Modern", "Minimalist"],
    short: "Two floors of workplace delivered as a single coordinated handover.",
    detail:
      "Open studio, twelve cabins, four meeting rooms and a café floor. Workstations, storage credenzas, acoustic panelling and the reception desk were produced in-house to one specification, so finish and hardware match across both floors. Delivered inside a fourteen-week programme with the client operating throughout.",
  },
  {
    id: "suite-07",
    name: "Suite Series 07",
    img: p4,
    w: 1200,
    h: 1500,
    type: "Commercial",
    space: "Hospitality Suites · 18 keys",
    place: "Devanahalli, Bengaluru",
    styles: ["Luxury", "Classic"],
    short: "Eighteen keys, one repeatable millwork kit, zero on-site improvisation.",
    detail:
      "A suite prototype was built, reviewed and signed off in the workshop before series production began. Headboards, minibar units, wardrobes and writing desks were then produced as a kit and installed key-by-key, allowing the property to phase its opening without losing revenue floors.",
  },
  {
    id: "courtyard-villa",
    name: "Courtyard Villa",
    img: hero,
    w: 1600,
    h: 1000,
    type: "Residential",
    space: "Villa · 5,200 sq. ft.",
    place: "Sarjapur Road, Bengaluru",
    styles: ["Luxury", "Classic"],
    short: "A courtyard house where joinery frames every view back into the garden.",
    detail:
      "Full-height teak-framed glazing, a double-height living volume and a bespoke staircase in blackened steel and solid teak. Panelling, library shelving and the kitchen were produced in solid wood with hand-applied finishes, colour-matched across three separate production batches.",
  },
  {
    id: "clinic-collective",
    name: "The Clinic Collective",
    img: commercial,
    w: 1400,
    h: 1000,
    type: "Commercial",
    space: "Healthcare & Consult Rooms · 4,600 sq. ft.",
    place: "Koramangala, Bengaluru",
    styles: ["Minimalist", "Modern"],
    short: "A calm clinical interior engineered for cleaning, wear and long hours.",
    detail:
      "Seamless solid-surface counters, antimicrobial laminates and concealed services throughout. Reception, nurse stations and consult-room casework were manufactured to hospital-grade specification with rounded edge profiles and soft-close German hardware on every drawer.",
  },
  {
    id: "loft-apartment",
    name: "Loft Apartment 22B",
    img: workshop,
    w: 1400,
    h: 1000,
    type: "Residential",
    space: "3BHK Loft · 1,950 sq. ft.",
    place: "Horamavu, Bengaluru",
    styles: ["Minimalist", "Modern"],
    short: "Compact plan, full-height storage, nothing decorative that isn't useful.",
    detail:
      "Every vertical surface earns its place: floor-to-ceiling storage in matte laminate, a fold-away study and a kitchen with handle-less shutters. Manufactured as flat-pack modules and installed in six working days with minimal disruption to neighbouring flats.",
  },
  {
    id: "atelier-residence",
    name: "Atelier Residence",
    img: custom,
    w: 1200,
    h: 1500,
    type: "Residential",
    space: "Penthouse · 3,600 sq. ft.",
    place: "Hennur, Bengaluru",
    styles: ["Luxury", "Classic"],
    short: "Bespoke furniture designed, prototyped and built for a single home.",
    detail:
      "A commission of eleven bespoke pieces — sideboard, dining table, bar unit, bedside consoles and a walnut-and-brass entry bench — drawn, prototyped and produced in our workshop. Each piece was hand-finished, numbered and dry-assembled in the factory before delivery.",
  },
];

export const projectTypes: Array<"All" | ProjectType> = [
  "All",
  "Residential",
  "Commercial",
];
export const projectStyles: Array<"All" | ProjectStyle> = [
  "All",
  "Modern",
  "Minimalist",
  "Luxury",
  "Classic",
];
