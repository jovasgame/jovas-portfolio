import React, { useState } from 'react';
import { usePortfolio } from '../context/PortfolioContext';
import { Project, ProjectCategory, ProjectSpec, SocialLinkItem, PhotoItem } from '../types';
import { ImageUploader } from './ImageUploader';
import { SiteTextsEditor } from './admin/SiteTextsEditor';
import { ServiceImagesEditor } from './admin/ServiceImagesEditor';
import { ArchiveImportPanel } from './admin/ArchiveImportPanel';
import { ProjectThumbnail } from './ProjectThumbnail';
import { 
 Plus, 
 Edit3, 
 Trash2, 
 Star, 
 Search, 
 X, 
 Check, 
 Save, 
 LogOut, 
 LayoutDashboard, 
 FolderKanban, 
 MessageSquare, 
 User, 
 BarChart3, 
 Sparkles, 
 Flame, 
 RefreshCw,
 Eye,
 ExternalLink,
 Layers,
 ArrowLeft,
 Image as ImageIcon,
 Upload,
 Copy,
 Activity,
 ShieldCheck,
 TrendingUp,
 Clock,
 Zap,
 Globe,
 Sliders,
 Mail,
 CheckCircle2,
 AlertCircle,
 Share2,
 Camera,
 Download,
 UploadCloud
} from 'lucide-react';
import { getDirectThumbnailUrl, isGoogleDriveUrl, parseMediaUrl, parseGoogleDriveUrl, isDirectVideoUrl, getCategoryFallbackImage, handleThumbFallback } from '../utils/mediaUtils';

import { getStoredAnalytics, fetchCloudAnalytics, AnalyticsData } from '../utils/analyticsTracker';

interface AdminDashboardProps {
 onCloseDashboard: () => void;
}

