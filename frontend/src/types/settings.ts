export interface SiteSettings {
  _id?: string;
  siteName: string;
  keywords: string[];
  description: string;
  logoUrl: string;
  faviconUrl: string;
  headerScripts: string;
  footerScripts: string;
  defaultLocale: "en" | "ar";
  socialLinks?: {
    facebook?: string;
    twitter?: string;
    instagram?: string;
    linkedin?: string;
  };
}
