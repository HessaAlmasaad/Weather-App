/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          navy: "#0A1330",   
          blue: "#3C5DFF",   
          teal: "#21C7BE",   
          orange: "#FF9E1B", 
          yellow: "#FFD166", 
        },

       
        bgPage: "#F5F7FB",   
        card: "#FFFFFF",     
        border: "#E5E7EB",   
        darkCard: "#0F1A41", 
        darkBorder: "#1E2A59",

      
        textDark: "#0B1024",
        textOnDark: "#F5F7FB",
        muted: "#8A94B0",
      },

      backgroundImage: {
        "brand-sky": "linear-gradient(135deg, #3C5DFF 0%, #21C7BE 100%)",
        "brand-lightning": "linear-gradient(135deg, #FF9E1B 0%, #FFD166 100%)",
      },

      boxShadow: {
        card: "0 8px 20px rgba(10,19,48,0.08)",
      },

      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui"],
      },
    },
  },
  plugins: [],
};
