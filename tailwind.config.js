/** @type {import('tailwindcss').Config} */
module.exports = {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                background: '#0A0E1A',
                card: '#111827',
                border: '#1F2937',
                accent: '#00D4FF',
                gold: '#FFD700',
                danger: '#FF3B3B',
                pitch: '#1A6B2E',
            },
            fontFamily: {
                sans: ['Inter', 'sans-serif'],
                condensed: ['Barlow Condensed', 'sans-serif'],
            },
            backgroundImage: {
                'pitch-lines': 'repeating-linear-gradient(45deg, #0A0E1A, #0A0E1A 12px, #111827 12px, #111827 13px)',
            },
        },
    },
    plugins: [],
}