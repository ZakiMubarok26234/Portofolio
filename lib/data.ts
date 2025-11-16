export interface Project {
  title: string;
  description: string;
  tags: string[];
  imageUrl: string;
  githubUrl: string;
  liveUrl?: string;
}

export interface Skill {
  name: string;
}

export interface NavLink {
  name: string;
  href: string;
}

export const projectsData: Project[] = [
  {
    title: "Food Recipes App",
    description: "Web aplikasi resep makanan yang menampilkan berbagai resep lezat dengan antarmuka yang ramah pengguna. Aplikasi ini memungkinkan pengguna untuk mencari, menyimpan, dan berbagi resep favorit mereka dengan mudah.",
    tags: ["React.js", "Tailwind CSS", "Stripe"],
    imageUrl: "/img/Food_App.jpg",
    githubUrl: "https://github.com/ZakiMubarok26234/food",
    liveUrl: "https://food-nu-henna.vercel.app/",
  },
  {
    title: "Company Profile Website",
    description: "Situs web profil perusahaan yang responsif dan modern, menampilkan informasi tentang layanan, tim, dan portofolio perusahaan. Dibangun dengan fokus pada desain yang menarik dan pengalaman pengguna yang optimal di berbagai perangkat.",
    tags: ["HTML", "CSS", "JavaScript", ],
    imageUrl: "/img/Company_Profile.jpg",
    githubUrl: "https://github.com/ZakiMubarok26234/company-profile",
    liveUrl: "https://company-profile-five-mu.vercel.app/",
  },
];

export const skillsData: Skill[] = [
  { name: "HTML" },
  { name: "CSS" },
  { name: "JavaScript" },
  { name: "TypeScript" },
  { name: "React" },
  { name: "Next.js" },
  { name: "Tailwind CSS" },
  { name: "Git" },
];

export const navLinks: NavLink[] = [
  { name: "Tentang", href: "#about" },
  { name: "Keterampilan", href: "#skills" },
  { name: "Proyek", href: "#projects" },
  { name: "Kontak", href: "#contact" },
];
