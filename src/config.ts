// ─────────────────────────────────────────────────────────────
// Agency details — change these once and they update everywhere.
// Fields written as tr("English", "Български") have both languages.
// ─────────────────────────────────────────────────────────────
import { tr, type Tr } from "./i18n";

export const SITE = {
  name: "Vita Nuova",
  tagline: tr("Real estate · Sofia", "Недвижими имоти · София"),
  description: tr(
    "Vita Nuova Real Estate: apartments, houses and offices for sale and rent in Sofia. Honest advice, verified listings, and full support from first viewing to signed deed.",
    "Vita Nuova Недвижими имоти: апартаменти, къщи и офиси за продажба и под наем в София. Честни съвети, проверени обяви и пълна подкрепа от първия оглед до нотариалния акт."
  ),
  phone: "089 470 9539", // Aleksandra Teneva
  phoneHref: "+359894709539",
  phone2: "088 593 6278", // Hristiyan Radev
  phone2Href: "+359885936278",
  viber: "359894709539", // digits only, with country code, used for the Viber chat link
  email: "vitanuova.estate@gmail.com",
  address: tr("3 Papa Yoan Pavel II St., Lozenets, Sofia", "ул. „Папа Йоан Павел II“ № 3, кв. Лозенец, София"),
  hours: tr("Mon–Fri 9:00–18:30 · Sat 10:00–14:00", "Пон–Пет 9:00–18:30 · Съб 10:00–14:00"), // TODO: confirm real hours
  companyLegalName: "Vita Nuova Real Estate", // TODO: full legal name (e.g. "… ЕООД")
  eik: "000000000", // TODO: company registration number (ЕИК)
  // Create a free form at https://formspree.io and paste the ID here
  formspreeId: "YOUR_FORM_ID",
  social: {
    facebook: "https://www.facebook.com/hristian.radev.9",
    instagram: "https://www.instagram.com/vita_nuova.bg/",
  },
};

export const NAV: { href: string; label: Tr }[] = [
  { href: "/", label: tr("Home", "Начало") },
  { href: "/properties", label: tr("Properties", "Имоти") },
  { href: "/catalog", label: tr("Catalogue", "Каталог") },
  { href: "/news", label: tr("News", "Новини") },
  { href: "/services", label: tr("Services", "Услуги") },
  { href: "/team", label: tr("Team", "Екип") },
  { href: "/about", label: tr("About us", "За нас") },
  { href: "/contact", label: tr("Contact", "Контакти") },
];

// The team, as on the business cards. Add a `photo` path (e.g. "/team/teneva.jpg"
// in /public) when real portraits are available; until then initials are shown.
export interface TeamMember {
  firstName: Tr;
  lastName: Tr;
  role: Tr;
  phone: string;
  phoneHref: string;
  email: string;
  photo?: string;
}

export const TEAM: TeamMember[] = [
  {
    firstName: tr("Hristiyan", "Християн"),
    lastName: tr("Radev", "Радев"),
    role: tr("Sales expert", "Експерт продажби"),
    phone: "+359 885 936 278",
    phoneHref: "+359885936278",
    email: "vitanuova.h.radev@gmail.com",
    photo: "/team/radev.jpg",
  },
  {
    firstName: tr("Aleksandra", "Александра"),
    lastName: tr("Teneva", "Тенева"),
    role: tr("Sales expert", "Експерт продажби"),
    phone: "+359 894 709 539",
    phoneHref: "+359894709539",
    email: "vitanuova.a.mihaylovska@gmail.com",
  },
];
