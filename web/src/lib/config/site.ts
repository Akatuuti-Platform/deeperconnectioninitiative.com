export type SiteConfig = typeof siteConfig;

export const siteConfig = {
  name: "DCI Wellness",
  legalName: "Deeper Connection Initiative",
  description:
    "A mental health initiative helping individuals and communities build emotional strength through tactile toolkits, guided reflection, storytelling, and community connection. DCI is to mental health what Airbnb is to hospitality: we don't provide the support, we build the infrastructure that lets communities own it.",
  slogan: "Own your healing.",
  url: "https://deeperconnectioninitiative.com/",
  links: {
    github: "deeperconnectioninitiative",
  },
  // Official profiles. Paste the real DCI URLs here - they feed the
  // Organization schema's `sameAs` (a strong entity-recognition signal for
  // Google + AI). Leave a value empty ("") and it won't be emitted.
  social: {
    instagram: "https://www.instagram.com/dci_wellness",
    linkedin: "",
    facebook: "",
  },
  contacts: {
    tel: ["+256-704190574"],
    email: "info@utaliicreative.com",
    tele: "+256704190574",
    /** How the number is written on the page. */
    teleDisplay: "+256 704 190 574",
    address: "Acacia Avenue, Kampala, Uganda",
  },
  // NOTE: The live <head> metadata is rendered by the <Seo /> component from
  // src/lib/config/seo.ts (per-route title/description/OG/Twitter). That file is
  // the source of truth. This block is kept only as a plain-config mirror; keep
  // the values real so nothing here can leak a placeholder if it's ever read.
  seo:{
  title:"Deeper Connection Initiative",
  description:"A mental health initiative helping individuals and communities build emotional strength through tactile toolkits, guided reflection, storytelling, and community connection.",
  canonical:"https://deeperconnectioninitiative.com/",
  openGraph:{
    url: "https://deeperconnectioninitiative.com/",
    title: "Deeper Connection Initiative: Own your healing",
    description: "A mental health initiative helping individuals and communities build emotional strength through tactile toolkits, guided reflection, storytelling, and community connection.",
    images: [
      {
        url: "https://deeperconnectioninitiative.com/og-image.png",
        width: 1200,
        height: 630,
        alt: "Deeper Connection Initiative: Own your healing",
        type: "image/png",
      },
    ],
    site_name: "Deeper Connection Initiative",
    type: "website",
    locale: "en_US",
  },
  twitter:{
    handle: "@dci_wellness",
    site: "@dci_wellness",
    cardType: "summary_large_image",
  }
  }
};


export const seoKeywords = [
  "mental health",
  "mental health Uganda",
  "community mental health",
  "mental health toolkit",
  "conversation cards",
  "mood tracker",
  "community champions",
  "training of trainers",
  "early warning system",
  "peer support",
  "emotional wellbeing",
  "self-led healing",
  "need help",
]

/**
 * Values DCI edits by hand. Anything left empty is hidden on the site, so a
 * figure only appears once someone has entered a verified one.
 */
export const dciConfig = {
  /** "Lives meaningfully impacted", shown in every footer. Hidden while null. */
  livesCounter: {
    value: null as number | null,
    /** Date the figure was last verified, e.g. "7 December 2026". */
    updated: "",
  },
  /** The next Community Champion cohort. Hidden while date is empty. */
  nextCohort: {
    date: "",
    seats: null as number | null,
  },
  /**
   * The next clinic is worked out from the weekly schedule in lib/clinics.ts.
   * Fill these only to override it, for example a special topic or a
   * cancelled week. Leave empty to use the schedule.
   */
  nextClinic: {
    date: "",
    format: "",
    topic: "",
  },
  /**
   * Help contacts for the Get help panel. They stay hidden until DCI has
   * verified both numbers; until then the panel shows the emergency fallback
   * line and the professional list only.
   */
  help: {
    verified: false,
    emergency: { label: "Uganda emergency services", number: "" },
    helpline: { label: "Mental Health Uganda helpline", number: "" },
  },
  /** Verified Professional Champions. Phase 1 shows this as a list. */
  professionals: [] as { name: string; role: string; location: string; contact: string }[],
  /** Endowment Fund leaderboard. Hidden while empty. Sponsors appear only with consent. */
  leaderboard: [] as { name: string; miles: number; kind: "Sponsor" | "Venue" | "Partner" }[],
  /** Past #WellnessWednesday sessions, newest first. Phase 1: a list of video links. */
  contentLibrary: [] as { title: string; date: string; topic: string; url: string }[],
  /**
   * Anchor partners. Names and logos are published only once an agreement is
   * signed, so these stay empty until then.
   */
  partners: {
    presenting: "",
    checkIns: "",
    anchors: [] as { name: string; logo: string }[],
  },
};
