/** @type {import('tailwindcss').Config} */
export default {
  // In Tailwind CSS v4, most configuration is done in CSS using @theme
  // This file is largely ignored in v4, but kept for any remaining compatibility needs
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  // Theme configuration moved to @theme directive in index.css
};