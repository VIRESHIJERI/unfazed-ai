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
                    50: '#f6f2f7',
                    100: '#ebe5ed',
                    200: '#d9cfdf',
                    300: '#c2b4cb',
                    400: '#a293ac',
                    500: '#7b6e89',
                    600: '#685d76',
                    700: '#554b62',
                    800: '#41394b',
                    900: '#302a37',
                },
                accent: {
                    50: '#fbf4f5',
                    100: '#f2e4e7',
                    200: '#e7cfd5',
                    300: '#d8b7c0',
                    400: '#c697a4',
                    500: '#b47c8c',
                    600: '#9b6575',
                    700: '#7f515f',
                    800: '#613e49',
                    900: '#432b33',
                },
                cream: '#F8F5F0',
            },
            fontFamily: {
                sans: ['DM Sans', 'sans-serif'],
                display: ['Cormorant Garamond', 'Georgia', 'serif'],
            },
            borderRadius: {
                'sm': '8px',
                'md': '12px',
                'lg': '20px',
            }
        },
    },
    plugins: [],
}