export const whatsappNumber = "919830000000";

export function waHref(text: string) {
  return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(text)}`;
}

export const phoneDisplay = "+91 98300 00000";
export const phoneHref = "tel:+919830000000";
export const email = "hello@sumitdecor.in";
export const addressLines = [
  "9, Kalkere Main Rd, Banjara Layout",
  "AGARA, Horamavu Agara, Horamavu",
  "Bengaluru, Karnataka 560113",
];
export const addressQuery =
  "9, Kalkere Main Rd, Banjara Layout, AGARA, Horamavu Agara, Horamavu, Bengaluru, Karnataka 560113";
export const mapsHref = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  addressQuery,
)}`;
export const mapEmbedSrc = `https://www.google.com/maps?q=${encodeURIComponent(
  addressQuery,
)}&output=embed`;

export const hours = [
  { day: "Monday — Friday", time: "10:00 — 19:00" },
  { day: "Saturday", time: "10:00 — 17:00" },
  { day: "Sunday", time: "By appointment" },
];

export const socials = [
  { label: "Instagram", href: "https://instagram.com/sumitdecor" },
  { label: "Facebook", href: "https://facebook.com/sumitdecor" },
  { label: "YouTube", href: "https://youtube.com/@sumitdecor" },
];
