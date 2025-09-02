const headerColor = process.env.VITE_HEADER_COLOR || 'blue-600';

module.exports = {
  content: ["./src/**/*.{html,js,jsx}"],
  darkMode: "class",
  theme: {
    extend: {
      fontFamily: {
        custom: ['"Open Sans"', 'sans-serif'],
      },
      colors: {
        brandBlue: '#1E40AF',
        brandGreen: '#10B981',
        headerBg: headerColor,
      },
      screens: {
        'xs': '480px',
        '3xl': '1920px',
      },
    },
  },
  plugins: [require('@tailwindcss/forms')],
};
