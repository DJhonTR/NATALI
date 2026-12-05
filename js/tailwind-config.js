tailwind.config = {
    theme: {
        extend: {
            fontFamily: {
                playfair: ['"Playfair Display"', 'serif'],
                montserrat: ['"Montserrat"', 'sans-serif'],
                script: ['"Dancing Script"', 'cursive']
            },
            colors: {
                brand: {
                    pink: '#ec4899',
                    rose: '#f472b6',
                    dark: '#be185d',
                    cream: '#fce7f3'
                }
            },
            animation: {
                'float': 'float 6s ease-in-out infinite',
                'heartbeat': 'heartbeat 1.5s ease-in-out infinite',
                'fade-in': 'fadeIn 0.9s ease-out forwards',
                'pulse-glow': 'pulse-glow 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
                'spin-slow': 'spin 5s linear infinite',
            },
            keyframes: {
                float: {
                    '0%, 100%': { transform: 'translateY(0)' },
                    '50%': { transform: 'translateY(-12px)' },
                },
                heartbeat: {
                    '0%, 100%': { transform: 'scale(1)' },
                    '25%': { transform: 'scale(1.12)' },
                    '50%': { transform: 'scale(1)' },
                    '75%': { transform: 'scale(1.12)' },
                },
                fadeIn: {
                    '0%': { opacity: '0', transform: 'translateY(16px)' },
                    '100%': { opacity: '1', transform: 'translateY(0)' },
                },
                'pulse-glow': {
                    '0%, 100%': { opacity: 1 },
                    '50%': { opacity: 0.55 },
                }
            }
        }
    }
};
