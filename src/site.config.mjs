// Edit this file, then run `npm run build`.
export default {
  // Full address of the live website, e.g. "https://www.medireach.ph". Used for SEO tags and the sitemap.
  siteUrl: "",

  // The separate MediReach Web Platform. While empty, Log in and Get started open a "not connected yet" page.
  platform: {
    loginUrl: "",
    registerUrl: "",
  },

  // Where inquiry forms are sent (an HTTPS endpoint that accepts a JSON POST).
  // While empty, forms validate but clearly tell the visitor that nothing was sent.
  formEndpoint: "",

  contact: {
    email: "hello@medireach.example", // placeholder
    isPlaceholder: true,
  },

  social: { facebook: "", instagram: "", linkedin: "" },

  // Philippine crisis lines. Re-check these regularly.
  crisis: { emergency: "911", ncmh: "1553", ncmhTollFree: "1800-1888-1553" },

  locales: ["en"], // add "fil" after creating src/content/fil.mjs
};
