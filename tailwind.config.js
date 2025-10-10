/** @type {import('tailwindcss').Config} */
module.exports = {
    darkMode: ["class"],
    content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
  	extend: {
  		colors: {
  			forest: {
  				'50': '#e8f3ec',
  				'100': '#d1e7d9',
  				'200': '#a3cfb3',
  				'300': '#75b78d',
  				'400': '#479f67',
  				'500': '#386641',
  				'600': '#2d5234',
  				'700': '#223d27',
  				'800': '#16291a',
  				'900': '#0b140d',
  				DEFAULT: '#386641'
  			},
  			sage: {
  				'50': '#f3f7ed',
  				'100': '#e7efdb',
  				'200': '#cfdfb7',
  				'300': '#b7cf93',
  				'400': '#9fbf6f',
  				'500': '#89B153',
  				'600': '#6e8e42',
  				'700': '#526a32',
  				'800': '#374721',
  				'900': '#1b2311',
  				DEFAULT: '#89B153'
  			},
  			'yellow-green': {
  				'50': '#f5f9ed',
  				'100': '#ebf3db',
  				'200': '#d7e7b7',
  				'300': '#c3db93',
  				'400': '#afcf6f',
  				'500': '#A7C957',
  				'600': '#86a146',
  				'700': '#647934',
  				'800': '#435023',
  				'900': '#212811',
  				DEFAULT: '#A7C957'
  			},
  			olive: {
  				'50': '#f9faf3',
  				'100': '#f3f5e7',
  				'200': '#e7ebcf',
  				'300': '#dbe1b7',
  				'400': '#cfd79f',
  				'500': '#CDD993',
  				'600': '#a4ae76',
  				'700': '#7b8258',
  				'800': '#52573b',
  				'900': '#292b1d',
  				DEFAULT: '#CDD993'
  			},
  			orange: {
  				'50': '#fdf6ed',
  				'100': '#fbeddb',
  				'200': '#f7dbb7',
  				'300': '#f3c993',
  				'400': '#efb76f',
  				'500': '#EEA243',
  				'600': '#be8236',
  				'700': '#8f6128',
  				'800': '#5f411b',
  				'900': '#30200d',
  				DEFAULT: '#EEA243'
  			},
  			cream: {
  				'50': '#fefdfb',
  				'100': '#fdfbf7',
  				'200': '#fbf7ef',
  				'300': '#f9f3e7',
  				'400': '#f7efdf',
  				'500': '#F2E8CF',
  				'600': '#c2baa6',
  				'700': '#918b7c',
  				'800': '#615d53',
  				'900': '#302e29',
  				DEFAULT: '#F2E8CF'
  			},
  			'dusty-rose': {
  				'50': '#faf4f3',
  				'100': '#f5e9e7',
  				'200': '#ebd3cf',
  				'300': '#e1bdb7',
  				'400': '#d7a79f',
  				'500': '#D7988C',
  				'600': '#ac7a70',
  				'700': '#815b54',
  				'800': '#563d38',
  				'900': '#2b1e1c',
  				DEFAULT: '#D7988C'
  			},
  			brick: {
  				'50': '#f8ecec',
  				'100': '#f1d9d9',
  				'200': '#e3b3b3',
  				'300': '#d58d8d',
  				'400': '#c76767',
  				'500': '#BC4749',
  				'600': '#96393a',
  				'700': '#712b2c',
  				'800': '#4b1c1d',
  				'900': '#260e0f',
  				DEFAULT: '#BC4749'
  			},
  			rose: {
  				'50': '#f9eded',
  				'100': '#f3dbdb',
  				'200': '#e7b7b7',
  				'300': '#db9393',
  				'400': '#cf6f6f',
  				'500': '#C2585A',
  				'600': '#9b4748',
  				'700': '#743536',
  				'800': '#4e2324',
  				'900': '#271212',
  				DEFAULT: '#C2585A'
  			},
  			background: 'hsl(var(--background))',
  			foreground: 'hsl(var(--foreground))',
  			card: {
  				DEFAULT: 'hsl(var(--card))',
  				foreground: 'hsl(var(--card-foreground))'
  			},
  			popover: {
  				DEFAULT: 'hsl(var(--popover))',
  				foreground: 'hsl(var(--popover-foreground))'
  			},
  			primary: {
  				DEFAULT: 'hsl(var(--primary))',
  				foreground: 'hsl(var(--primary-foreground))'
  			},
  			secondary: {
  				DEFAULT: 'hsl(var(--secondary))',
  				foreground: 'hsl(var(--secondary-foreground))'
  			},
  			muted: {
  				DEFAULT: 'hsl(var(--muted))',
  				foreground: 'hsl(var(--muted-foreground))'
  			},
  			accent: {
  				DEFAULT: 'hsl(var(--accent))',
  				foreground: 'hsl(var(--accent-foreground))'
  			},
  			destructive: {
  				DEFAULT: 'hsl(var(--destructive))',
  				foreground: 'hsl(var(--destructive-foreground))'
  			},
  			border: 'hsl(var(--border))',
  			input: 'hsl(var(--input))',
  			ring: 'hsl(var(--ring))',
  			chart: {
  				'1': 'hsl(var(--chart-1))',
  				'2': 'hsl(var(--chart-2))',
  				'3': 'hsl(var(--chart-3))',
  				'4': 'hsl(var(--chart-4))',
  				'5': 'hsl(var(--chart-5))'
  			},
  			sidebar: {
  				DEFAULT: 'hsl(var(--sidebar-background))',
  				foreground: 'hsl(var(--sidebar-foreground))',
  				primary: 'hsl(var(--sidebar-primary))',
  				'primary-foreground': 'hsl(var(--sidebar-primary-foreground))',
  				accent: 'hsl(var(--sidebar-accent))',
  				'accent-foreground': 'hsl(var(--sidebar-accent-foreground))',
  				border: 'hsl(var(--sidebar-border))',
  				ring: 'hsl(var(--sidebar-ring))'
  			}
  		},
  		backgroundColor: {
  			primary: '#386641',
  			secondary: '#89B153',
  			accent: '#EEA243',
  			success: '#89B153',
  			warning: '#EEA243',
  			danger: '#BC4749',
  			error: '#C2585A',
  			surface: '#F2E8CF'
  		},
  		textColor: {
  			primary: '#386641',
  			secondary: '#89B153',
  			accent: '#EEA243',
  			success: '#89B153',
  			warning: '#EEA243',
  			danger: '#BC4749',
  			error: '#C2585A',
  			muted: '#D7988C'
  		},
  		borderColor: {
  			primary: '#386641',
  			secondary: '#89B153',
  			accent: '#EEA243',
  			success: '#89B153',
  			warning: '#EEA243',
  			danger: '#BC4749',
  			error: '#C2585A'
  		},
  		backgroundImage: {
  			'heat-gradient': 'linear-gradient(to right, #CDD993, #A7C957, #89B153, #386641)'
  		},
  		borderRadius: {
  			lg: 'var(--radius)',
  			md: 'calc(var(--radius) - 2px)',
  			sm: 'calc(var(--radius) - 4px)'
  		}
  	}
  },
  plugins: [require("tailwindcss-animate")],
}