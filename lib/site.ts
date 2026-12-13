export const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : "http://localhost:3000");
export const siteTitle = "Mubarak — Portfolio";
export const siteDescription = "Welcome to Mubarak's personal portfolio. Explore projects, live Discord presence, and social links.";
