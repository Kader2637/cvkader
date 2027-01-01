export default function robots() {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: "/private/", 
    },
    sitemap: "https://www.abdkader.cv/sitemap.xml",
  };
}