/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                'snow-dark': '#0f172a',
                'snow-card': '#1e293b',
                'snow-accent': '#38bdf8',
                'snow-success': '#22c55e',
            }
        },
    },
    plugins: [],
}
