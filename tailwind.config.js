module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    screens: {
      'xs': { 'max': '320px' },
      // => @media (max-width: 320px) { ... } — very small phones only

      'sm': '640px',
      // => @media (min-width: 640px) { ... }

      'md': '768px',
      // => @media (min-width: 768px) { ... }

      'lg': '1024px',
      // => @media (min-width: 1024px) { ... }

      'xl': '1280px',
      // => @media (min-width: 1280px) { ... }
    },
    extend: {
      fontFamily: {
        // Two typefaces site-wide: Fraunces for display headings, Manrope for
        // everything else. The older names stay as aliases so existing classes
        // (font-wilkysta, font-grotesk, font-merriweather) keep working.
        display: ['Fraunces', 'Georgia', 'serif'],
        sans: ['Manrope', 'system-ui', 'sans-serif'],
        grotesk: ['Manrope', 'system-ui', 'sans-serif'],
        manrope: ['Manrope', 'system-ui', 'sans-serif'],
        wilkysta: ['Fraunces', 'Georgia', 'serif'],
        merriweather: ['Fraunces', 'Georgia', 'serif'],
      },
      colors: {
        'spring-sky': '#4D6BB5',
        garden: '#5C7A4C',
        'garden-dark': '#44603A',
        coral: '#D66B4E',
        // Darker shades for small text and for white text on a coloured fill,
        // so they meet WCAG AA contrast (4.5:1) on the cream background.
        'coral-ink': '#A9543D',
        // Coral for text on the case studies' paper background, which is a touch
        // darker than the cream the two shades above were picked for.
        'coral-text': '#94452F',
        'coral-deep': '#B55A42',
        'coral-dark': '#D6461F',
        ink: '#1C1B1A',
        butter: '#FFD786',
        peach: '#F1A17A',
        rose: '#D68D8D',
        denim: '#6F8ABD',
        sage: '#A6BA9E',
        primary: {
          DEFAULT: '#FAC1A8',
          light: '#fdd5c4',
          dark: '#f8b195',
        },
        background: {
          DEFAULT: '#FAF6EF',
          cream: '#FFEFEe',
          surface: '#F4F0EB',
        },
        mindlabs: {
          orange: '#FF8200',
          ink: '#A85500',
          blue: '#004466',
          cream: '#FAF6EF',
          grey: '#5F5F5F',
        },
        phcompass: {
          teal: '#0983C8',
          ink: '#0771AD',
          navy: '#153E4A',
          cream: '#FAF6EF',
        },
        superatom: {
          purple: '#533AFD',
          navy: '#0D1738',
        },
        dubai: {
          gold: '#A8843F',
          ink: '#846831',
        },
        taftampa: {
          accent: '#EA580C',
          ink: '#BB4609',
          light: '#FB923C',
          cream: '#FAF6EF',
        },
        'tuft-bush': {
          '50': '#fef6f2',
          '100': '#ffeae1',
          '200': '#ffd6c5',
          '300': '#febea3',
          '400': '#fb976e',
          '500': '#f27541',
          '600': '#e05a22',
          '700': '#bc4919',
          '800': '#9b3f19',
          '900': '#81391b',
          '950': '#461b09',
        },
      },
      fontSize: {
        'display-xl': ['9rem', { lineHeight: '1' }],
        'display-lg': ['7rem', { lineHeight: '1.1' }],
        'display-md': ['5rem', { lineHeight: '1.2' }],
        'display-sm': ['4rem', { lineHeight: '1.2' }],
      },
    },
  },
  plugins: [],
}
