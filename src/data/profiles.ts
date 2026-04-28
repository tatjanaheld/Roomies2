import lena from "@/assets/profiles/lena.jpg";
import jonas from "@/assets/profiles/jonas.jpg";
import mia from "@/assets/profiles/mia.jpg";
import finn from "@/assets/profiles/finn.jpg";
import sara from "@/assets/profiles/sara.jpg";
import leon from "@/assets/profiles/leon.jpg";
import elif from "@/assets/profiles/elif.jpg";
import tim from "@/assets/profiles/tim.jpg";

export type Profile = {
  id: string;
  name: string;
  age: number;
  profession: string;
  year: string; // e.g. "2. Lehrjahr"
  city: string;
  bio: string;
  interests: string[];
  image: string;
  /** Will this profile like the current user back? Drives match simulation. */
  likesMeBack: boolean;
};

export const profiles: Profile[] = [
  {
    id: "lena",
    name: "Lena",
    age: 19,
    profession: "Mediengestalterin",
    year: "2. Lehrjahr",
    city: "Berlin",
    bio: "Suche WG-Mitbewohner:in in Friedrichshain. Liebe Konzerte, Designprojekte & lange Spaziergänge an der Spree.",
    interests: ["WG-Suche", "Design", "Konzerte", "Kaffee"],
    image: lena,
    likesMeBack: true,
  },
  {
    id: "jonas",
    name: "Jonas",
    age: 21,
    profession: "Fachinformatiker",
    year: "3. Lehrjahr",
    city: "München",
    bio: "Lernpartner für IHK-Abschlussprüfung gesucht. Nebenher zocke ich Valorant und mag Bouldern.",
    interests: ["Lernpartner", "IT", "Gaming", "Bouldern"],
    image: jonas,
    likesMeBack: true,
  },
  {
    id: "mia",
    name: "Mia",
    age: 20,
    profession: "Bürokauffrau",
    year: "1. Lehrjahr",
    city: "Hamburg",
    bio: "Neu in der Stadt – suche Anschluss & vielleicht eine WG. Ich liebe Bücher, Brunch und Filmabende.",
    interests: ["Neu in HH", "Bücher", "Brunch", "Filme"],
    image: mia,
    likesMeBack: false,
  },
  {
    id: "finn",
    name: "Finn",
    age: 22,
    profession: "Kfz-Mechatroniker",
    year: "3. Lehrjahr",
    city: "Köln",
    bio: "Schraube an meinem Golf, fahre Rennrad am Wochenende. Suche Leute für Feierabendbier nach der Berufsschule.",
    interests: ["Autos", "Rennrad", "Feierabend", "Festivals"],
    image: finn,
    likesMeBack: true,
  },
  {
    id: "sara",
    name: "Sara",
    age: 19,
    profession: "Erzieherin",
    year: "2. Lehrjahr",
    city: "Leipzig",
    bio: "Pflanzenmama 🌱, koche gerne vegetarisch. Suche eine ruhige WG und Menschen mit ähnlichem Vibe.",
    interests: ["WG-Suche", "Kochen", "Yoga", "Pflanzen"],
    image: sara,
    likesMeBack: true,
  },
  {
    id: "leon",
    name: "Leon",
    age: 20,
    profession: "Koch",
    year: "2. Lehrjahr",
    city: "Frankfurt",
    bio: "Tagsüber Restaurant, abends Streetfood-Experimente. Suche Foodies & Lernpartner für die Zwischenprüfung.",
    interests: ["Kochen", "Streetfood", "Lernpartner", "Musik"],
    image: leon,
    likesMeBack: false,
  },
  {
    id: "elif",
    name: "Elif",
    age: 21,
    profession: "Pflegefachfrau",
    year: "3. Lehrjahr",
    city: "Stuttgart",
    bio: "Schichtdienst – aber ich nehme mir Zeit für gute Menschen. Suche WG mit Herz und kurzem Weg zur Klinik.",
    interests: ["WG-Suche", "Wandern", "Serien", "Tee"],
    image: elif,
    likesMeBack: true,
  },
  {
    id: "tim",
    name: "Tim",
    age: 23,
    profession: "Bauzeichner",
    year: "1. Lehrjahr",
    city: "Düsseldorf",
    bio: "Quereinsteiger, vorher studiert. Suche Lerngruppe für Bautechnik & Leute, die gerne Skateboard fahren.",
    interests: ["Lernpartner", "Skaten", "Architektur", "Kaffee"],
    image: tim,
    likesMeBack: true,
  },
];

export const currentUser = {
  id: "me",
  name: "Du",
  profession: "Anwendungsentwickler:in",
  year: "2. Lehrjahr",
  city: "Berlin",
};
