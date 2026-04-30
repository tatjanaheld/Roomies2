import { Profile, profiles } from "./profiles";
import wgBerlin from "@/assets/wgs/wg-berlin.jpg";
import wgMuenchen from "@/assets/wgs/wg-muenchen.jpg";
import wgHamburg from "@/assets/wgs/wg-hamburg.jpg";
import wgLeipzig from "@/assets/wgs/wg-leipzig.jpg";
import wgKoeln from "@/assets/wgs/wg-koeln.jpg";
import wgStuttgart from "@/assets/wgs/wg-stuttgart.jpg";

export type WG = {
  id: string;
  title: string;
  city: string;
  district: string;
  rent: number; // EUR warm
  rooms: number;
  size: number; // m²
  availableFrom: string;
  vibe: string[]; // tags describing the WG vibe
  description: string;
  images: string[];
  /** Bewohner:innen — referenziert bestehende Profile */
  residents: Profile[];
  /** Wird die WG den User zurück liken? */
  likesMeBack: boolean;
};

const byId = (id: string) => profiles.find((p) => p.id === id)!;

export const wgs: WG[] = [
  {
    id: "wg-friedrichshain",
    title: "Sonnige Altbau-WG am Boxhagener Platz",
    city: "Berlin",
    district: "Friedrichshain",
    rent: 520,
    rooms: 4,
    size: 18,
    availableFrom: "01.06.2026",
    vibe: ["Kreativ", "Pflanzen-WG", "Ruhig", "Studi-freundlich"],
    description:
      "Helles Zimmer in einer eingespielten 4er-WG. Wir kochen oft zusammen, gehen auf Konzerte und respektieren auch Lernphasen vor Prüfungen.",
    images: [wgBerlin],
    residents: [byId("lena"), byId("sara")],
    likesMeBack: true,
  },
  {
    id: "wg-schwabing",
    title: "Modernes Zimmer in Schwabing",
    city: "München",
    district: "Schwabing",
    rent: 690,
    rooms: 3,
    size: 16,
    availableFrom: "15.05.2026",
    vibe: ["Tech", "Sportlich", "International"],
    description:
      "Helle Küche, schnelles Internet, Bouldern um die Ecke. Perfekt für Azubis im IT-Bereich oder andere ruhige Mitbewohner:innen.",
    images: [wgMuenchen],
    residents: [byId("jonas")],
    likesMeBack: true,
  },
  {
    id: "wg-hafencity",
    title: "Loft-WG mit Hafenblick",
    city: "Hamburg",
    district: "HafenCity",
    rent: 580,
    rooms: 3,
    size: 20,
    availableFrom: "01.07.2026",
    vibe: ["Loft", "Zentral", "Ruhig"],
    description:
      "Großzügiges Loft mit Hafenblick. Wir sind beide berufstätig, abends oft Filme oder Brunch am Wochenende.",
    images: [wgHamburg],
    residents: [byId("mia")],
    likesMeBack: false,
  },
  {
    id: "wg-suedvorstadt",
    title: "Bohemian Altbau-WG Südvorstadt",
    city: "Leipzig",
    district: "Südvorstadt",
    rent: 380,
    rooms: 4,
    size: 22,
    availableFrom: "01.06.2026",
    vibe: ["Vegan-friendly", "Yoga", "Pflanzen", "Künstlerisch"],
    description:
      "Hohe Decken, viele Pflanzen, vegetarische Küche. Wir suchen jemanden, der gerne mit uns kocht und auch mal einen ruhigen Abend mit Buch mag.",
    images: [wgLeipzig],
    residents: [byId("sara")],
    likesMeBack: true,
  },
  {
    id: "wg-ehrenfeld",
    title: "Bunte 3er-WG in Ehrenfeld",
    city: "Köln",
    district: "Ehrenfeld",
    rent: 470,
    rooms: 3,
    size: 17,
    availableFrom: "01.05.2026",
    vibe: ["Party-tauglich", "Sportlich", "Offen"],
    description:
      "Wir feiern gerne, aber wissen wann Schluss ist. Karneval ist Pflicht 😉. Suchen jemanden mit Humor und offenem Mindset.",
    images: [wgKoeln],
    residents: [byId("finn"), byId("leon")],
    likesMeBack: true,
  },
  {
    id: "wg-west",
    title: "Minimalistische 2er-WG Stuttgart-West",
    city: "Stuttgart",
    district: "Stuttgart-West",
    rent: 550,
    rooms: 2,
    size: 19,
    availableFrom: "01.06.2026",
    vibe: ["Minimalistisch", "Ruhig", "Sauber"],
    description:
      "Kurze Wege zur Klinik & Innenstadt. Wir sind beide im Schichtdienst — Rücksicht und Ordnung sind uns wichtig.",
    images: [wgStuttgart],
    residents: [byId("elif")],
    likesMeBack: true,
  },
];
