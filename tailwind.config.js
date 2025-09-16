export default {
  content: [
    "./app/**/*.{vue,js,ts}",
    "./components/**/*.{vue,js,ts}",
    "./pages/**/*.{vue,js,ts}",
    "./composables/**/*.{js,ts}",
    "./nuxt.config.{js,ts}"
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          pink: "#ff4fb8",
          fuchsia: "#b94cff",
          purple: "#6b4bff"
        }
      }
    }
  },
  plugins: [],
}



