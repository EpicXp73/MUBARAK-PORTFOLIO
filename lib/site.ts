const configuredUrl = process.env.NEXT_PUBLIC_SITE_URL ?? (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : "http://localhost:3000");
export const siteUrl = configuredUrl.replace(/\/$/, "");
export const siteTitle = "Mubarak — Developer & Creator";
export const siteDescription = "The personal portfolio of Mubarak. Discover selected projects, technologies, live Discord presence, and ways to connect.";
export const siteKeywords = ["Mubarak", "developer portfolio", "web development", "TypeScript", "JavaScript", "Node.js"];
export const socialImage = "/og-image.svg";