import type { Config } from "tailwindcss";
const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: { extend: {
    colors: {
      ink: "#070707",
      coal: "#111111",
      gold: {100:"#fbf3d5",200:"#f3e2a0",300:"#e8c766",400:"#dbb33a",500:"#c99a1d",600:"#a87e14",700:"#85620f"},
      cream: "#faf7ef"
    },
    fontFamily: { sans: ["var(--font-geist-sans)","ui-sans-serif","system-ui","Segoe UI","Roboto","sans-serif"] },
    boxShadow: { card:"0 10px 30px rgba(0,0,0,.08)", glow:"0 18px 50px rgba(201,154,29,.25)" }
  }},
  plugins: [],
};
export default config;
