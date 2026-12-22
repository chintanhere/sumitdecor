import type { StaticImageData } from "next/image";
import p1 from "@/assets/project-1.jpg";
import p2 from "@/assets/project-2.jpg";
import p3 from "@/assets/project-3.jpg";
import p4 from "@/assets/prestige-apartments.jpg";
import commercial from "@/assets/service-commercial.jpg";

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
    name: "Prestige Apartments",
    img: p4,
    w: 1107,
    h: 1333,
    type: "Residential",
    space: "Hospitality Suites · 18 keys",
    place: "Hebbal, Bengaluru",
    styles: ["Luxury", "Classic"],
    short: "Eighteen keys, one repeatable millwork kit, zero on-site improvisation.",
    detail:
      "A suite prototype was built, reviewed and signed off in the workshop before series production began. Headboards, minibar units, wardrobes and writing desks were then produced as a kit and installed key-by-key, allowing the property to phase its opening without losing revenue floors.",
  },
  {
    id: "clinic-collective",
    name: "Anera by Kushals",
    img: commercial,
    w: 1400,
    h: 1000,
    type: "Commercial",
    space: "Healthcare & Consult Rooms · 4,600 sq. ft.",
    place: "HSR Layout, Bengaluru",
    styles: ["Minimalist", "Modern"],
    short: "A calm clinical interior engineered for cleaning, wear and long hours.",
    detail:
      "Seamless solid-surface counters, antimicrobial laminates and concealed services throughout. Reception, nurse stations and consult-room casework were manufactured to hospital-grade specification with rounded edge profiles and soft-close German hardware on every drawer.",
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
