module.exports = {
  content: [
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
    "./node_modules/@nextui-org/theme/dist/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        powerblue: {
          DEFAULT: "#2196f3", // azul principal
          light: "#e3f2fd",   // azul claro
          dark: "#1565c0",    // azul oscuro
        },
        accent: "#43a047",    // verde para botones/acento
        secondary: "#fbc02d", // amarillo para detalles
        danger: "#e53935",    // rojo para alertas
        gray: {
          100: "#f5f5f5",
          200: "#eeeeee",
          300: "#e0e0e0",
          400: "#bdbdbd",
          500: "#9e9e9e",
          600: "#757575",
          700: "#616161",
          800: "#424242",
          900: "#212121",
        },
      },
      fontFamily: {
        sans: ["Montserrat", "sans-serif"],
      },
    },
  },
  plugins: [],
};
