# Portofolio Me

Web portofolio profesional yang dibangun dengan Next.js dan Tailwind CSS.

## Fitur

- ✨ Design modern dan responsif
- 🎨 Tailwind CSS untuk styling
- ⚡ Next.js 14 dengan App Router
- 📱 Mobile-friendly
- 🔄 Smooth scrolling navigation
- 🎯 Section-based layout

## Struktur Folder

```
portofolio-me/
├── app/                    # App directory Next.js
│   ├── layout.tsx          # Root layout
│   ├── page.tsx            # Home page
│   └── globals.css         # Global styles
├── components/
│   ├── ui/                 # UI components
│   │   ├── Button.tsx
│   │   ├── ProjectCard.tsx
│   │   └── SectionWrapper.tsx
│   ├── icons/              # Icon components
│   │   ├── Github.tsx
│   │   ├── Linkedin.tsx
│   │   ├── Mail.tsx
│   │   ├── Download.tsx
│   │   ├── Menu.tsx
│   │   ├── X.tsx
│   │   ├── Code.tsx
│   │   ├── ExternalLink.tsx
│   │   └── index.ts
│   └── sections/           # Section components
│       ├── Navbar.tsx
│       ├── HeroSection.tsx
│       ├── AboutSection.tsx
│       ├── SkillsSection.tsx
│       ├── ProjectsSection.tsx
│       ├── ContactSection.tsx
│       ├── Footer.tsx
│       └── index.ts
├── lib/
│   └── data.ts             # Static data (projects, skills, nav links)
├── public/                 # Static assets
├── package.json
├── tsconfig.json
├── tailwind.config.ts
├── postcss.config.js
├── next.config.js
└── README.md
```

## Instalasi

### Prerequisites

- Node.js 18+
- npm atau yarn

### Setup

1. Clone repository atau masuk ke direktori project:

```bash
cd portofolio-me
```

2. Install dependencies:

```bash
npm install
# atau
yarn install
```

3. Jalankan development server:

```bash
npm run dev
# atau
yarn dev
```

4. Buka browser dan kunjungi [http://localhost:3000](http://localhost:3000)

## Customization

### Update Data

Edit file `lib/data.ts` untuk mengubah:

- Projects data
- Skills data
- Navigation links

### Update Personal Info

Cari dan ganti "NamaAnda" dengan nama Anda di:

- `components/sections/Navbar.tsx`
- `components/sections/Footer.tsx`
- `app/layout.tsx` (metadata)

### Update Links

Update social media dan email links di:

- `components/sections/Navbar.tsx`
- `components/sections/Footer.tsx`
- `components/sections/ContactSection.tsx`

### Update Styles

Modifikasi Tailwind classes di komponen atau edit `tailwind.config.ts` untuk custom theme.

## Build

```bash
npm run build
npm run start
```

## Dependencies

- `next@^14.0.0` - React framework
- `react@^18.2.0` - UI library
- `tailwindcss@^3.3.5` - CSS framework
- `typescript@^5.2.0` - Language
- `lucide-react@^0.292.0` - Icon library (optional)

## License

MIT

## Author

NamaAnda
