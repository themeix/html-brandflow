module.exports = {
  mode: 'jit',
  purge: ['./*.html'],
  darkMode: "class",
  corePlugins: {
    container: true
  },





  plugins: [
    
    function ({ addComponents }) {
      addComponents({

        '.container': {
          maxWidth: '100%',
          '@screen sm': {
            maxWidth: '640px',
          },
          '@screen md': {
            maxWidth: '768px',
          },
          '@screen lg': {
            maxWidth: '1224px', 
          },
          '@screen xl': {
            maxWidth: '1380px',
          },
          '@screen 2xl': {
            maxWidth: '1680px',
          },


        }

      })
    }
  ],

  theme: {

    extend: {
      container: {
        center: true,
        padding: '1rem',
      },
      lineClamp: {
        2: '2',
      },

      
      colors: {
        dark: {
          600: '#17171A',
          800: '#000000',
        },
        goldenrod: {
          800: '#EABA3F',
          200: '#2c271e',
          
          
        },

        gray: {
          600: '#A3A3A3',
          400: '#2C2C2C',
          300: '#444444',
          
          
        },
       
      },
      animation: {
        anim_moveBottom : 'anim_moveBottom 3s linear 0s infinite alternate',
      },
      keyframes: {
        anim_moveBottom : {
          '0%': { transform: 'translateY(0px)' },
          '100%': { transform: 'translateY(20px)' },
        }
      },


      backgroundImage: {
        "curved-blue-gradient": "url(/imagenes/precios/curved-blue-gradient-bg.svg)",
        "border-gradient": "linear-gradient(90deg, #C84E89 0%, #F15F79 100%);",

        "gradient-bg": "linear-gradient(180deg, rgba(255, 255, 255, 0) 0%, rgba(0, 0, 0, 0.6) 100%)",
        "gradient-m": "linear-gradient(151deg,#c3f9ef 30px,rgba(248,248,248,0)32%)",
        "gradient-lg": "linear-gradient(90deg, rgba(43, 192, 228, 0.1) 0%, rgba(234, 236, 198, 0.1) 100%)",
        "gradient-xl": "linear-gradient(98.44deg, rgba(255, 223, 162, 0.4) -1.68%, rgba(132, 195, 238, 0.4) 95.72%)"

        
      },

      placeholderColor: theme => theme('colors'),
      placeholderColor: {
        "coolGray-600": "#4B5563",
      },
      borderColor: theme => ({
        ...theme('colors'),
        DEFAULT: theme('colors.gray.300', 'currentColor'),

      }),
      borderWidth: {
        DEFAULT: '1px',
        '0': '0',
        '2': '2px',
        '3': '3px',

      },
      blur: {
        xs: '2px',
      },

      borderRadius: {
        'none': '0',
        DEFAULT: '0',
        'sm': '0.375rem',
        'md': '8px',
        '4': '16px',

      },

      fontFamily: {
        heading_font: [
          '"Work Sans", sans-serif',
        ],
        body_font: [
    
          '"DM Sans",sans-serif',

        ],
      },

      fontSize: {
        '2xl': '24px',
        '3xl': '28px',
        '4xl': '34px',
        '5xl': '42px',
        '6xl': '50px',
        '7xl': '56px',
        '60': '60px',
       
      },
      boxShadow: {
        base: ' 0 -7px 52px -12px rgb(0 0 0 / 20%)',



      },
      maxWidth: {
        '20': '80px',

      },
      maxHeight: {
        '80': '320px',

      },
      minWidth: {


      },
      minHeight: {

      },
      width: {
        '12.5': '3.125em',

      },
      height: {
        '12.5': '3.125em',
      },
      scale: {
        '25': '.25',
      },
      zIndex: {
        '0': 0,
        '1': -1,
        '2': 2,
        '100': 100,
        'auto': 'auto',
        '999': 999,
        'auto': 'auto',
      },
      grayscale: {
        1: '1',
      },

      spacing: {
        '5.5': '22px',


      },
      opacity: {
        '10': '10%',
        '1': '1',
      },

      borderOpacity: {
        '50': '.5',

      },
      lineHeight: {
        '1.6': '1.6',


      },
     
    },
  },
  // Other stuff
};