// ─────────────────────────────────────────────────────────────
// Languages. English lives at /, Bulgarian at /bg/.
// Page text lives in src/views/* (both languages side by side);
// strings shared by many pages are in `ui` below.
// ─────────────────────────────────────────────────────────────

export type Lang = "en" | "bg";
export type Tr = Record<Lang, string>;

export const tr = (en: string, bg: string): Tr => ({ en, bg });

/** Locale code for number and date formatting */
export const locale: Record<Lang, string> = { en: "en-GB", bg: "bg-BG" };

/** Work out the language from the page URL */
export const langFromUrl = (url: URL): Lang => (/^\/bg(\/|$)/.test(url.pathname) ? "bg" : "en");

/** "/bg/team/" → "/team" (no language prefix, no trailing slash) */
export function stripLang(pathname: string) {
  const p = pathname.replace(/^\/bg(?=\/|$)/, "").replace(/\/$/, "");
  return p === "" ? "/" : p;
}

/** Turn a site path like "/team" into the right one for the language */
export function localize(lang: Lang, path: string) {
  if (lang === "en") return path;
  return path === "/" ? "/bg" : `/bg${path}`;
}

export const ui = {
  en: {
    "header.home": "home",
    "header.menu": "Open menu",
    "header.call": "Call",
    "lang.switch": "БГ",
    "lang.switchLabel": "Български",
    "whatsapp": "Chat on WhatsApp",
    "footer.nav": "Navigation",
    "footer.contact": "Contact",
    "footer.privacy": "Privacy policy",
    "footer.privacyCookies": "Privacy & cookies",
    "form.name": "Name *",
    "form.phone": "Phone *",
    "form.email": "Email",
    "form.message": "Message",
    "form.viewing": 'Hello, I\'m interested in "{p}" and would like to arrange a viewing.',
    "form.consent": "I agree that my details will be used to contact me about this inquiry, as described in the",
    "form.consentLink": "privacy policy",
    "form.send": "Send inquiry",
    "form.sending": "Sending…",
    "form.success": "Thank you! We'll get back to you within one business day.",
    "form.error": "Something went wrong. Please call us at",
    "card.room": "room",
    "card.rooms": "rooms",
    "news.readMore": "Read more →",
    "price.month": "/ month",
  },
  bg: {
    "header.home": "начало",
    "header.menu": "Отвори менюто",
    "header.call": "Обадете се",
    "lang.switch": "EN",
    "lang.switchLabel": "English",
    "whatsapp": "Пишете ни в WhatsApp",
    "footer.nav": "Навигация",
    "footer.contact": "Контакти",
    "footer.privacy": "Политика за поверителност",
    "footer.privacyCookies": "Поверителност и бисквитки",
    "form.name": "Име *",
    "form.phone": "Телефон *",
    "form.email": "Имейл",
    "form.message": "Съобщение",
    "form.viewing": "Здравейте, интересувам се от „{p}“ и бих искал(а) да уговоря оглед.",
    "form.consent": "Съгласен/а съм данните ми да бъдат използвани, за да се свържете с мен по това запитване, както е описано в",
    "form.consentLink": "политиката за поверителност",
    "form.send": "Изпрати запитване",
    "form.sending": "Изпращане…",
    "form.success": "Благодарим ви! Ще се свържем с вас до един работен ден.",
    "form.error": "Възникна грешка. Моля, обадете ни се на",
    "card.room": "стая",
    "card.rooms": "стаи",
    "news.readMore": "Прочетете още →",
    "price.month": "/ месец",
  },
} satisfies Record<Lang, Record<string, string>>;

export type UiKey = keyof typeof ui.en;

export const useT = (lang: Lang) => (key: UiKey) => ui[lang][key];
