/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{js,jsx,ts,tsx}', './public/index.html'],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        sans: [
          '-apple-system',
          'BlinkMacSystemFont',
          'Segoe UI',
          'Helvetica',
          'Arial',
          'sans-serif',
          'Apple Color Emoji',
          'Segoe UI Emoji',
        ],
        mono: [
          'SFMono-Regular',
          'Consolas',
          'Liberation Mono',
          'Menlo',
          'monospace',
        ],
      },
      colors: {
        // GitHub Primer Design Tokens
        canvas: {
          default: 'rgb(255, 255, 255)', // White
          overlay: 'rgb(255, 255, 255)',
          inset: 'rgb(248, 249, 250)',
          subtle: 'rgb(240, 246, 252)',
        },
        'canvas-invert': {
          default: 'rgb(255, 255, 255)', // White for invert
          overlay: 'rgb(248, 249, 250)',
          inset: 'rgb(240, 246, 252)',
          subtle: 'rgb(230, 235, 240)',
        },
        fg: {
          default: 'rgb(0, 0, 0)', // Black text
          muted: 'rgb(0, 41, 84)',
          subtle: 'rgb(0, 51, 102)',
          onEmphasis: 'rgb(255, 255, 255)',
        },
        'fg-invert': {
          default: 'rgb(0, 31, 63)', // Navy text for invert
          muted: 'rgb(0, 41, 84)',
          subtle: 'rgb(0, 51, 102)',
          onEmphasis: 'rgb(255, 255, 255)',
        },
        border: {
          default: 'rgb(208, 215, 222)',
          muted: 'rgb(208, 215, 222)',
          subtle: 'rgb(240, 246, 252)',
          invert: 'rgb(48, 54, 61)',
        },
        neutral: {
          emphasis: 'rgb(9, 105, 218)',
          emphasisPlus: 'rgb(0, 92, 197)',
          muted: 'rgb(107, 114, 128)',
          subtle: 'rgb(175, 184, 193)',
        },
        accent: {
          fg: 'rgb(9, 105, 218)',
          emphasis: 'rgb(9, 105, 218)',
          muted: 'rgb(56, 139, 253)',
          subtle: 'rgb(201, 225, 255)',
        },
        success: {
          fg: 'rgb(31, 136, 61)',
          emphasis: 'rgb(31, 136, 61)',
          muted: 'rgb(46, 160, 67)',
          subtle: 'rgb(212, 237, 218)',
        },
        attention: {
          fg: 'rgb(130, 80, 0)',
          emphasis: 'rgb(154, 103, 0)',
          muted: 'rgb(187, 128, 9)',
          subtle: 'rgb(255, 235, 153)',
        },
        severe: {
          fg: 'rgb(154, 26, 26)',
          emphasis: 'rgb(207, 34, 46)',
          muted: 'rgb(212, 76, 71)',
          subtle: 'rgb(255, 218, 220)',
        },
        danger: {
          fg: 'rgb(207, 34, 46)',
          emphasis: 'rgb(207, 34, 46)',
          muted: 'rgb(212, 76, 71)',
          subtle: 'rgb(255, 218, 220)',
        },
        open: {
          fg: 'rgb(31, 136, 61)',
          emphasis: 'rgb(31, 136, 61)',
          muted: 'rgb(46, 160, 67)',
          subtle: 'rgb(212, 237, 218)',
        },
        closed: {
          fg: 'rgb(207, 34, 46)',
          emphasis: 'rgb(207, 34, 46)',
          muted: 'rgb(212, 76, 71)',
          subtle: 'rgb(255, 218, 220)',
        },
        done: {
          fg: 'rgb(130, 80, 0)',
          emphasis: 'rgb(154, 103, 0)',
          muted: 'rgb(187, 128, 9)',
          subtle: 'rgb(255, 235, 153)',
        },
        sponsors: {
          fg: 'rgb(250, 51, 143)',
          emphasis: 'rgb(250, 51, 143)',
          muted: 'rgb(250, 51, 143)',
          subtle: 'rgb(255, 240, 245)',
        },
      },
      spacing: {
        0.5: '2px',
        1: '4px',
        1.5: '6px',
        2: '8px',
        2.5: '10px',
        3: '12px',
        4: '16px',
        5: '20px',
        6: '24px',
        7: '28px',
        8: '32px',
        9: '36px',
        10: '40px',
        12: '48px',
        16: '64px',
        20: '80px',
        24: '96px',
        28: '112px',
        32: '128px',
        36: '144px',
        40: '160px',
        44: '176px',
        48: '192px',
        52: '208px',
        56: '224px',
        60: '240px',
        64: '256px',
        72: '288px',
        80: '320px',
        96: '384px',
      },
      fontSize: {
        xs: ['12px', { lineHeight: '18px' }],
        sm: ['14px', { lineHeight: '20px' }],
        base: ['16px', { lineHeight: '24px' }],
        lg: ['18px', { lineHeight: '28px' }],
        xl: ['20px', { lineHeight: '28px' }],
        '2xl': ['24px', { lineHeight: '32px' }],
        '3xl': ['30px', { lineHeight: '36px' }],
        '4xl': ['36px', { lineHeight: '40px' }],
        '5xl': ['48px', { lineHeight: '1' }],
        '6xl': ['60px', { lineHeight: '1' }],
      },
      borderRadius: {
        none: '0',
        sm: '3px',
        md: '6px',
        lg: '12px',
        xl: '16px',
        '2xl': '24px',
        full: '9999px',
      },
      boxShadow: {
        small: '0 1px 0 rgba(31, 35, 40, 0.04)',
        medium: '0 3px 6px rgba(140, 149, 159, 0.15)',
        large: '0 8px 24px rgba(140, 149, 159, 0.2)',
        extraLarge: '0 12px 28px rgba(140, 149, 159, 0.3)',
        'inner-light': 'inset 0 2px 4px 0 rgba(255, 255, 255, 0.1)',
        glow: '0 0 20px rgba(9, 105, 218, 0.3)',
        elegant: '0 10px 30px rgba(0, 0, 0, 0.1), 0 1px 8px rgba(0, 0, 0, 0.1)',
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'gradient-conic':
          'conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))',
        'hero-pattern':
          'linear-gradient(135deg, rgba(9, 105, 218, 0.1) 0%, rgba(31, 136, 61, 0.1) 100%)',
        glass:
          'linear-gradient(135deg, rgba(255, 255, 255, 0.1), rgba(255, 255, 255, 0))',
        'dark-glass':
          'linear-gradient(135deg, rgba(255, 255, 255, 0.05), rgba(255, 255, 255, 0))',
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-in-out',
        'slide-up': 'slideUp 0.3s ease-out',
        float: 'float 3s ease-in-out infinite',
        glow: 'glow 2s ease-in-out infinite',
        shimmer: 'shimmer 2s linear infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(10px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        glow: {
          '0%, 100%': { boxShadow: '0 0 20px rgba(9, 105, 218, 0.3)' },
          '50%': { boxShadow: '0 0 30px rgba(9, 105, 218, 0.6)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
      },
    },
  },
  plugins: [],
};