export const AdminDashboard: React.FC<AdminDashboardProps> = ({ onCloseDashboard }) => {
 const {
 projects,
 addProject,
 updateProject,
 deleteProject,
 toggleFeatured,
 toggleShowInHome,
 photos,
 addPhotoItem,
 updatePhotoItem,
 deletePhotoItem,
 messages,
 refreshMessages,
 markMessageAsRead,
 deleteMessage,
 profile,
 updateProfile,
 brandAssets,
 updateBrandAssets,
 stats,
 logoutAdmin,
 resetToDefaults,
 syncToCloud,
 cloudSyncStatus,
 cloudSyncError
 } = usePortfolio();

 const [activeTab, setActiveTab] = useState<'stats' | 'projects' | 'photos' | 'profile' | 'brand' | 'images' | 'messages'>('stats');
 
 // Real Analytics State (Cloudflare D1 global metrics with local fallback)
 const [realAnalytics, setRealAnalytics] = useState<AnalyticsData>(() => getStoredAnalytics());
 const [analyticsSource, setAnalyticsSource] = useState<'d1' | 'local'>('local');

 const loadLiveAnalytics = React.useCallback(async () => {
 const res = await fetchCloudAnalytics();
 setRealAnalytics(res.data);
 setAnalyticsSource(res.source);
 }, []);

 // Auto-refresh real-time analytics from Cloudflare D1 every 15 seconds while stats tab is active
 React.useEffect(() => {
 if (activeTab !== 'stats') return;
 loadLiveAnalytics();
 const timer = setInterval(() => {
 loadLiveAnalytics();
 }, 15000);
 return () => clearInterval(timer);
 }, [activeTab, loadLiveAnalytics]);

 // Refresh inbox messages from Cloudflare D1 when opening messages tab
 React.useEffect(() => {
 if (activeTab === 'messages') {
 refreshMessages();
 }
 // eslint-disable-next-line react-hooks/exhaustive-deps
 }, [activeTab]);
 
 // Search & Filter in Dashboard
 const [searchTerm, setSearchTerm] = useState('');
 const [categoryFilter, setCategoryFilter] = useState<string>('Todos');

 // Edit/Create Project Modal state
 const [editingProject, setEditingProject] = useState<Project | null>(null);
 const [isCreatingNew, setIsCreatingNew] = useState(false);

 // Edit/Create Photo Modal state
 const [editingPhoto, setEditingPhoto] = useState<PhotoItem | null>(null);
 const [isCreatingPhoto, setIsCreatingPhoto] = useState(false);
 const [photoTitle, setPhotoTitle] = useState('');
 const [photoCategory, setPhotoCategory] = useState('Retrato');
 const [photoImageUrl, setPhotoImageUrl] = useState('');
 const [photoDescription, setPhotoDescription] = useState('');
 const [photoCameraSpecs, setPhotoCameraSpecs] = useState('');

 const openCreatePhotoModal = () => {
 setEditingPhoto(null);
 setIsCreatingPhoto(true);
 setPhotoTitle('');
 setPhotoCategory('Retrato');
 setPhotoImageUrl('https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=1200&q=80');
 setPhotoDescription('');
 setPhotoCameraSpecs('Sony A7IV • 85mm f/1.4 • ISO 400');
 };

 const openEditPhotoModal = (p: PhotoItem) => {
 setEditingPhoto(p);
 setIsCreatingPhoto(false);
 setPhotoTitle(p.title);
 setPhotoCategory(p.category);
 setPhotoImageUrl(p.imageUrl);
 setPhotoDescription(p.description || '');
 setPhotoCameraSpecs(p.cameraSpecs || '');
 };

 const handleSavePhoto = (e: React.FormEvent) => {
 e.preventDefault();
 if (!photoTitle || !photoImageUrl) return;

 if (isCreatingPhoto) {
 addPhotoItem({
 title: photoTitle,
 category: photoCategory,
 imageUrl: photoImageUrl,
 description: photoDescription || undefined,
 cameraSpecs: photoCameraSpecs || undefined
 });
 showToast('¡Fotografía agregada con éxito a la galería!');
 } else if (editingPhoto) {
 updatePhotoItem(editingPhoto.id, {
 title: photoTitle,
 category: photoCategory,
 imageUrl: photoImageUrl,
 description: photoDescription || undefined,
 cameraSpecs: photoCameraSpecs || undefined
 });
 showToast('¡Fotografía actualizada exitosamente!');
 }

 setEditingPhoto(null);
 setIsCreatingPhoto(false);
 };

 // Form Fields State
 const [title, setTitle] = useState('');
 const [category, setCategory] = useState<ProjectCategory>('Animación');
 const [year, setYear] = useState('2024');
 const [description, setDescription] = useState('');
 const [fullDescription, setFullDescription] = useState('');
 const [imageUrl, setImageUrl] = useState('');
 const [videoUrl, setVideoUrl] = useState('');
 const [thumbnailUrl, setThumbnailUrl] = useState('');
 const [mediaUrl, setMediaUrl] = useState('');
 const [tagsInput, setTagsInput] = useState('');
 const [client, setClient] = useState('');
 const [featured, setFeatured] = useState(false);
 const [showInHome, setShowInHome] = useState(true);
 const [galleryUrls, setGalleryUrls] = useState<string[]>([]);

 // Specifications
 const [specs, setSpecs] = useState<ProjectSpec[]>([]);

 // Profile & Brand Form State
 const [profileName, setProfileName] = useState(profile.name);
 const [profileTitle, setProfileTitle] = useState(profile.title);
 const [profileBio, setProfileBio] = useState(profile.bioParagraphs.join('\n\n'));
 const [experienceYears, setExperienceYears] = useState(profile.experienceYears);
 const [projectsCount, setProjectsCount] = useState(profile.projectsCompletedCount);
 const [heroText, setHeroText] = useState(brandAssets.heroText);
 const [profileAvatar, setProfileAvatar] = useState(profile.avatarUrl || '');
 const [heroBgUrl, setHeroBgUrl] = useState(brandAssets.heroBgUrl || '');
 const [logoUrl, setLogoUrl] = useState(brandAssets.logoUrl || '');
 const [metallicIconUrl, setMetallicIconUrl] = useState(brandAssets.metallicIconUrl || '');
 const [brandText, setBrandText] = useState(brandAssets.brandText || 'JOVAS');
 const [brandSubtext, setBrandSubtext] = useState(brandAssets.brandSubtext || 'Motion Design');

 // Dynamic Social Media Links List State
 const [socialLinksList, setSocialLinksList] = useState<SocialLinkItem[]>(() => {
 if (profile.customSocialLinks && profile.customSocialLinks.length > 0) {
 return profile.customSocialLinks;
 }
 return [
 { id: '1', name: 'Instagram', url: profile.socialLinks?.instagram || 'https://instagram.com', icon: 'instagram' },
 { id: '2', name: 'ArtStation', url: profile.socialLinks?.artstation || 'https://artstation.com', icon: 'artstation' },
 { id: '3', name: 'Vimeo', url: profile.socialLinks?.vimeo || 'https://vimeo.com', icon: 'vimeo' },
 { id: '4', name: 'LinkedIn', url: profile.socialLinks?.linkedin || 'https://linkedin.com', icon: 'linkedin' }
 ];
 });

 const handleAddSocialLink = () => {
 setSocialLinksList(prev => [
 ...prev,
 { id: Date.now().toString(), name: 'Nueva Red', url: 'https://', icon: 'globe' }
 ]);
 };

 const handleUpdateSocialLink = (id: string, field: keyof SocialLinkItem, val: string) => {
 setSocialLinksList(prev =>
 prev.map(item => (item.id === id ? { ...item, [field]: val } : item))
 );
 };

 const handleDeleteSocialLink = (id: string) => {
 setSocialLinksList(prev => prev.filter(item => item.id !== id));
 };

 // Feedback toast
 const [toastMsg, setToastMsg] = useState('');

 const showToast = (msg: string) => {
 setToastMsg(msg);
 setTimeout(() => setToastMsg(''), 3500);
 };

 const handleMediaUrlChange = (val: string) => {
 setMediaUrl(val);
 if (!val) {
 setImageUrl('');
 setVideoUrl('');
 return;
 }
 
 // Direct uploaded images (Base64 data:image, blob:, or image extensions)
 if (val.startsWith('data:image/') || val.startsWith('blob:') || /\.(jpg|jpeg|png|webp|gif|svg)(\?.*)?$/i.test(val)) {
 setImageUrl(val);
 setVideoUrl('');
 return;
 }

 // Direct uploaded videos or video links
 if (val.startsWith('data:video/') || /\.(mp4|webm|mov|ogg)(\?.*)?$/i.test(val)) {
 setVideoUrl(val);
 if (!imageUrl || imageUrl.includes('unsplash')) {
 setImageUrl(getDirectThumbnailUrl(val));
 }
 return;
 }

 // Google Drive, YouTube, Vimeo or generic links
 const parsed = parseMediaUrl(val);
 if (parsed.type === 'video' || parsed.type === 'iframe') {
 setVideoUrl(val);
 setImageUrl(getDirectThumbnailUrl(val));
 } else {
 setImageUrl(val);
 setVideoUrl('');
 }
 };

 const openCreateModal = () => {
 setEditingProject(null);
 setIsCreatingNew(true);
 setTitle('');
 setCategory('Animación');
 setYear('2024');
 setDescription('');
 setFullDescription('');
 setImageUrl('https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=1200&q=80');
 setVideoUrl('');
 setThumbnailUrl('');
 setMediaUrl('');
 setTagsInput('Motion Graphics, 3D Render');
 setClient('');
 setFeatured(false);
 setShowInHome(true);
 setSpecs([
 { label: 'Resolución', value: '4K Ultra HD' },
 { label: 'FPS', value: '60 FPS' }
 ]);
 };

 const handleExportBackup = () => {
 const backupData = {
 projects,
 photos,
 profile,
 brandAssets,
 stats,
 exportedAt: new Date().toISOString()
 };
 const jsonString = JSON.stringify(backupData, null, 2);
 const blob = new Blob([jsonString], { type: 'application/json' });
 const url = URL.createObjectURL(blob);
 const link = document.createElement('a');
 link.href = url;
 link.download = `jovas-portfolio-backup-${new Date().toISOString().split('T')[0]}.json`;
 link.click();
 URL.revokeObjectURL(url);
 showToast('¡Copia de seguridad descargada!');
 };

 const handleExportInitialDataTS = () => {
 const tsContent = `import { Project, PhotoItem, UserProfile, BrandAssets, ContactMessage, Stats } from '../types';

export const initialProjects: Project[] = ${JSON.stringify(projects, null, 2)};

export const initialProfile: UserProfile = ${JSON.stringify(profile, null, 2)};

export const initialBrandAssets: BrandAssets = ${JSON.stringify(brandAssets, null, 2)};

export const initialMessages: ContactMessage[] = [];

export const initialStats: Stats = ${JSON.stringify(stats, null, 2)};

export const initialPhotos: PhotoItem[] = ${JSON.stringify(photos, null, 2)};
`;

 const blob = new Blob([tsContent], { type: 'text/typescript' });
 const url = URL.createObjectURL(blob);
 const link = document.createElement('a');
 link.href = url;
 link.download = 'initialData.ts';
 link.click();
 URL.revokeObjectURL(url);
 showToast('¡Archivo initialData.ts generado! Reemplázalo en src/data/initialData.ts para sincronizar en GitHub.');
 };

 const handleImportBackup = (e: React.ChangeEvent<HTMLInputElement>) => {
 const file = e.target.files?.[0];
 if (!file) return;
 const reader = new FileReader();
 reader.onload = (event) => {
 try {
 const data = JSON.parse(event.target?.result as string);
 if (data && data.projects && Array.isArray(data.projects)) {
 localStorage.setItem('jovas_portfolio_v4_clean_projects', JSON.stringify(data.projects));
 if (data.photos) localStorage.setItem('jovas_portfolio_v4_clean_photos', JSON.stringify(data.photos));
 if (data.profile) localStorage.setItem('jovas_portfolio_v4_clean_profile', JSON.stringify(data.profile));
 if (data.brandAssets) localStorage.setItem('jovas_portfolio_v4_clean_brand_assets', JSON.stringify(data.brandAssets));
 if (data.stats) localStorage.setItem('jovas_portfolio_v4_clean_stats', JSON.stringify(data.stats));
 
 showToast(`¡Restaurados ${data.projects.length} proyectos con éxito!`);
 setTimeout(() => {
 window.location.reload();
 }, 1000);
 } else {
 showToast('El archivo JSON no tiene un formato válido');
 }
 } catch (err) {
 showToast('Error al procesar el archivo JSON');
 }
 };
 reader.readAsText(file);
 };

 const openEditModal = (p: Project) => {
 setEditingProject(p);
 setIsCreatingNew(false);
 setTitle(p.title);
 setCategory(p.category);
 setYear(p.year);
 setDescription(p.description);
 setFullDescription(p.fullDescription || p.description);
 setImageUrl(p.imageUrl);
 setVideoUrl(p.videoUrl || '');
 setThumbnailUrl(p.thumbnailUrl || '');
 setMediaUrl(p.videoUrl || p.imageUrl || '');
 setGalleryUrls(
 p.galleryUrls && p.galleryUrls.length > 0
 ? [...p.galleryUrls]
 : p.imageUrl ? [p.imageUrl] : []
 );
 setTagsInput(p.tags.join(', '));
 setClient(p.client || '');
 setFeatured(p.featured);
 setShowInHome(p.showInHome !== false);
 setSpecs(p.specs || []);
 };

 const handleSaveProject = (e: React.FormEvent) => {
 e.preventDefault();
 if (!title) return;

 const tagsArray = tagsInput.split(',').map(t => t.trim()).filter(Boolean);
 const rawMedia = mediaUrl || imageUrl || videoUrl;
 const driveParsed = parseGoogleDriveUrl(rawMedia);

 let finalImageUrl = imageUrl;
 let finalVideoUrl = videoUrl;

 if (driveParsed) {
 finalImageUrl = `https://drive.google.com/thumbnail?id=${driveParsed.id}&sz=w1200`;
 finalVideoUrl = `https://drive.google.com/file/d/${driveParsed.id}/preview`;
 } else if (rawMedia) {
 if (rawMedia.startsWith('data:image/') || rawMedia.startsWith('blob:') || /\.(jpg|jpeg|png|webp|gif|svg)(\?.*)?$/i.test(rawMedia)) {
 finalImageUrl = rawMedia;
 finalVideoUrl = '';
 } else if (rawMedia.startsWith('data:video/') || /\.(mp4|webm|mov|ogg)(\?.*)?$/i.test(rawMedia)) {
 finalVideoUrl = rawMedia;
 if (!finalImageUrl) finalImageUrl = getDirectThumbnailUrl(rawMedia);
 } else {
 const parsed = parseMediaUrl(rawMedia);
 if (parsed.type === 'video' || parsed.type === 'iframe') {
 finalVideoUrl = rawMedia;
 if (!finalImageUrl) finalImageUrl = getDirectThumbnailUrl(rawMedia);
 } else {
 finalImageUrl = rawMedia;
 finalVideoUrl = '';
 }
 }
 }

 // Process galleryUrls
 const cleanedGallery = galleryUrls.map(u => u.trim()).filter(Boolean);
 if (finalImageUrl && !cleanedGallery.includes(finalImageUrl)) {
 cleanedGallery.unshift(finalImageUrl);
 }
 const finalGalleryUrls = cleanedGallery.length > 0 ? Array.from(new Set(cleanedGallery)) : undefined;

 if (isCreatingNew) {
 addProject({
 title,
 category,
 year,
 description,
 fullDescription: fullDescription || description,
 imageUrl: finalImageUrl,
 galleryUrls: finalGalleryUrls,
 videoUrl: finalVideoUrl || undefined,
 thumbnailUrl: thumbnailUrl || undefined,
 tags: tagsArray,
 featured,
 showInHome,
 client: client || undefined,
 specs
 });
 showToast('¡Proyecto creado con éxito en tiempo real!');
 } else if (editingProject) {
 updateProject(editingProject.id, {
 title,
 category,
 year,
 description,
 fullDescription: fullDescription || description,
 imageUrl: finalImageUrl,
 galleryUrls: finalGalleryUrls,
 videoUrl: finalVideoUrl || undefined,
 thumbnailUrl: thumbnailUrl || undefined,
 tags: tagsArray,
 featured,
 showInHome,
 client: client || undefined,
 specs
 });
 showToast('¡Proyecto actualizado en tiempo real!');
 }

 setEditingProject(null);
 setIsCreatingNew(false);
 setTimeout(() => {
 syncToCloud();
 }, 100);
 };

 const handleSaveProfile = (e: React.FormEvent) => {
 e.preventDefault();
 const paragraphs = profileBio.split('\n\n').filter(Boolean);
 updateProfile({
 name: profileName,
 title: profileTitle,
 bioParagraphs: paragraphs,
 experienceYears,
 projectsCompletedCount: projectsCount,
 avatarUrl: profileAvatar,
 customSocialLinks: socialLinksList
 });
 updateBrandAssets({
 heroText,
 heroBgUrl,
 logoUrl,
 brandText,
 brandSubtext,
 metallicIconUrl
 });
 showToast('¡Información de biografía y redes guardadas exitosamente!');
 setTimeout(() => {
 syncToCloud();
 }, 100);
 };

 const handleSaveBrand = (e?: React.FormEvent) => {
 if (e) e.preventDefault();
 updateProfile({
 customSocialLinks: socialLinksList
 });
 updateBrandAssets({
 logoUrl,
 brandText,
 brandSubtext,
 heroText,
 heroBgUrl,
 metallicIconUrl
 });
 showToast('¡Identidad de marca y redes sociales guardadas en la nube!');
 setTimeout(() => {
 syncToCloud();
 }, 100);
 };

 const handleAddSpec = () => {
 setSpecs(prev => [...prev, { label: 'Nuevo Parámetro', value: 'Valor' }]);
 };

 const handleUpdateSpec = (index: number, label: string, value: string) => {
 setSpecs(prev => {
 const copy = [...prev];
 copy[index] = { label, value };
 return copy;
 });
 };

 const handleRemoveSpec = (index: number) => {
 setSpecs(prev => prev.filter((_, i) => i !== index));
 };

 const filteredProjects = projects.filter(p => {
 const matchesSearch = p.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
 p.tags.some(t => t.toLowerCase().includes(searchTerm.toLowerCase()));
 const matchesCategory = categoryFilter === 'Todos' || p.category === categoryFilter;
 return matchesSearch && matchesCategory;
 });

 const unreadCount = messages.filter(m => !m.read).length;

 const navigationItems = [
 { id: 'stats', label: 'Vista General & Métricas', icon: BarChart3 },
 { id: 'projects', label: 'Gestión de Proyectos', icon: FolderKanban, count: projects.length },
 { id: 'photos', label: 'Galería de Fotografía', icon: Camera, count: photos.length },
 { id: 'profile', label: 'Perfil & Biografía', icon: User },
 { id: 'brand', label: 'Identidad & Marca', icon: Sparkles },
 { id: 'images', label: 'Galería de Medios', icon: ImageIcon },
 { id: 'messages', label: 'Bandeja de Entrada', icon: MessageSquare, badge: unreadCount },
 ];

 return (
 <div className="min-h-screen bg-[#121010] text-[#F5F1EB] font-sans flex flex-col lg:flex-row selection:bg-[#ED8738] selection:text-white relative overflow-x-hidden">
{/* Toast Feedback Notification */}
 {toastMsg && (
 <div className="fixed top-6 right-6 z-50 bg-[#292626] text-white px-5 py-3.5 rounded-none font-bold flex items-center gap-3 text-xs border border-[#ED8738]/50 backdrop-blur-xl"
 >
 <Sparkles className="w-4 h-4 text-[#ED8738] animate-pulse" />
 <span>{toastMsg}</span>
 </div>
 )}

 {/* LEFT VERTICAL SIDEBAR NAVIGATION RAIL */}
 <aside className="w-full lg:w-72 bg-[#121010]/95 backdrop-blur-2xl border-r border-white/10 flex flex-col justify-between p-5 z-40 relative shrink-0">
 <div className="space-y-8">
 
 {/* Sidebar Top Header Logo */}
 <div className="flex items-center justify-between">
 <div className="flex items-center gap-3">
 <div className="w-10 h-10 rounded-none bg-[#ED8738] p-[1px] ">
 <div className="w-full h-full bg-[#292626] rounded-none flex items-center justify-center">
 <Flame className="w-5 h-5 text-[#ED8738]" />
 </div>
 </div>
 <div className="flex flex-col">
 <span className="font-syne font-black text-lg text-white tracking-wider uppercase flex items-center gap-1.5">
 JOVAS ADMIN
 <span className="w-2 h-2 rounded-full bg-[#ED8738] animate-pulse" />
 </span>
 <span className="text-[10px] font-mono text-[#F5F1EB/70] tracking-widest uppercase">
 Control Center v2.0
 </span>
 </div>
 </div>

 {/* Mobile close button */}
 <button
 onClick={onCloseDashboard}
 className="lg:hidden p-2 rounded-none bg-white/5 hover:bg-white/10 text-white"
 >
 <X className="w-5 h-5" />
 </button>
 </div>

 {/* Vertical Menu Nav List */}
 <nav className="space-y-2">
 <div className="px-3 pb-2 text-[10px] font-mono font-bold uppercase tracking-widest text-[#F5F1EB]">
 Menú Principal
 </div>

 {navigationItems.map((item) => {
 const Icon = item.icon;
 const isActive = activeTab === item.id;
 return (
 <button
 key={item.id}
 onClick={() => setActiveTab(item.id as any)}
 className={`w-full flex items-center justify-between px-4 py-3 rounded-none text-xs font-bold transition-all cursor-pointer relative group ${
 isActive
 ? 'bg-[#ED8738]/15 text-white border border-[#ED8738]/40 '
 : 'text-[#F5F1EB/70] hover:text-white hover:bg-white/5 border border-transparent'
 }`}
 >
 {isActive && (
 <span className="absolute left-0 top-2 bottom-2 w-1.5 rounded-r-full bg-[#ED8738]" />
 )}

 <div className="flex items-center gap-3">
 <Icon className={`w-4 h-4 transition-transform group-hover:scale-110 ${isActive ? 'text-[#ED8738]' : 'text-[#F5F1EB/70]'}`} />
 <span className="font-syne tracking-wide">{item.label}</span>
 </div>

 {item.count !== undefined && (
 <span className="px-2 py-0.5 rounded-full bg-white/10 text-[10px] font-mono text-white">
 {item.count}
 </span>
 )}

 {item.badge !== undefined && item.badge > 0 && (
 <span className="px-2 py-0.5 rounded-full bg-[#ED8738] text-[10px] font-mono text-white font-bold">
 {item.badge}
 </span>
 )}
 </button>
 );
 })}
 </nav>
 </div>

 {/* Sidebar Bottom Footer Profile & Actions */}
 <div className="pt-6 mt-6 border-t border-white/10 space-y-3">
 <div className="p-3.5 rounded-none bg-[#292626] border border-white/10 flex items-center gap-3">
 <img
 src={
 profile.avatarUrl && !profile.avatarUrl.includes('lh3.googleusercontent.com/aida-public')
 ? profile.avatarUrl
 : "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=1200&q=80"
 }
 alt="Admin Avatar"
 className="w-10 h-10 rounded-none object-cover border border-[#ED8738]/30"
 />
 <div className="flex flex-col min-w-0 flex-1">
 <span className="font-syne font-bold text-xs text-white truncate">
 JovasMotion
 </span>
 <span className="text-[10px] font-mono text-[#ED8738] flex items-center gap-1">
 <span className="w-1.5 h-1.5 rounded-full bg-[#ED8738] animate-pulse" />
 Admin Activo
 </span>
 </div>
 </div>

 <div className="grid grid-cols-2 gap-2">
 <button
 onClick={onCloseDashboard}
 className="flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-none bg-white/5 hover:bg-white/15 text-white text-xs font-semibold border border-white/10 transition-all cursor-pointer"
 title="Volver a la vista pública del sitio"
 >
 <ArrowLeft className="w-3.5 h-3.5 text-[#ED8738]" />
 <span>Ver Sitio</span>
 </button>

 <button
 onClick={logoutAdmin}
 className="flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-none bg-[#C62F38]/10 hover:bg-[#C62F38]/20 text-[#F5F1EB] text-xs font-semibold border border-[#C62F38]/20 transition-all cursor-pointer"
 title="Cerrar Sesión de Administrador"
 >
 <LogOut className="w-3.5 h-3.5" />
 <span>Salir</span>
 </button>
 </div>
 </div>
 </aside>

 {/* RIGHT MAIN WORKSPACE AREA */}
 <div className="flex-1 flex flex-col min-w-0 z-10 relative">
 
 {/* Top Header Workspace Bar */}
 <header className="sticky top-0 z-30 bg-[#121010]/85 backdrop-blur-xl border-b border-white/10 px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
 <div>
 <h1 className="font-syne font-black text-xl sm:text-2xl text-white tracking-tight flex items-center gap-2 flex-wrap">
 Panel de Control Corporativo
 {cloudSyncStatus === 'synced' && (
 <span className="px-2.5 py-0.5 rounded-full bg-[#ED8738]/10 text-[#ED8738] text-[10px] font-mono font-bold border border-[#ED8738]/30 flex items-center gap-1">
 <CheckCircle2 className="w-3 h-3 text-[#ED8738]" />
 Cloudflare D1: Sincronizado
 </span>
 )}
 {cloudSyncStatus === 'syncing' && (
 <span className="px-2.5 py-0.5 rounded-full bg-[#ED8738]/10 text-[#ED8738] text-[10px] font-mono font-bold border border-[#ED8738]/30 flex items-center gap-1">
 <RefreshCw className="w-3 h-3 text-[#ED8738] animate-spin" />
 Sincronizando...
 </span>
 )}
 {cloudSyncStatus === 'unbound' && (
 <span className="px-2.5 py-0.5 rounded-full bg-[#ED8738]/10 text-[#ED8738] text-[10px] font-mono font-bold border border-[#ED8738]/30 flex items-center gap-1" title="Vincula PORTFOLIO_D1 en Cloudflare Pages settings">
 <AlertCircle className="w-3 h-3 text-[#ED8738]" />
 Cloudflare D1: Pendiente Binding
 </span>
 )}
 {(cloudSyncStatus === 'error' || cloudSyncStatus === 'idle') && (
 <span className="px-2.5 py-0.5 rounded-full bg-[#C62F38]/10 text-[#F5F1EB] text-[10px] font-mono font-bold border border-[#C62F38]/30 flex items-center gap-1" title={cloudSyncError || ''}>
 <AlertCircle className="w-3 h-3 text-[#C62F38]" />
 Cloudflare D1: Guardado Local
 </span>
 )}
 </h1>
 <p className="text-xs font-mono text-[#F5F1EB/70] mt-0.5">
 Administración integral en tiempo real &bull; Motion Design & Arte 3D
 </p>
 </div>

 <div className="flex items-center gap-3 flex-wrap justify-end">
 <button
 onClick={handleExportInitialDataTS}
 className="flex items-center gap-1.5 px-3.5 py-2.5 rounded-none bg-[#ED8738]/15 hover:bg-[#ED8738]/25 text-[#ED8738] text-xs font-bold transition-all cursor-pointer border border-[#ED8738]/40"
 title="Generar archivo initialData.ts para guardar permanentemente en el código de GitHub"
 >
 <Sparkles className="w-4 h-4 text-[#ED8738]" />
 <span>Exportar initialData.ts (GitHub)</span>
 </button>

 <label className="flex items-center gap-1.5 px-3.5 py-2.5 rounded-none bg-white/5 hover:bg-white/15 text-white text-xs font-bold transition-all cursor-pointer border border-white/10" title="Restaurar proyectos desde un archivo JSON">
 <UploadCloud className="w-4 h-4 text-[#ED8738]" />
 <span>Restaurar JSON</span>
 <input
 type="file"
 accept=".json"
 onChange={handleImportBackup}
 className="hidden"
 />
 </label>

 <button
 onClick={async () => {
 showToast('Sincronizando con Cloudflare D1...');
 const success = await syncToCloud();
 if (success) {
 showToast('¡Sitio actualizado globalmente en Cloudflare D1!');
 } else if (cloudSyncStatus === 'unbound') {
 showToast('Datos guardados localmente. Recuerda vincular PORTFOLIO_D1 en Cloudflare Pages.');
 } else {
 showToast('¡Datos guardados de forma segura localmente!');
 }
 }}
 className="flex items-center gap-2 px-4 py-2.5 rounded-none bg-[#ED8738] hover:bg-[#F5F1EB] text-[#121010] text-xs font-bold transition-all cursor-pointer border border-[#ED8738]/40"
 >
 <Globe className={`w-4 h-4 text-[#121010] ${cloudSyncStatus === 'syncing' ? 'animate-spin' : 'animate-spin-slow'}`} />
 <span>Publicar a Todo el Mundo</span>
 </button>

 <button
 onClick={openCreateModal}
 className="flex items-center gap-2 px-4 py-2.5 rounded-none bg-[#ED8738] text-[#121010] font-black text-xs uppercase hover:scale-105 transition-all cursor-pointer"
 >
 <Plus className="w-4 h-4" />
 <span>+ Nuevo Proyecto</span>
 </button>
 </div>
 </header>

 {/* MAIN TAB CONTENT CONTAINER */}
 <main className="p-6 lg:p-8 space-y-8 flex-1">

 {/* TAB 1: OVERVIEW & REAL ANALYTICS METRICS */}
 {activeTab === 'stats' && (
 <div className="space-y-8">
 
 {/* Header Bar */}
 <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-[#292626]/90 p-6 rounded-none border border-white/10 backdrop-blur-xl">
 <div>
 <div className="flex items-center gap-2 flex-wrap mb-2">
 <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#ED8738]/10 border border-[#ED8738]/30 text-[#ED8738] text-xs font-mono font-bold uppercase tracking-wider">
 <Activity className="w-3.5 h-3.5 text-[#ED8738]" />
 Analíticas y Rendimiento en Tiempo Real
 </span>
 <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#ED8738]/15 border border-[#ED8738]/30 text-[#ED8738] text-xs font-mono font-bold">
 <span className="w-2 h-2 rounded-full bg-[#ED8738] animate-ping" />
 {analyticsSource === 'd1' ? 'EN VIVO • CLOUDFLARE D1 GLOBAL' : 'MODO LOCAL (SINCRONIZANDO)'}
 </span>
 </div>
 <h2 className="font-syne font-black text-2xl text-white">
 Métricas de Visitas y Tráfico Real
 </h2>
 <p className="text-xs text-[#F5F1EB/70] font-mono mt-1">
 Datos recopilados en tiempo real &bull; Exclusivo para el Administrador
 </p>
 </div>

 <div className="flex items-center gap-2 flex-wrap">
 <button
 onClick={async () => {
 await loadLiveAnalytics();
 showToast('¡Métricas globales actualizadas desde Cloudflare D1!');
 }}
 className="flex items-center gap-1.5 px-4 py-2.5 rounded-none bg-white/5 hover:bg-white/15 text-white text-xs font-bold border border-white/10 transition-all cursor-pointer"
 >
 <RefreshCw className="w-3.5 h-3.5 text-[#ED8738]" />
 <span>Actualizar</span>
 </button>

 <button
 onClick={() => {
 const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(realAnalytics, null, 2));
 const downloadAnchor = document.createElement('a');
 downloadAnchor.setAttribute("href", dataStr);
 downloadAnchor.setAttribute("download", `analiticas-jovas-${new Date().toISOString().split('T')[0]}.json`);
 document.body.appendChild(downloadAnchor);
 downloadAnchor.click();
 downloadAnchor.remove();
 showToast('Reporte JSON de analíticas descargado');
 }}
 className="flex items-center gap-1.5 px-4 py-2.5 rounded-none bg-[#ED8738]/20 hover:bg-[#ED8738]/30 text-[#ED8738] text-xs font-bold border border-[#ED8738]/40 transition-all cursor-pointer"
 >
 <Download className="w-3.5 h-3.5" />
 <span>Exportar JSON</span>
 </button>
 </div>
 </div>

 {/* Real-time KPI Cards Grid (5 Cards) */}
 <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
 
 {/* Metric 1: Total Pageviews */}
 <div className="p-5 rounded-none bg-[#292626]/90 backdrop-blur-xl border border-white/10 relative overflow-hidden group">
 <div className="flex items-center justify-between mb-3">
 <span className="text-xs font-mono text-[#F5F1EB/70] uppercase tracking-wider">
 Pageviews
 </span>
 <div className="p-2 rounded-none bg-[#ED8738]/10 text-[#ED8738]">
 <Eye className="w-4 h-4" />
 </div>
 </div>
 <div className="font-syne font-black text-3xl text-white mb-1">
 {realAnalytics.totalPageViews}
 </div>
 <span className="text-[10px] text-[#ED8738] flex items-center gap-1 font-mono">
 <TrendingUp className="w-3 h-3" /> Vistas de página
 </span>
 </div>

 {/* Metric 2: Unique Visitors */}
 <div className="p-5 rounded-none bg-[#292626]/90 backdrop-blur-xl border border-white/10 relative overflow-hidden group">
 <div className="flex items-center justify-between mb-3">
 <span className="text-xs font-mono text-[#F5F1EB/70] uppercase tracking-wider">
 Visitantes Únicos
 </span>
 <div className="p-2 rounded-none bg-[#ED8738]/10 text-[#ED8738]">
 <User className="w-4 h-4" />
 </div>
 </div>
 <div className="font-syne font-black text-3xl text-white mb-1">
 {realAnalytics.uniqueVisitors}
 </div>
 <span className="text-[10px] text-[#ED8738] flex items-center gap-1 font-mono">
 <ShieldCheck className="w-3 h-3" /> Dispositivos únicos
 </span>
 </div>

 {/* Metric 3: Total Site Clicks Counter */}
 <div className="p-5 rounded-none bg-[#292626]/90 backdrop-blur-xl border border-white/10 relative overflow-hidden group">
 <div className="flex items-center justify-between mb-3">
 <span className="text-xs font-mono text-[#F5F1EB/70] uppercase tracking-wider">
 Clics en el Sitio
 </span>
 <div className="p-2 rounded-none bg-[#ED8738]/10 text-[#ED8738]">
 <Zap className="w-4 h-4" />
 </div>
 </div>
 <div className="font-syne font-black text-3xl text-white mb-1">
 {realAnalytics.totalSiteClicks || 0}
 </div>
 <span className="text-[10px] text-[#F5F1EB] font-mono flex items-center gap-1">
 <Activity className="w-3 h-3 text-[#ED8738]" /> Clics totales
 </span>
 </div>

 {/* Metric 4: Total Project Inspections */}
 <div className="p-5 rounded-none bg-[#292626]/90 backdrop-blur-xl border border-white/10 relative overflow-hidden group">
 <div className="flex items-center justify-between mb-3">
 <span className="text-xs font-mono text-[#F5F1EB/70] uppercase tracking-wider">
 Proyectos Vistos
 </span>
 <div className="p-2 rounded-none bg-[#ED8738]/10 text-[#ED8738]">
 <FolderKanban className="w-4 h-4" />
 </div>
 </div>
 <div className="font-syne font-black text-3xl text-white mb-1">
 {realAnalytics.totalProjectViews}
 </div>
 <span className="text-[10px] text-[#F5F1EB] font-mono">
 En modal & galeras
 </span>
 </div>

 {/* Metric 5: Quote & Contact Clicks */}
 <div className="p-5 rounded-none bg-[#292626]/90 backdrop-blur-xl border border-white/10 relative overflow-hidden group">
 <div className="flex items-center justify-between mb-3">
 <span className="text-xs font-mono text-[#F5F1EB/70] uppercase tracking-wider">
 Leads Cotización
 </span>
 <div className="p-2 rounded-none bg-[#ED8738]/10 text-[#ED8738]">
 <MessageSquare className="w-4 h-4" />
 </div>
 </div>
 <div className="font-syne font-black text-3xl text-white mb-1">
 {realAnalytics.totalContactClicks}
 </div>
 <span className="text-[10px] text-[#ED8738] font-mono flex items-center gap-1">
 <CheckCircle2 className="w-3 h-3" /> Conversión directa
 </span>
 </div>

 </div>

 {/* Detailed Breakdown Section: Top Projects, Country Analytics & Devices */}
 <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
 
 {/* Left Column: Top Viewed Projects Ranking */}
 <div className="lg:col-span-6 p-6 sm:p-8 rounded-none bg-[#292626]/90 backdrop-blur-xl border border-white/10 space-y-6">
 <div className="flex items-center justify-between border-b border-white/10 pb-4">
 <div>
 <h3 className="font-syne font-bold text-lg text-white">
 Proyectos Más Vistos por Visitantes
 </h3>
 <p className="text-xs text-[#F5F1EB/70] font-mono">
 Ranking de interés basado en aperturas de modales
 </p>
 </div>
 <span className="px-3 py-1 rounded-full bg-[#ED8738]/10 text-[#ED8738] text-xs font-mono border border-[#ED8738]/30 font-bold flex items-center gap-1.5">
 <Flame className="w-3.5 h-3.5 text-[#ED8738]" /> Top Ranking
 </span>
 </div>

 <div className="space-y-4">
 {projects.map(p => ({
 ...p,
 views: realAnalytics.projectViewsMap[p.id] || 0
 }))
 .sort((a, b) => b.views - a.views)
 .slice(0, 5)
 .map((proj, idx) => (
 <div key={proj.id} className="p-4 rounded-none bg-white/5 border border-white/10 flex items-center justify-between gap-4 hover:border-[#ED8738]/40 transition-all">
 <div className="flex items-center gap-3 min-w-0">
 <span className="font-mono text-sm font-bold text-[#ED8738] w-6 shrink-0">
 #{idx + 1}
 </span>
 <img
 src={getDirectThumbnailUrl(proj.imageUrl || proj.videoUrl, proj.category)}
 onError={handleThumbFallback}
                        alt={proj.title}
 className="w-12 h-10 object-cover rounded-none shrink-0"
 />
 <div className="min-w-0">
 <h4 className="font-syne font-bold text-sm text-white truncate">
 {proj.title}
 </h4>
 <span className="text-[10px] font-mono text-[#F5F1EB/70]">
 {proj.category} &bull; {proj.year}
 </span>
 </div>
 </div>

 <div className="text-right shrink-0">
 <span className="font-syne font-black text-lg text-white block">
 {proj.views}
 </span>
 <span className="text-[10px] font-mono text-[#F5F1EB/70]">vistas</span>
 </div>
 </div>
 ))}
 </div>
 </div>

 {/* Center Column: Country Visitor Geography Analytics */}
 <div className="lg:col-span-6 p-6 sm:p-8 rounded-none bg-[#292626]/90 backdrop-blur-xl border border-white/10 space-y-6 flex flex-col justify-between">
 <div>
 <div className="flex items-center justify-between border-b border-white/10 pb-4 mb-4">
 <div>
 <h3 className="font-syne font-bold text-lg text-white">
 Países de Origen de las Visitas
 </h3>
 <p className="text-xs text-[#F5F1EB/70] font-mono">
 Geolocalización por dirección IP
 </p>
 </div>
 <span className="px-3 py-1 rounded-full bg-[#ED8738]/10 text-[#ED8738] text-xs font-mono border border-[#ED8738]/30 font-bold flex items-center gap-1.5">
 <Globe className="w-3.5 h-3.5 text-[#ED8738]" /> Geografía
 </span>
 </div>

 <div className="space-y-4">
 {(() => {
 const countries = Object.entries(realAnalytics.countryBreakdown || {})
 .map(([code, item]) => ({ code, ...item }))
 .sort((a, b) => b.count - a.count);
 const totalGeoVisits = countries.reduce((acc, c) => acc + c.count, 0) || 1;

 if (countries.length === 0) {
 return (
 <div className="text-center py-6 text-xs text-[#F5F1EB/70] font-mono">
 Registrando primeras visitas internacionales...
 </div>
 );
 }

 return countries.slice(0, 5).map((c) => {
 const pct = Math.round((c.count / totalGeoVisits) * 100);
 return (
 <div key={c.code} className="space-y-1.5">
 <div className="flex justify-between text-xs font-mono">
 <span className="text-white font-bold flex items-center gap-2">
 <span className="text-base">{c.flag}</span>
 <span>{c.name}</span>
 </span>
 <span className="text-[#ED8738] font-bold">{c.count} visitas ({pct}%)</span>
 </div>
 <div className="w-full h-2 rounded-full bg-white/10 overflow-hidden">
 <div
 className="h-full bg-[#ED8738]"
 style={{ width: `${Math.max(pct, 8)}%` }}
 />
 </div>
 </div>
 );
 });
 })()}
 </div>
 </div>

 {/* Device Breakdown Progress */}
 <div className="pt-4 border-t border-white/10 space-y-3">
 <span className="text-xs font-mono text-[#F5F1EB/70] uppercase font-bold tracking-wider block">
 Desglose por Dispositivo
 </span>
 <div className="grid grid-cols-3 gap-2 text-center text-xs font-mono">
 <div className="p-2.5 rounded-none bg-white/5 border border-white/10">
 <span className="text-[#ED8738] font-bold block">{realAnalytics.deviceBreakdown.desktop || 0}</span>
 <span className="text-[10px] text-[#F5F1EB/70]">Escritorio</span>
 </div>
 <div className="p-2.5 rounded-none bg-white/5 border border-white/10">
 <span className="text-[#ED8738] font-bold block">{realAnalytics.deviceBreakdown.mobile || 0}</span>
 <span className="text-[10px] text-[#F5F1EB/70]">Móvil</span>
 </div>
 <div className="p-2.5 rounded-none bg-white/5 border border-white/10">
 <span className="text-[#ED8738] font-bold block">{realAnalytics.deviceBreakdown.tablet || 0}</span>
 <span className="text-[10px] text-[#F5F1EB/70]">Tablet</span>
 </div>
 </div>
 </div>
 </div>

 </div>

 </div>
 )}

 {/* TAB 2: PROJECTS MANAGEMENT */}
 {activeTab === 'projects' && (
 <div className="space-y-6">

  <ArchiveImportPanel />

 {/* Aviso: los destacados alimentan el slider del inicio */}
  <div className="flex items-start gap-3 bg-[#ED8738]/10 border border-[#ED8738]/30 p-4 rounded-none">
  <Star className="w-4 h-4 text-[#ED8738] fill-current shrink-0 mt-0.5" />
  <p className="text-[11px] leading-relaxed text-[#F5F1EB]/80">
  <span className="text-[#ED8738] font-bold">Imágenes del inicio:</span> el slider de la
  portada muestra los proyectos marcados con la estrella (hasta 5, en el orden de la lista).
  Su imagen, título y descripción se editan aquí mismo; el resto del scroll principal
  también sale de estos proyectos.
  </p>
  </div>

 {/* Toolbar */}
 <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-[#292626]/90 p-4 rounded-none border border-white/10 backdrop-blur-xl">
 <div className="flex items-center gap-3 flex-1 max-w-lg">
 <div className="relative flex-1">
 <input
 type="text"
 value={searchTerm}
 onChange={(e) => setSearchTerm(e.target.value)}
 placeholder="Buscar proyecto por nombre o tag..."
 className="w-full pl-10 pr-4 py-2.5 rounded-none bg-black/40 border border-white/10 text-white placeholder-white/30 text-xs focus:outline-none focus:border-[#ED8738]"
 />
 <Search className="w-4 h-4 text-[#F5F1EB/70] absolute left-3.5 top-3" />
 </div>

 <select
 value={categoryFilter}
 onChange={(e) => setCategoryFilter(e.target.value)}
 className="px-3.5 py-2.5 rounded-none bg-black/40 border border-white/10 text-white text-xs cursor-pointer focus:outline-none"
 >
 <option value="Todos">Todas las Categorías</option>
 <option value="Animación">Animación</option>
 <option value="Ilustración">Ilustración</option>
 <option value="Modelado 3D">Modelado 3D</option>
 <option value="Arte Conceptual">Arte Conceptual</option>
 <option value="Marcas & Branding">Marcas & Branding</option>
 <option value="Fotografía">Fotografía</option>
 </select>
 </div>

 <div className="flex items-center gap-3">
 <button
 onClick={() => {
 if (window.confirm('¿Estás seguro de restablecer los datos a la versión limpia inicial? Se borrarán las ediciones locales.')) {
 resetToDefaults();
 }
 }}
 className="px-3.5 py-2.5 rounded-none bg-white/5 hover:bg-white/10 text-[#F5F1EB/70] text-xs font-mono border border-white/10 flex items-center gap-2 cursor-pointer transition-colors"
 title="Restablecer a datos iniciales"
 >
 <RefreshCw className="w-3.5 h-3.5" />
 <span>Restablecer</span>
 </button>

 <button
 onClick={() => {
 const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(projects, null, 2));
 const downloadAnchor = document.createElement('a');
 downloadAnchor.setAttribute("href", dataStr);
 downloadAnchor.setAttribute("download", "initialProjects_backup.json");
 document.body.appendChild(downloadAnchor);
 downloadAnchor.click();
 downloadAnchor.remove();
 }}
 className="px-3.5 py-2.5 rounded-none bg-white/5 hover:bg-white/10 text-white text-xs font-mono border border-white/10 flex items-center gap-2 cursor-pointer transition-colors"
 title="Descargar copia de seguridad en JSON para el código"
 >
 <Download className="w-3.5 h-3.5 text-[#ED8738]" />
 <span>Exportar JSON</span>
 </button>

 <button
 onClick={openCreateModal}
 className="px-5 py-2.5 rounded-none bg-[#ED8738] text-[#121010] font-black text-xs uppercase flex items-center gap-2 hover:scale-105 transition-all cursor-pointer"
 >
 <Plus className="w-4 h-4" />
 <span>Crear Proyecto</span>
 </button>
 </div>
 </div>

 {/* Projects Table */}
 <div className="bg-[#292626]/90 rounded-none border border-white/10 overflow-hidden backdrop-blur-xl">
 <div className="overflow-x-auto">
 <table className="w-full text-left text-xs">
 <thead className="bg-white/5 text-[#F5F1EB/70] font-mono uppercase tracking-wider border-b border-white/10">
 <tr>
 <th className="p-4">Proyecto / Portada</th>
 <th className="p-4">Categoría</th>
 <th className="p-4">Año</th>
 <th className="p-4 text-center">En Inicio</th>
 <th className="p-4 text-center">Slider Destacado</th>
 <th className="p-4 text-right">Acciones</th>
 </tr>
 </thead>
 <tbody className="divide-y divide-white/5">
 {filteredProjects.map((proj) => (
 <tr key={proj.id} className="hover:bg-white/5 transition-colors">
 <td className="p-4 flex items-center gap-3">
 <div className="w-14 h-14 rounded-none overflow-hidden border border-white/10 bg-[#292626] shrink-0">
 <ProjectThumbnail project={proj} />
 </div>
 <div>
 <span className="font-bold text-white text-sm block">{proj.title}</span>
 <span className="text-[11px] text-[#F5F1EB/70] line-clamp-1">{proj.description}</span>
 </div>
 </td>

 <td className="p-4">
 <span className="px-3 py-1 rounded-full bg-white/5 text-[#ED8738] border border-white/10 font-bold text-[11px]">
 {proj.category}
 </span>
 </td>

 <td className="p-4 font-mono text-[#F5F1EB/70]">
 {proj.year}
 </td>

 <td className="p-4 text-center">
 <button
 title={proj.showInHome === false ? "Mostrar en el inicio" : "Ocultar del inicio"}
 onClick={() => {
 toggleShowInHome(proj.id);
 }}
 className={`p-2.5 border transition-colors cursor-pointer ${
 proj.showInHome !== false
 ? "bg-white/10 border-white/20 text-[#F5F1EB]"
 : "bg-white/5 border-white/10 text-[#F5F1EB]/40"
 }`}
 >
 <Eye className="w-4 h-4" />
 </button>
 </td>
 <td className="p-4 text-center">
 <button
 onClick={() => {
 toggleFeatured(proj.id);
 showToast(`Estado destacado de "${proj.title}" actualizado.`);
 }}
 className={`p-2.5 rounded-none border transition-colors cursor-pointer ${
 proj.featured
 ? 'bg-[#ED8738]/20 border-[#ED8738] text-[#ED8738]'
 : 'bg-white/5 border-white/10 text-[#F5F1EB/70] hover:text-white'
 }`}
 title={proj.featured ? "Quitar de Destacados" : "Destacar en Slider"}
 >
 <Star className="w-4 h-4 fill-current" />
 </button>
 </td>

 <td className="p-4 text-right">
 <div className="flex items-center justify-end gap-2">
 <button
 onClick={() => openEditModal(proj)}
 className="p-2.5 rounded-none bg-white/5 hover:bg-white/15 text-white border border-white/10 transition-colors cursor-pointer"
 title="Editar Proyecto"
 >
 <Edit3 className="w-4 h-4" />
 </button>

 <button
 onClick={() => {
 if (confirm(`¿Eliminar el proyecto "${proj.title}"?`)) {
 deleteProject(proj.id);
 showToast('Proyecto eliminado en tiempo real');
 }
 }}
 className="p-2.5 rounded-none bg-[#C62F38]/10 hover:bg-[#C62F38]/20 text-[#F5F1EB] border border-[#C62F38]/20 transition-colors cursor-pointer"
 title="Eliminar Proyecto"
 >
 <Trash2 className="w-4 h-4" />
 </button>
 </div>
 </td>
 </tr>
 ))}
 </tbody>
 </table>
 </div>

 {filteredProjects.length === 0 && (
 <div className="p-12 text-center text-[#F5F1EB/70]">
 No se encontraron proyectos con ese criterio.
 </div>
 )}
 </div>
 </div>
 )}

 {/* TAB 3: PHOTOGRAPHY GALLERY MANAGER */}
 {activeTab === 'photos' && (
 <div className="space-y-6">
 {/* Header & Controls */}
 <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 bg-[#292626]/90 p-6 rounded-none border border-white/10 backdrop-blur-xl">
 <div>
 <h2 className="font-syne font-bold text-xl text-white flex items-center gap-2">
 <Camera className="w-5 h-5 text-[#ED8738]" />
 Gestión de Galería Fotográfica
 </h2>
 <p className="text-xs text-[#F5F1EB/70] font-mono">
 Agrega, edita o elimina fotografías capturadas para la sección pública del portafolio.
 </p>
 </div>

 <button
 onClick={openCreatePhotoModal}
 className="px-5 py-2.5 rounded-none bg-[#ED8738] text-[#121010] font-black text-xs uppercase flex items-center gap-2 hover:scale-105 transition-all cursor-pointer shrink-0"
 >
 <Plus className="w-4 h-4" />
 <span>Agregar Fotografía</span>
 </button>
 </div>

 {/* Photos Grid */}
 <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
 {photos.map((photo) => (
 <div
 key={photo.id}
 className="p-4 rounded-none bg-[#292626]/90 border border-white/10 flex flex-col justify-between gap-4 backdrop-blur-xl hover:border-[#ED8738]/40 transition-all group"
 >
 <div className="relative aspect-[4/3] rounded-none overflow-hidden bg-black/40 border border-white/10">
 <img
 src={photo.imageUrl}
 alt={photo.title}
 className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
 />
 <div className="absolute top-3 left-3 px-3 py-1 rounded-full bg-black/60 backdrop-blur-md text-[10px] font-mono text-[#ED8738] font-bold border border-white/15 uppercase">
 {photo.category}
 </div>
 </div>

 <div className="space-y-1.5 flex-1">
 <h3 className="font-syne font-bold text-base text-white">{photo.title}</h3>
 {photo.description && (
 <p className="text-xs text-[#F5F1EB/70] line-clamp-2">{photo.description}</p>
 )}
 {photo.cameraSpecs && (
 <p className="text-[11px] font-mono text-[#ED8738] truncate pt-1">
 {photo.cameraSpecs}
 </p>
 )}
 </div>

 <div className="pt-3 border-t border-white/10 flex items-center justify-between">
 <span className="text-[10px] font-mono text-[#F5F1EB/70]">{photo.createdAt}</span>
 <div className="flex items-center gap-2">
 <button
 onClick={() => openEditPhotoModal(photo)}
 className="p-2 rounded-none bg-white/5 hover:bg-white/15 text-white border border-white/10 transition-colors cursor-pointer"
 title="Editar Fotografía"
 >
 <Edit3 className="w-3.5 h-3.5" />
 </button>
 <button
 onClick={() => {
 if (confirm(`¿Eliminar la fotografía "${photo.title}"?`)) {
 deletePhotoItem(photo.id);
 showToast('Fotografía eliminada');
 }
 }}
 className="p-2 rounded-none bg-[#C62F38]/10 hover:bg-[#C62F38]/20 text-[#F5F1EB] border border-[#C62F38]/20 transition-colors cursor-pointer"
 title="Eliminar Fotografía"
 >
 <Trash2 className="w-3.5 h-3.5" />
 </button>
 </div>
 </div>
 </div>
 ))}
 </div>

 {photos.length === 0 && (
 <div className="p-12 text-center text-[#F5F1EB/70] bg-[#292626]/90 rounded-none border border-white/10 font-mono text-xs">
 No hay fotografías registradas aún en la galería. Clic en "Agregar Fotografía" para añadir una.
 </div>
 )}
 </div>
 )}

 {/* TAB 4: EDIT PROFILE BIO */}
 {activeTab === 'profile' && (
 <div className="max-w-4xl space-y-6">
 <div className="p-6 sm:p-8 rounded-none bg-[#292626]/90 backdrop-blur-xl border border-white/10 space-y-6">
 <div className="border-b border-white/10 pb-4">
 <h2 className="font-syne font-bold text-xl text-white">
 Editar Biografía & Manifiesto Creativo
 </h2>
 <p className="text-xs text-[#F5F1EB/70] font-mono">
 Los cambios realizados aquí se reflejarán instantáneamente en la sección Biografía.
 </p>
 </div>

 <form onSubmit={handleSaveProfile} className="space-y-6">
 <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
 <div>
 <label className="block text-xs font-mono uppercase text-[#F5F1EB/70] mb-2">Nombre Artístico</label>
 <input
 type="text"
 value={profileName}
 onChange={(e) => setProfileName(e.target.value)}
 className="w-full px-4 py-3 rounded-none bg-black/40 border border-white/10 text-white text-xs focus:outline-none focus:border-[#ED8738]"
 />
 </div>

 <div>
 <label className="block text-xs font-mono uppercase text-[#F5F1EB/70] mb-2">Título Profesional</label>
 <input
 type="text"
 value={profileTitle}
 onChange={(e) => setProfileTitle(e.target.value)}
 className="w-full px-4 py-3 rounded-none bg-black/40 border border-white/10 text-white text-xs focus:outline-none focus:border-[#ED8738]"
 />
 </div>

 <div>
 <label className="block text-xs font-mono uppercase text-[#F5F1EB/70] mb-2">Años de Experiencia</label>
 <input
 type="text"
 value={experienceYears}
 onChange={(e) => setExperienceYears(e.target.value)}
 className="w-full px-4 py-3 rounded-none bg-black/40 border border-white/10 text-white text-xs focus:outline-none focus:border-[#ED8738]"
 />
 </div>

 <div>
 <label className="block text-xs font-mono uppercase text-[#F5F1EB/70] mb-2">Proyectos Completados</label>
 <input
 type="text"
 value={projectsCount}
 onChange={(e) => setProjectsCount(e.target.value)}
 className="w-full px-4 py-3 rounded-none bg-black/40 border border-white/10 text-white text-xs focus:outline-none focus:border-[#ED8738]"
 />
 </div>
 </div>

 <div>
 <label className="block text-xs font-mono uppercase text-[#F5F1EB/70] mb-2">Foto de Perfil / Avatar</label>
 <ImageUploader
 value={profileAvatar}
 onChange={(newUrl) => setProfileAvatar(newUrl)}
 allowVideo={false}
 label="Subir o Vincular Avatar de Perfil"
 helperText="Sube una foto o ilustración desde tu equipo (PNG, JPG, WEBP, SVG) o pega un enlace."
 />
 </div>

 <div>
 <label className="block text-xs font-mono uppercase text-[#F5F1EB/70] mb-2">Párrafos de Biografía (Separados por doble enter)</label>
 <textarea
 rows={6}
 value={profileBio}
 onChange={(e) => setProfileBio(e.target.value)}
 className="w-full px-4 py-3 rounded-none bg-black/40 border border-white/10 text-white text-xs focus:outline-none focus:border-[#ED8738]"
 />
 </div>

 <button
 type="submit"
 className="px-6 py-3 rounded-none bg-[#ED8738] text-[#121010] font-black text-xs uppercase hover:scale-105 transition-all cursor-pointer flex items-center gap-2"
 >
 <Save className="w-4 h-4" />
 Guardar Cambios de Biografía
 </button>
 </form>
 </div>
 </div>
 )}

 {/* TAB 4: BRAND & LOGO */}
 {activeTab === 'brand' && (
 <div className="max-w-4xl space-y-6">
 <div className="p-6 sm:p-8 rounded-none bg-[#292626]/90 backdrop-blur-xl border border-white/10 space-y-6">
 <div className="border-b border-white/10 pb-4">
 <h2 className="font-syne font-bold text-xl text-white">
 Configuración de Marca & Logo SVG/PNG
 </h2>
 <p className="text-xs text-[#F5F1EB/70] font-mono">
 Personaliza la imagen corporativa y textos del encabezado principal.
 </p>
 </div>

 <form onSubmit={handleSaveBrand} className="space-y-6">
 <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
 <div>
 <label className="block text-xs font-mono uppercase text-[#F5F1EB/70] mb-2">Nombre Principal de la Marca</label>
 <input
 type="text"
 value={brandText}
 onChange={(e) => setBrandText(e.target.value)}
 className="w-full px-4 py-3 rounded-none bg-black/40 border border-white/10 text-white text-xs focus:outline-none focus:border-[#ED8738]"
 />
 </div>

 <div>
 <label className="block text-xs font-mono uppercase text-[#F5F1EB/70] mb-2">Subtítulo / Especialidad</label>
 <input
 type="text"
 value={brandSubtext}
 onChange={(e) => setBrandSubtext(e.target.value)}
 className="w-full px-4 py-3 rounded-none bg-black/40 border border-white/10 text-white text-xs focus:outline-none focus:border-[#ED8738]"
 />
 </div>
 </div>

 <div>
 <label className="block text-xs font-mono uppercase text-[#F5F1EB/70] mb-2">Logo Personalizado (PNG o SVG)</label>
 <ImageUploader
 value={logoUrl}
 onChange={(newUrl) => setLogoUrl(newUrl)}
 allowVideo={false}
 label="Subir o Vincular Logo SVG/PNG"
 helperText="Selecciona un archivo SVG o PNG desde tu computadora, arrástralo aquí o pega un enlace de imagen."
 />
 </div>

 {logoUrl && (
 <div className="p-4 rounded-none bg-white/5 border border-white/10 flex items-center justify-between">
 <span className="text-xs font-mono uppercase text-[#F5F1EB/70]">Vista previa de Logo Activo:</span>
 <div className="p-2.5 rounded-none bg-[#141316] border border-[#ED8738]/30">
 <img src={logoUrl} alt="Logo Preview" className="h-10 max-w-[180px] object-contain" />
 </div>
 </div>
 )}

 <div>
 <label className="block text-xs font-mono uppercase text-[#F5F1EB/70] mb-2 font-bold text-[#ED8738]">Ícono por Defecto para el Efecto Metálico (MetallicPaint Header)</label>
 <ImageUploader
 value={metallicIconUrl}
 onChange={(newUrl) => setMetallicIconUrl(newUrl)}
 allowVideo={false}
 label="Subir o Vincular Ícono Metálico SVG/PNG"
 helperText="Sube o vincula tu logo/icono personalizado (SVG o PNG) para animarlo con el efecto WebGL de metal líquido en el banner principal."
 />
 </div>

 {/* DYNAMIC SOCIAL MEDIA LINKS MANAGER LIST */}
 <div className="pt-6 border-t border-white/10 space-y-4">
 <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
 <div>
 <h3 className="font-syne font-bold text-base text-white flex items-center gap-2">
 <Share2 className="w-4 h-4 text-[#ED8738]" />
 Redes Sociales & Enlaces del Pie de Página (Footer)
 </h3>
 <p className="text-xs text-[#F5F1EB/70] font-mono">
 Agrega, edita o elimina redes sociales e íconos dinámicos en el footer.
 </p>
 </div>
 <button
 type="button"
 onClick={handleAddSocialLink}
 className="px-3.5 py-2 rounded-none bg-[#ED8738]/15 hover:bg-[#ED8738]/25 text-[#ED8738] border border-[#ED8738]/40 text-xs font-bold font-mono transition-all flex items-center gap-1.5 cursor-pointer shrink-0"
 >
 <Plus className="w-3.5 h-3.5" />
 Agregar Red Social
 </button>
 </div>

 <div className="space-y-3">
 {socialLinksList.map((item) => (
 <div
 key={item.id}
 className="p-3.5 sm:p-4 rounded-none bg-black/40 border border-white/10 flex flex-col sm:flex-row items-stretch sm:items-center gap-3"
 >
 <div className="flex items-center gap-2 sm:w-1/3">
 <select
 value={item.icon || 'globe'}
 onChange={(e) => handleUpdateSocialLink(item.id, 'icon', e.target.value)}
 className="px-2.5 py-2.5 rounded-none bg-[#1e1c21] border border-white/15 text-white text-xs font-mono focus:outline-none focus:border-[#ED8738]"
 >
 <option value="instagram">Instagram</option>
 <option value="artstation">ArtStation</option>
 <option value="vimeo">Vimeo</option>
 <option value="linkedin">LinkedIn</option>
 <option value="youtube">YouTube</option>
 <option value="twitter">Twitter / X</option>
 <option value="globe">Otro Enlace</option>
 </select>

 <input
 type="text"
 value={item.name}
 onChange={(e) => handleUpdateSocialLink(item.id, 'name', e.target.value)}
 placeholder="Nombre (ej. Instagram)"
 className="w-full px-3 py-2.5 rounded-none bg-[#1e1c21] border border-white/15 text-white text-xs focus:outline-none focus:border-[#ED8738]"
 />
 </div>

 <div className="flex-1 flex items-center gap-2">
 <input
 type="text"
 value={item.url}
 onChange={(e) => handleUpdateSocialLink(item.id, 'url', e.target.value)}
 placeholder="https://..."
 className="w-full px-3 py-2.5 rounded-none bg-[#1e1c21] border border-white/15 text-white text-xs font-mono focus:outline-none focus:border-[#ED8738]"
 />

 <button
 type="button"
 onClick={() => handleDeleteSocialLink(item.id)}
 className="p-2.5 rounded-none bg-[#C62F38]/10 hover:bg-[#C62F38]/20 text-[#C62F38] border border-[#C62F38]/20 transition-colors cursor-pointer shrink-0"
 title="Eliminar Red Social"
 >
 <Trash2 className="w-4 h-4" />
 </button>
 </div>
 </div>
 ))}
 </div>
 </div>

 <button
 type="submit"
 className="px-6 py-3 rounded-none bg-[#ED8738] text-[#121010] font-black text-xs uppercase hover:scale-105 transition-all cursor-pointer flex items-center gap-2"
 >
 <Save className="w-4 h-4" />
 Guardar Marca y Redes Sociales
 </button>
 </form>
 </div>
 </div>
 )}

 {/* TAB 5: MEDIA GALLERY MANAGER */}
 <ServiceImagesEditor />

 <SiteTextsEditor />

 {activeTab === 'images' && (
 <div className="space-y-6">
 <div className="p-6 sm:p-8 rounded-none bg-[#292626]/90 backdrop-blur-xl border border-white/10 ">
 <ImageUploader
 value={mediaUrl}
 onChange={handleMediaUrlChange}
 allowVideo={true}
 label="Gestor & Carga de Medios Portafolio"
 helperText="Carga o vincula imágenes y videos (Drive, YouTube, Vimeo, MP4) para utilizarlos en tus obras."
 />
 </div>
 </div>
 )}

 {/* TAB 6: MESSAGES & INBOX */}
 {activeTab === 'messages' && (
 <div className="space-y-6">
 <div className="flex items-center justify-between gap-4 flex-wrap">
 <h2 className="font-syne font-bold text-xl text-white">
 Bandeja de Entrada ({messages.length})
 </h2>
 <button
 onClick={async () => {
 await refreshMessages();
 showToast('Bandeja sincronizada con Cloudflare D1');
 }}
 className="flex items-center gap-1.5 px-3.5 py-2 rounded-none bg-white/5 hover:bg-white/15 text-white text-xs font-bold border border-white/10 transition-all cursor-pointer"
 >
 <RefreshCw className="w-3.5 h-3.5 text-[#ED8738]" />
 <span>Actualizar</span>
 </button>
 </div>

 <div className="grid grid-cols-1 gap-4">
 {messages.map((msg) => (
 <div
 key={msg.id}
 className={`p-6 rounded-none border transition-all ${
 msg.read
 ? 'bg-[#292626]/90 border-white/10'
 : 'bg-[#292626] border-[#ED8738]/50 '
 }`}
 >
 <div className="flex items-center justify-between gap-3 flex-wrap mb-3">
 <div>
 <span className="font-syne font-bold text-base text-white block">{msg.name}</span>
 <span className="font-mono text-xs text-[#ED8738]">{msg.email}</span>
 </div>
 <span className="text-[10px] font-mono text-[#F5F1EB/70]">{msg.date}</span>
 </div>

 <div className="flex items-center gap-2 flex-wrap mb-3">
 {msg.projectType && (
 <span className="px-2.5 py-0.5 rounded-full bg-[#ED8738]/15 border border-[#ED8738]/30 text-[#ED8738] text-[10px] font-mono font-bold">
 {msg.projectType}
 </span>
 )}
 {msg.budget && (
 <span className="px-2.5 py-0.5 rounded-full bg-[#ED8738]/15 border border-[#ED8738]/30 text-[#ED8738] text-[10px] font-mono font-bold">
 Presupuesto: {msg.budget}
 </span>
 )}
 </div>

 <p className="text-xs text-[#F5F1EB]/90 leading-relaxed mb-4">
 {msg.message}
 </p>

 <div className="flex items-center justify-end gap-3 pt-4 border-t border-white/10">
 <a
 href={`mailto:${msg.email}?subject=Re: Tu consulta en Jovas Motion`}
 className="px-4 py-2 rounded-none bg-white/5 hover:bg-white/15 text-white text-xs font-mono border border-white/10 flex items-center gap-2"
 >
 <Mail className="w-3.5 h-3.5 text-[#ED8738]" />
 Responder por Email
 </a>

 {!msg.read && (
 <button
 onClick={() => {
 markMessageAsRead(msg.id);
 showToast('Mensaje marcado como leído');
 }}
 className="px-4 py-2 rounded-none bg-[#ED8738]/10 hover:bg-[#ED8738]/20 text-[#ED8738] text-xs font-mono border border-[#ED8738]/20 flex items-center gap-1.5 cursor-pointer"
 >
 <CheckCircle2 className="w-3.5 h-3.5" />
 Marcar Leído
 </button>
 )}

 <button
 onClick={() => {
 deleteMessage(msg.id);
 showToast('Mensaje eliminado');
 }}
 className="px-3 py-2 rounded-none bg-[#C62F38]/10 hover:bg-[#C62F38]/20 text-[#F5F1EB] text-xs font-mono border border-[#C62F38]/20 cursor-pointer"
 >
 <Trash2 className="w-3.5 h-3.5" />
 </button>
 </div>
 </div>
 ))}

 {messages.length === 0 && (
 <div className="p-12 text-center text-[#F5F1EB/70] font-mono text-xs">
 No tienes mensajes nuevos en tu bandeja de entrada.
 </div>
 )}
 </div>
 </div>
 )}

 </main>
 </div>

 {/* CREATE & EDIT PROJECT MODAL SLIDE-OVER */}
 {(isCreatingNew || editingProject) && (
 <div className="fixed inset-0 z-50 flex items-center justify-end bg-black/80 backdrop-blur-md">
 
 {/* Backdrop Click */}
 <div
 className="fixed inset-0"
 onClick={() => {
 setEditingProject(null);
 setIsCreatingNew(false);
 }}
 />

 <div className="relative w-full max-w-2xl h-full bg-[#121010] border-l border-white/10 p-6 sm:p-8 overflow-y-auto space-y-6 z-10"
 >
 <div className="flex items-center justify-between border-b border-white/10 pb-4">
 <div>
 <h2 className="font-syne font-black text-xl text-white">
 {isCreatingNew ? 'Crear Nuevo Proyecto' : 'Editar Proyecto'}
 </h2>
 <p className="text-xs font-mono text-[#F5F1EB/70]">
 Configura los detalles de la obra para el portafolio 3D
 </p>
 </div>

 <button
 onClick={() => {
 setEditingProject(null);
 setIsCreatingNew(false);
 }}
 className="p-2 rounded-none bg-white/5 hover:bg-white/15 text-white cursor-pointer"
 >
 <X className="w-5 h-5" />
 </button>
 </div>

 <form onSubmit={handleSaveProject} className="space-y-6">
 <div>
 <label className="block text-xs font-mono uppercase text-[#F5F1EB/70] mb-2">Título del Proyecto *</label>
 <input
 type="text"
 required
 value={title}
 onChange={(e) => setTitle(e.target.value)}
 placeholder="Ej. Cybernetic Neon Core 3D"
 className="w-full px-4 py-3 rounded-none bg-black/40 border border-white/10 text-white text-xs focus:outline-none focus:border-[#ED8738]"
 />
 </div>

 <div className="grid grid-cols-2 gap-4">
 <div>
 <label className="block text-xs font-mono uppercase text-[#F5F1EB/70] mb-2">Categoría</label>
 <select
 value={category}
 onChange={(e) => setCategory(e.target.value as any)}
 className="w-full px-4 py-3 rounded-none bg-black/40 border border-white/10 text-white text-xs focus:outline-none focus:border-[#ED8738]"
 >
 <option value="Animación">Animación</option>
 <option value="Ilustración">Ilustración</option>
 <option value="Modelado 3D">Modelado 3D</option>
 <option value="Arte Conceptual">Arte Conceptual</option>
 <option value="Marcas & Branding">Marcas & Branding</option>
 <option value="Fotografía">Fotografía</option>
 </select>
 </div>

 <div>
 <label className="block text-xs font-mono uppercase text-[#F5F1EB/70] mb-2">Año</label>
 <input
 type="text"
 value={year}
 onChange={(e) => setYear(e.target.value)}
 className="w-full px-4 py-3 rounded-none bg-black/40 border border-white/10 text-white text-xs focus:outline-none focus:border-[#ED8738]"
 />
 </div>
 </div>

 <div>
 <label className="block text-xs font-mono uppercase text-[#F5F1EB/70] mb-2">Imagen / Demostración / Video del Proyecto *</label>
 <ImageUploader
 value={mediaUrl}
 onChange={(newUrl) => handleMediaUrlChange(newUrl)}
 allowVideo={true}
 label="Subir o Seleccionar Recurso del Proyecto"
 helperText="Selecciona un archivo (JPG/PNG/WEBP/MP4) desde tu dispositivo, o pega una URL de Google Drive, YouTube, Vimeo o enlace directo."
 />
 </div>

 <div>
 <label className="block text-xs font-mono uppercase text-[#F5F1EB/70] mb-2">Miniatura de Vídeo / Portada Personalizada (Opcional)</label>
 <ImageUploader
 value={thumbnailUrl}
 onChange={(newUrl) => setThumbnailUrl(newUrl)}
 allowVideo={false}
 label="Subir o Seleccionar Miniatura para Sección de Vídeos"
 helperText="Esta imagen se mostrará en la sección de vídeos (estilo YouTube) antes de pasar el ratón."
 />
 </div>

 {/* MULTI-IMAGE GALLERY MANAGER (3+ Images for 3D & General Slider) */}
 <div className="p-4 rounded-none bg-black/40 border border-[#ED8738]/30 space-y-3">
 <div className="flex items-center justify-between">
 <div>
 <label className="text-xs font-mono font-bold uppercase text-[#ED8738] flex items-center gap-1.5">
 <ImageIcon className="w-4 h-4 text-[#ED8738]" />
 Galería de Imágenes 3D / Adicionales (Carrusel / Slider)
 </label>
 <p className="text-[11px] text-[#F5F1EB/70]">
 Sube mínimo 3 imágenes para activar el mini slider en la vista previa y las flechas de navegación en el proyecto.
 </p>
 </div>

 <button
 type="button"
 onClick={() => setGalleryUrls(prev => [...prev, ''])}
 className="px-3 py-1.5 rounded-none bg-[#ED8738] text-[#121010] font-bold text-xs flex items-center gap-1 cursor-pointer "
 >
 <Plus className="w-3.5 h-3.5" />
 Añadir Imagen #{galleryUrls.length + 1}
 </button>
 </div>

 <div className="space-y-3 pt-2">
 {galleryUrls.map((urlVal, index) => (
 <div key={index} className="relative bg-[#292626] p-3 rounded-none border border-white/10 space-y-2">
 <div className="flex items-center justify-between">
 <span className="text-[11px] font-mono text-[#ED8738] font-bold">
 Imagen #{index + 1} {index === 0 ? '(Portada Principal)' : ''}
 </span>
 {galleryUrls.length > 1 && (
 <button
 type="button"
 onClick={() => setGalleryUrls(prev => prev.filter((_, i) => i !== index))}
 className="p-1 rounded-lg bg-[#C62F38]/20 hover:bg-[#C62F38]/30 text-red-300 text-[10px] font-mono flex items-center gap-1 cursor-pointer"
 title="Eliminar esta imagen de la galería"
 >
 <X className="w-3.5 h-3.5" />
 Quitar
 </button>
 )}
 </div>

 <ImageUploader
 value={urlVal}
 onChange={(newUrl) => {
 setGalleryUrls(prev => {
 const updated = [...prev];
 updated[index] = newUrl;
 return updated;
 });
 if (index === 0 && newUrl) {
 setImageUrl(newUrl);
 if (!mediaUrl) setMediaUrl(newUrl);
 }
 }}
 allowVideo={false}
 label={`Subir o Seleccionar Imagen #${index + 1}`}
 helperText="Selecciona una imagen desde tu equipo o pega una URL."
 />
 </div>
 ))}

 {galleryUrls.length < 3 && (
 <p className="text-[10px] font-mono text-[#ED8738] italic">
 Sugerencia: Agrega al menos {3 - galleryUrls.length} imagen(es) más para completar las 3 imágenes mínimas requeridas para el slider.
 </p>
 )}
 </div>
 </div>

 <div>
 <label className="block text-xs font-mono uppercase text-[#F5F1EB/70] mb-2">Descripción Corta</label>
 <textarea
 rows={2}
 value={description}
 onChange={(e) => setDescription(e.target.value)}
 className="w-full px-4 py-3 rounded-none bg-black/40 border border-white/10 text-white text-xs focus:outline-none focus:border-[#ED8738]"
 />
 </div>

 <div>
 <label className="block text-xs font-mono uppercase text-[#F5F1EB/70] mb-2">Etiquetas / Tags (Separadas por comas)</label>
 <input
 type="text"
 value={tagsInput}
 onChange={(e) => setTagsInput(e.target.value)}
 placeholder="Motion Graphics, Cinema 4D, Octane, Redshift"
 className="w-full px-4 py-3 rounded-none bg-black/40 border border-white/10 text-white text-xs focus:outline-none focus:border-[#ED8738]"
 />
 </div>

 <div className="flex items-center gap-3 p-4 rounded-none bg-white/5 border border-white/10">
 <input
 type="checkbox"
 id="featured-check"
 checked={featured}
 onChange={(e) => setFeatured(e.target.checked)}
 className="w-4 h-4 accent-[#ED8738] cursor-pointer"
 />
 <label htmlFor="featured-check" className="text-xs font-bold text-white cursor-pointer">
 Destacar en el Slider Principal de la Página de Inicio
 </label>
 </div>

 <div className="flex items-center gap-3 p-4 rounded-none bg-white/5 border border-white/10">
 <input
 type="checkbox"
 id="showinhome-check"
 checked={showInHome}
 onChange={(e) => setShowInHome(e.target.checked)}
 className="w-4 h-4 accent-[#ED8738] cursor-pointer"
 />
 <label htmlFor="showinhome-check" className="text-xs font-bold text-white cursor-pointer">
 Mostrar en los paneles "Trabajos seleccionados" del inicio
 </label>
 </div>

 <div className="pt-4 border-t border-white/10 flex items-center justify-end gap-3">
 <button
 type="button"
 onClick={() => {
 setEditingProject(null);
 setIsCreatingNew(false);
 }}
 className="px-5 py-3 rounded-none bg-white/5 hover:bg-white/10 text-[#F5F1EB/70] text-xs font-bold"
 >
 Cancelar
 </button>

 <button
 type="submit"
 className="px-6 py-3 rounded-none bg-[#ED8738] text-[#121010] font-black text-xs uppercase hover:scale-105 transition-all cursor-pointer flex items-center gap-2"
 >
 <Save className="w-4 h-4" />
 Guardar Proyecto
 </button>
 </div>
 </form>
 </div>
 </div>
 )}

 {/* PHOTO EDIT / CREATE MODAL */}
 {(isCreatingPhoto || editingPhoto) && (
 <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-xl flex items-center justify-center p-4">
 <div className="bg-[#292626] border border-white/15 rounded-none p-6 sm:p-8 max-w-2xl w-full max-h-[90vh] overflow-y-auto space-y-6"
 >
 <div className="flex items-center justify-between border-b border-white/10 pb-4">
 <div className="flex items-center gap-2">
 <Camera className="w-5 h-5 text-[#ED8738]" />
 <h3 className="font-syne font-bold text-lg text-white">
 {isCreatingPhoto ? 'Agregar Nueva Fotografía' : 'Editar Fotografía'}
 </h3>
 </div>
 <button
 onClick={() => { setIsCreatingPhoto(false); setEditingPhoto(null); }}
 className="p-2 rounded-none bg-white/5 hover:bg-white/15 text-white"
 >
 <X className="w-4 h-4" />
 </button>
 </div>

 <form onSubmit={handleSavePhoto} className="space-y-4">
 <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
 <div>
 <label className="block text-xs font-mono uppercase text-[#F5F1EB/70] mb-2">Título de Fotografía *</label>
 <input
 type="text"
 value={photoTitle}
 onChange={(e) => setPhotoTitle(e.target.value)}
 placeholder="Ej. Retrato Urbano Nocturno"
 required
 className="w-full px-4 py-3 rounded-none bg-black/40 border border-white/10 text-white text-xs focus:outline-none focus:border-[#ED8738]"
 />
 </div>

 <div>
 <label className="block text-xs font-mono uppercase text-[#F5F1EB/70] mb-2">Categoría *</label>
 <input
 type="text"
 value={photoCategory}
 onChange={(e) => setPhotoCategory(e.target.value)}
 placeholder="Ej. Retrato, Arquitectura, Conceptual"
 required
 className="w-full px-4 py-3 rounded-none bg-black/40 border border-white/10 text-white text-xs focus:outline-none focus:border-[#ED8738]"
 />
 </div>
 </div>

 <div>
 <label className="block text-xs font-mono uppercase text-[#F5F1EB/70] mb-2">Imagen Fotográfica *</label>
 <ImageUploader
 value={photoImageUrl}
 onChange={(newUrl) => setPhotoImageUrl(newUrl)}
 allowVideo={false}
 label="Subir o Seleccionar Fotografía"
 helperText="Selecciona un archivo JPG/PNG/WEBP desde tu dispositivo o pega un enlace."
 />
 </div>

 <div>
 <label className="block text-xs font-mono uppercase text-[#F5F1EB/70] mb-2">Especificaciones de Cámara / Lente</label>
 <input
 type="text"
 value={photoCameraSpecs}
 onChange={(e) => setPhotoCameraSpecs(e.target.value)}
 placeholder="Ej. Sony A7IV • 85mm f/1.4 • ISO 400"
 className="w-full px-4 py-3 rounded-none bg-black/40 border border-white/10 text-white text-xs font-mono focus:outline-none focus:border-[#ED8738]"
 />
 </div>

 <div>
 <label className="block text-xs font-mono uppercase text-[#F5F1EB/70] mb-2">Descripción o Historia de la Toma</label>
 <textarea
 rows={3}
 value={photoDescription}
 onChange={(e) => setPhotoDescription(e.target.value)}
 placeholder="Detalles del claroscuro, iluminación o concepto fotográfico..."
 className="w-full px-4 py-3 rounded-none bg-black/40 border border-white/10 text-white text-xs focus:outline-none focus:border-[#ED8738]"
 />
 </div>

 <div className="pt-4 flex items-center justify-end gap-3 border-t border-white/10">
 <button
 type="button"
 onClick={() => { setIsCreatingPhoto(false); setEditingPhoto(null); }}
 className="px-5 py-2.5 rounded-none bg-white/5 hover:bg-white/10 text-[#F5F1EB/70] text-xs font-bold font-mono"
 >
 Cancelar
 </button>
 <button
 type="submit"
 className="px-6 py-2.5 rounded-none bg-[#ED8738] text-[#121010] font-black text-xs uppercase hover:scale-105 transition-all cursor-pointer flex items-center gap-2"
 >
 <Save className="w-4 h-4" />
 <span>Guardar Fotografía</span>
 </button>
 </div>
 </form>
 </div>
 </div>
 )}

 </div>
 );
};
