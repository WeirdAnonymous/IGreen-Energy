export function pageHead(title: string, description: string) {
  return {
    meta: [
      { title: `${title} | iGreen Energy` },
      { name: "description", content: description },
      { property: "og:title", content: `${title} | iGreen Energy` },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "https://igreenenergy-peach.vercel.app/images/previa-link.jpg" },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { name: "twitter:image", content: "https://igreenenergy-peach.vercel.app/images/previa-link.jpg" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  };
}
