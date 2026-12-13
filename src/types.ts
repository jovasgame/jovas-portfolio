export type ProjectCategory =
  | 'Animación'
  | 'Ilustración'
  | 'Modelado 3D'
  | 'Arte Conceptual'
  | 'Marcas & Branding'
  | 'Fotografía';

export interface ProjectSpec {
  label: string;
  value: string;
}

export interface Project {
  id: string;
  title: string;
  category: ProjectCategory;
  year: string;
  description: string;
  fullDescription?: string;
  imageUrl: string;
  galleryUrls?: string[];
  videoUrl?: string;
  thumbnailUrl?: string;
  tags: string[];
  featured: boolean;
  /** Si es false, no aparece en los paneles del inicio (sigue visible en /trabajos) */
  showInHome?: boolean;
  client?: string;
  specs?: ProjectSpec[];
  createdAt: string;
}

export interface PhotoItem {
  id: string;
  title: string;
  category: string;
  imageUrl: string;
  description?: string;
  cameraSpecs?: string;
  createdAt: string;
}

export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  projectType: string;
  budget?: string;
  message: string;
  date: string;
  read: boolean;
}

export interface SocialLinkItem {
  id: string;
  name: string;
  url: string;
  icon?: string;
}

export interface UserProfile {
  name: string;
  title: string;
  tagline: string;
  bioParagraphs: string[];
  experienceYears: string;
  projectsCompletedCount: string;
  email: string;
  avatarUrl?: string;
  socialLinks: {
    instagram: string;
    artstation: string;
    linkedin: string;
    behance: string;
    vimeo: string;
  };
  customSocialLinks?: SocialLinkItem[];
}

export interface SiteTexts {
  enfoqueTitle: string;
  enfoqueBody1: string;
  enfoqueBody2: string;
  aboutTitle: string;
  aboutBody: string;
}

export interface BrandAssets {
  logoUrl?: string;
  brandText?: string;
  brandSubtext?: string;
  heroText: string;
  heroSubtext: string;
  heroBgUrl?: string;
  metallicIconUrl?: string;
  /** Textos editables de la pagina de inicio */
  siteTexts?: SiteTexts;
  /** Imagen elegida para cada disciplina en la seccion de Servicios (clave = slug) */
  serviceImages?: Record<string, string>;
  /** Titulo y descripcion editables por disciplina en Servicios (clave = slug) */
  serviceTexts?: Record<string, { title?: string; description?: string }>;
}

export interface Stats {
  totalViews: string;
  newLeadsCount: number;
  activeProjectsCount: number;
  retentionRate: string;
}
