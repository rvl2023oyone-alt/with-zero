import React, { useState, useEffect, useRef } from 'react';
import { DEFAULT_PORTFOLIO_FOLDERS } from '../data';
import { PortfolioFolder } from '../types';
import { isVideoUrl, isDirectVideoFile, getDisplayImageUrl, handleImageLoadError } from '../utils/media';
import {
  Folder,
  FolderOpen,
  Plus,
  Search,
  ExternalLink,
  ChevronLeft,
  ChevronRight,
  Layers,
  Sparkles,
  Trash2,
  Images,
  Grid,
  Maximize2,
  Columns,
  LayoutGrid,
  Video,
  Play,
  HardDrive,
  Link2,
  X,
  Eye,
  Check
} from 'lucide-react';

interface DriveLinkItem {
  id: string;
  title: string;
  url: string;
  category: string;
  description?: string;
}

const USER_DRIVE_URL = 'https://drive.google.com/drive/folders/15XfxTr_9w60vHBdsJYFCbJ0S8Nz0P2GT?usp=drive_link';

const DEFAULT_DRIVE_LINKS: DriveLinkItem[] = [
  {
    id: 'drive-main-01',
    title: 'Main Google Drive Portfolio Vault',
    url: USER_DRIVE_URL,
    category: 'General Portfolio',
    description: 'Central Google Drive directory containing high-resolution renders, source assets, and full brand collateral.'
  },
  {
    id: 'drive-ai-02',
    title: 'AI Designs & Generative Assets Vault',
    url: USER_DRIVE_URL,
    category: 'AI Designs',
    description: 'Raw prompt outputs, 4K upscale art, and AI-assisted UI prototypes directly on Google Drive.'
  },
  {
    id: 'drive-uiux-03',
    title: 'UI/UX Prototypes & Figma Exports',
    url: USER_DRIVE_URL,
    category: 'UI/UX Design',
    description: 'Full mobile app screens, responsive web design systems, and interactive UI components.'
  },
  {
    id: 'drive-brand-04',
    title: 'Brand Identity & Style Guides Drive',
    url: USER_DRIVE_URL,
    category: 'Brand Identity',
    description: 'Vector logo packages, typography guidelines, color palettes, and stationery mockups.'
  },
  {
    id: 'drive-motion-05',
    title: 'Motion Graphics & Reel Assets Drive',
    url: USER_DRIVE_URL,
    category: 'Motion & Video',
    description: '4K video edits, motion graphic templates, sound assets, and Instagram reel source files.'
  }
];

interface PortfolioProps {
  onSelectFolder: (folder: PortfolioFolder) => void;
  onOpenUploadModal?: () => void;
  folders: PortfolioFolder[];
  onDeleteFolder?: (folderId: string) => void;
}

export const Portfolio: React.FC<PortfolioProps> = ({
  onSelectFolder,
  onOpenUploadModal,
  folders,
  onDeleteFolder,
}) => {
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const driveScrollRef = useRef<HTMLDivElement>(null);

  const handleDriveScroll = (direction: 'left' | 'right') => {
    if (driveScrollRef.current) {
      const scrollAmount = direction === 'left' ? -380 : 380;
      driveScrollRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
  };

  // Google Drive Links State
  const [driveLinks, setDriveLinks] = useState<DriveLinkItem[]>(() => {
    try {
      const saved = localStorage.getItem('google_drive_links');
      if (saved) {
        const parsed: DriveLinkItem[] = JSON.parse(saved);
        // Replace old generic drive root links with the user's explicit folder URL
        return parsed.map((item) => {
          if (!item.url || item.url === 'https://drive.google.com' || item.url === 'https://drive.google.com/') {
            return { ...item, url: USER_DRIVE_URL };
          }
          return item;
        });
      }
    } catch (e) {
      console.error('Error reading google_drive_links:', e);
    }
    return DEFAULT_DRIVE_LINKS;
  });

  const [activeEmbedDriveId, setActiveEmbedDriveId] = useState<string | null>('drive-main-01');
  const [isAddDriveOpen, setIsAddDriveOpen] = useState(false);
  const [newDriveTitle, setNewDriveTitle] = useState('');
  const [newDriveUrl, setNewDriveUrl] = useState('');
  const [newDriveCategory, setNewDriveCategory] = useState('AI Designs');
  const [newDriveDesc, setNewDriveDesc] = useState('');

  useEffect(() => {
    try {
      localStorage.setItem('google_drive_links', JSON.stringify(driveLinks));
    } catch (e) {
      console.error('Error saving google_drive_links:', e);
    }
  }, [driveLinks]);

  const handleAddDriveLink = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newDriveTitle.trim() || !newDriveUrl.trim()) return;

    let formattedUrl = newDriveUrl.trim();
    if (!formattedUrl.startsWith('http://') && !formattedUrl.startsWith('https://')) {
      formattedUrl = 'https://' + formattedUrl;
    }

    const newItem: DriveLinkItem = {
      id: `drive-${Date.now()}`,
      title: newDriveTitle.trim(),
      url: formattedUrl,
      category: newDriveCategory,
      description: newDriveDesc.trim() || 'Custom uploaded Google Drive folder repository.'
    };

    setDriveLinks((prev) => [newItem, ...prev]);
    setActiveEmbedDriveId(newItem.id);
    setNewDriveTitle('');
    setNewDriveUrl('');
    setNewDriveDesc('');
    setIsAddDriveOpen(false);
  };

  const getDriveEmbedUrl = (url: string) => {
    if (!url) return null;
    
    // Check for folder ID format in URL (e.g. /folders/1A2B3C... or ?id=1A2B3C...)
    const folderMatch = url.match(/folders\/([a-zA-Z0-9_-]+)/) || url.match(/[\?&]id=([a-zA-Z0-9_-]+)/);
    if (folderMatch && folderMatch[1]) {
      return `https://drive.google.com/embeddedfolderview?id=${folderMatch[1]}#grid`;
    }
    
    // Check for file ID format in URL (e.g. /file/d/1A2B3C...)
    const fileMatch = url.match(/file\/d\/([a-zA-Z0-9_-]+)/) || url.match(/\/d\/([a-zA-Z0-9_-]+)/);
    if (fileMatch && fileMatch[1]) {
      return `https://drive.google.com/file/d/${fileMatch[1]}/preview`;
    }
    
    return null;
  };

  // Active folders list passed directly from state
  const allFolders: PortfolioFolder[] = folders;

  // Core categories plus any custom categories created by user
  const coreCategories = [
    'UI/UX Design',
    'Graphics & Illustrations',
    'Brand Identity',
    'Social Media Handling',
    'Sample Edits',
    'AI Designs',
  ];

  const customCategories = Array.from(
    new Set(allFolders.map((f) => f.category).filter((cat) => cat && !coreCategories.includes(cat)))
  );

  const categories = ['All', ...coreCategories, ...customCategories];

  // Filter folders by category and search query
  const filteredFolders = allFolders.filter((folder) => {
    if (!folder || !folder.id || !folder.images || folder.images.length === 0) return false;
    const matchesCategory =
      activeCategory === 'All' ||
      folder.category.toLowerCase() === activeCategory.toLowerCase();
    const matchesSearch =
      searchQuery.trim() === '' ||
      folder.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      folder.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
      folder.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const handleScroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const scrollAmount = direction === 'left' ? -380 : 380;
      scrollRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
  };

  const handleCategoryChange = (cat: string) => {
    setActiveCategory(cat);
    if (scrollRef.current) {
      scrollRef.current.scrollTo({ left: 0, behavior: 'smooth' });
    }
  };

  const getLayoutIcon = (style?: string) => {
    switch (style) {
      case 'masonry':
        return <Columns className="w-3 h-3 text-[#0058be]" />;
      case 'grid':
        return <Grid className="w-3 h-3 text-[#0058be]" />;
      case 'carousel':
        return <LayoutGrid className="w-3 h-3 text-[#0058be]" />;
      default:
        return <Maximize2 className="w-3 h-3 text-[#0058be]" />;
    }
  };

  return (
    <section className="py-20 bg-[#f3f3f3] border-b border-[#e2e2e2]" id="portfolio">
      <div className="max-w-[1280px] mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-8">
          <span className="bg-[#f3f4f6] px-4 py-1.5 rounded-full text-xs font-semibold uppercase tracking-widest text-[#4c4546] border border-[#cfc4c5]/40 inline-block mb-3">
            PORTFOLIO SHOWCASE
          </span>
          <h2 className="font-manrope text-3xl md:text-5xl font-semibold text-[#000000]">
            Explore Portfolio Collections & Folders
          </h2>
          <p className="text-sm text-[#4c4546] max-w-2xl mx-auto mt-2 leading-relaxed font-normal">
            Click on any portfolio thumbnail page or folder below to automatically open and view all pictures in that category. AI designs are also available and can be customized to your requirements, but our main designs and services are always provided by actual human designers.
          </p>
        </div>

        {/* Action Controls: Search Bar & Add Folder Button */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-8">
          {/* Left Group: Search Input & Add Folder Button */}
          <div className="flex flex-col sm:flex-row items-center gap-3 w-full md:w-auto">
            {/* Search Input */}
            <div className="relative w-full sm:w-72">
              <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search portfolio folders..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 rounded-full border border-[#cfc4c5] text-xs focus:outline-none focus:ring-2 focus:ring-[#0058be] bg-white shadow-xs"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-gray-400 hover:text-black cursor-pointer"
                >
                  Clear
                </button>
              )}
            </div>
          </div>

          {/* Category Filter Chips */}
          <div className="flex items-center gap-2 overflow-x-auto max-w-full pb-2 md:pb-0 no-scrollbar">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => handleCategoryChange(cat)}
                className={`px-4 py-2 rounded-full text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
                  activeCategory === cat
                    ? 'bg-[#000000] text-white shadow-md'
                    : 'bg-white text-[#4c4546] border border-[#cfc4c5] hover:bg-[#f9f9f9]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Portfolio Folders Grid / Slider */}
        {filteredFolders.length === 0 ? (
          <div className="bg-white rounded-3xl border border-[#cfc4c5] p-12 text-center max-w-md mx-auto my-8">
            <FolderOpen className="w-12 h-12 text-gray-300 mx-auto mb-3" />
            <p className="font-bold text-lg text-black">No Portfolios Found</p>
            <p className="text-xs text-gray-500 mt-1">
              No portfolio folders match your search criteria.
            </p>
          </div>
        ) : (
          <div className="relative group">
            <div
              ref={scrollRef}
              className="flex overflow-x-auto gap-4 sm:gap-6 pb-6 no-scrollbar snap-x snap-mandatory scroll-smooth items-stretch -mx-4 px-4 sm:mx-0 sm:px-2"
            >
              {filteredFolders.map((folder) => {
                const imageCount = folder.images?.length || 1;
                const videoCount = folder.images?.filter((img) => isVideoUrl(img.url, img.type)).length || (isVideoUrl(folder.coverImage) ? 1 : 0);

                return (
                  <div
                    key={folder.id}
                    onClick={() => onSelectFolder(folder)}
                    className="w-[85vw] max-w-[340px] sm:w-80 md:w-96 flex-none snap-center bg-[#f9f9f9] border border-[#cfc4c5] rounded-2xl overflow-hidden hover:-translate-y-2 hover:shadow-2xl transition-all duration-300 group/card cursor-pointer flex flex-col justify-between relative"
                  >
                    <div>
                      {/* Folder Cover Image Thumbnail */}
                      <div className="overflow-hidden relative aspect-[1.36] bg-neutral-900 flex items-center justify-center p-2">
                        {isDirectVideoFile(folder.coverImage) ? (
                          <div className="relative w-full h-full flex items-center justify-center">
                            <video src={folder.coverImage} className="max-h-full max-w-full object-contain rounded-lg" muted />
                            <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
                              <div className="w-10 h-10 rounded-full bg-[#0058be] text-white flex items-center justify-center shadow-lg">
                                <Play className="w-5 h-5 fill-white ml-0.5" />
                              </div>
                            </div>
                          </div>
                        ) : (
                          <div className="relative w-full h-full flex items-center justify-center">
                            <img
                              className="max-h-full max-w-full object-contain group-hover/card:scale-105 transition-transform duration-500 rounded-lg"
                              alt={folder.title}
                              src={getDisplayImageUrl(folder.coverImage)}
                              referrerPolicy="no-referrer"
                              onError={(e) => handleImageLoadError(e, folder.coverImage)}
                            />
                            {isVideoUrl(folder.coverImage) && (
                              <div className="absolute inset-0 bg-black/20 flex items-center justify-center pointer-events-none">
                                <div className="w-10 h-10 rounded-full bg-[#0058be] text-white flex items-center justify-center shadow-lg">
                                  <Play className="w-5 h-5 fill-white ml-0.5" />
                                </div>
                              </div>
                            )}
                          </div>
                        )}

                        {/* Top Category Tag Badge */}
                        <div className="absolute top-3 left-3 bg-[#000000]/80 backdrop-blur-md text-white text-[11px] font-bold px-3 py-1 rounded-full flex items-center gap-1 shadow-md">
                          <Layers className="w-3 h-3 text-[#d8e2ff]" /> {folder.category}
                        </div>

                        {/* Top Right Media Count Badge */}
                        <div className="absolute top-3 right-3 bg-[#0058be] text-white text-[11px] font-extrabold px-3 py-1 rounded-full flex items-center gap-1.5 shadow-md border border-white/20">
                          {videoCount > 0 ? (
                            <>
                              <Video className="w-3.5 h-3.5 text-amber-300" />
                              <span>{imageCount} Items</span>
                            </>
                          ) : (
                            <>
                              <Images className="w-3.5 h-3.5" />
                              <span>{imageCount} {imageCount === 1 ? 'Item' : 'Items'}</span>
                            </>
                          )}
                        </div>

                        {/* Hover Overlay Hint */}
                        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover/card:opacity-100 transition-opacity flex items-center justify-center text-white font-bold text-xs gap-1.5">
                          <FolderOpen className="w-4 h-4" />
                          <span>Open All {imageCount} Items</span>
                        </div>
                      </div>

                      {/* Card Content Details */}
                      <div className="p-6">
                        <div className="flex items-center justify-between text-[10px] font-bold uppercase tracking-wider text-gray-500 mb-1.5">
                          <div className="flex items-center gap-1">
                            {getLayoutIcon(folder.layoutStyle)}
                            <span>{folder.layoutStyle || 'showcase'} Visual Layout</span>
                          </div>
                          {videoCount > 0 && (
                            <span className="text-amber-700 bg-amber-50 px-2 py-0.5 rounded-full font-bold border border-amber-200 flex items-center gap-1">
                              <Video className="w-3 h-3 text-amber-600" /> {videoCount} {videoCount === 1 ? 'Video' : 'Videos'}
                            </span>
                          )}
                        </div>

                        <h3 className="font-manrope text-xl font-semibold text-[#000000] group-hover/card:text-[#0058be] transition-colors leading-snug line-clamp-2">
                          {folder.title}
                        </h3>

                        <p className="text-sm text-[#4c4546] mt-2 line-clamp-2 leading-relaxed">
                          {folder.description}
                        </p>
                      </div>
                    </div>

                    {/* Bottom Folder Footer Bar */}
                    <div className="px-6 pb-5 pt-3 border-t border-[#e2e2e2]/60 flex items-center justify-between text-xs font-semibold gap-2">
                      <span className="text-[#0058be] group-hover/card:underline flex items-center gap-1.5 truncate">
                        <FolderOpen className="w-4 h-4 shrink-0" />
                        <span className="truncate">Open Folder Items</span>
                      </span>
                      <div className="flex items-center gap-2 shrink-0">
                        <ExternalLink className="w-4 h-4 text-gray-400 group-hover/card:text-[#0058be] transition-colors" />
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Slider Navigation Controls */}
            <div className="flex justify-center items-center gap-4 mt-8">
              <button
                onClick={() => handleScroll('left')}
                className="w-10 h-10 rounded-full border border-[#7e7576] flex items-center justify-center hover:bg-[#000000] hover:text-white hover:border-[#000000] hover:scale-110 transition-all active:scale-90 cursor-pointer shadow-sm"
                aria-label="Scroll left"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>

              <div className="flex gap-2 items-center">
                <span className="w-2.5 h-2.5 rounded-full bg-[#000000] animate-pulse"></span>
                <span className="w-2 h-2 rounded-full bg-[#cfc4c5]"></span>
                <span className="w-2 h-2 rounded-full bg-[#cfc4c5]"></span>
              </div>

              <button
                onClick={() => handleScroll('right')}
                className="w-10 h-10 rounded-full border border-[#7e7576] flex items-center justify-center hover:bg-[#000000] hover:text-white hover:border-[#000000] hover:scale-110 transition-all active:scale-90 cursor-pointer shadow-sm"
                aria-label="Scroll right"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        )}

        {/* Dedicated Google Drive Cloud Vault & Embed Box Section Below All Folders */}
        <div className="mt-16 pt-12 border-t border-[#cfc4c5]/50">
          <div className="bg-gradient-to-br from-[#ffffff] via-[#f7f9fc] to-[#eff3f9] rounded-3xl p-6 md:p-8 border border-[#e0e6ed] shadow-lg relative overflow-hidden">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-2xl bg-white shadow-md border border-gray-100 flex items-center justify-center shrink-0">
                  <svg className="w-7 h-7" viewBox="0 0 87.3 78" fill="none">
                    <path d="M6.6 66.85l12.35-21.3h51.7l-12.35 21.3z" fill="#0066DA"/>
                    <path d="M43.65 2.85l25.85 44.8H17.8z" fill="#00AC47"/>
                    <path d="M17.8 47.65L5.45 26.35 18.7 3.4h24.95z" fill="#EA4335"/>
                    <path d="M43.65 2.85L56.9 25.8h23.8L67.35 3.4z" fill="#FFBA00"/>
                  </svg>
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="text-xl md:text-2xl font-bold text-black font-manrope">
                      Google Drive Cloud Vault & Repositories
                    </h3>
                    <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-[#e8f0fe] text-[#1a73e8] border border-[#d2e3fc]">
                      Direct Access
                    </span>
                  </div>
                  <p className="text-xs md:text-sm text-[#4c4546] mt-0.5">
                    Click any Google Drive folder below to automatically open and view all pictures in that category.
                  </p>
                </div>
              </div>
            </div>

            {/* Drive Folder Cards List - Carousel Slider */}
            <div className="relative group mb-6">
              <div
                ref={driveScrollRef}
                className="flex overflow-x-auto gap-4 sm:gap-6 pb-6 no-scrollbar snap-x snap-mandatory scroll-smooth items-stretch -mx-4 px-4 sm:mx-0 sm:px-2"
              >
                {driveLinks.map((item) => {
                  const isSelected = activeEmbedDriveId === item.id;
                  const embedUrl = getDriveEmbedUrl(item.url);

                  return (
                    <div
                      key={item.id}
                      className={`w-[85vw] max-w-[340px] sm:w-80 md:w-96 flex-none snap-center p-5 sm:p-6 rounded-2xl border transition-all duration-300 hover:-translate-y-1 hover:shadow-xl flex flex-col justify-between ${
                        isSelected
                          ? 'bg-white border-[#1a73e8] shadow-md ring-2 ring-[#1a73e8]/20'
                          : 'bg-white/90 border-gray-200 hover:border-gray-300 hover:bg-white shadow-xs'
                      }`}
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2 mb-3">
                          <span className="px-2.5 py-0.5 rounded-full text-[10px] font-extrabold uppercase tracking-wider bg-[#f1f3f4] text-[#1f1f1f] border border-[#dadce0]">
                            {item.category}
                          </span>
                        </div>

                        <h4 className="text-base sm:text-lg font-bold text-black flex items-center gap-2 mb-2 leading-snug">
                          <svg className="w-5 h-5 shrink-0" viewBox="0 0 87.3 78" fill="none">
                            <path d="M6.6 66.85l12.35-21.3h51.7l-12.35 21.3z" fill="#0066DA"/>
                            <path d="M43.65 2.85l25.85 44.8H17.8z" fill="#00AC47"/>
                            <path d="M17.8 47.65L5.45 26.35 18.7 3.4h24.95z" fill="#EA4335"/>
                            <path d="M43.65 2.85L56.9 25.8h23.8L67.35 3.4z" fill="#FFBA00"/>
                          </svg>
                          <span>{item.title}</span>
                        </h4>
                        <p className="text-xs text-[#4c4546] line-clamp-3 mb-5 leading-relaxed">
                          {item.description}
                        </p>
                      </div>

                      <div className="flex items-center justify-between gap-2 pt-4 border-t border-gray-100">
                        <a
                          href={item.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="px-3.5 py-2 rounded-xl text-xs font-bold bg-[#1a73e8] hover:bg-[#1557b0] text-white transition-all flex items-center gap-1.5 shadow-sm hover:shadow-md cursor-pointer"
                        >
                          <span>Open Google Drive</span>
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>

                        {embedUrl && (
                          <button
                            onClick={() => setActiveEmbedDriveId(isSelected ? null : item.id)}
                            className={`px-3 py-2 rounded-xl text-xs font-semibold transition-all flex items-center gap-1.5 cursor-pointer ${
                              isSelected
                                ? 'bg-black text-white'
                                : 'bg-gray-100 hover:bg-gray-200 text-gray-700'
                            }`}
                          >
                            <Eye className="w-3.5 h-3.5" />
                            <span>{isSelected ? 'Hide Frame' : 'Embed Preview'}</span>
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Slider Navigation Controls for Google Drive Vault */}
              <div className="flex justify-center items-center gap-4 mt-2">
                <button
                  type="button"
                  onClick={() => handleDriveScroll('left')}
                  className="w-10 h-10 rounded-full border border-[#7e7576] bg-white flex items-center justify-center hover:bg-[#000000] hover:text-white hover:border-[#000000] hover:scale-110 transition-all active:scale-90 cursor-pointer shadow-sm"
                  aria-label="Scroll left drive links"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>

                <div className="flex gap-2 items-center">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#1a73e8] animate-pulse"></span>
                  <span className="w-2 h-2 rounded-full bg-[#cfc4c5]"></span>
                  <span className="w-2 h-2 rounded-full bg-[#cfc4c5]"></span>
                </div>

                <button
                  type="button"
                  onClick={() => handleDriveScroll('right')}
                  className="w-10 h-10 rounded-full border border-[#7e7576] bg-white flex items-center justify-center hover:bg-[#000000] hover:text-white hover:border-[#000000] hover:scale-110 transition-all active:scale-90 cursor-pointer shadow-sm"
                  aria-label="Scroll right drive links"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Embedded Drive Viewer Box */}
            {activeEmbedDriveId && (() => {
              const activeItem = driveLinks.find((i) => i.id === activeEmbedDriveId);
              if (!activeItem) return null;
              const embedUrl = getDriveEmbedUrl(activeItem.url);

              return (
                <div className="bg-white rounded-2xl border border-[#d2e3fc] shadow-md p-4 animate-fadeIn">
                  <div className="flex items-center justify-between pb-3 mb-3 border-b border-gray-100">
                    <div className="flex items-center gap-2">
                      <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse"></div>
                      <span className="text-xs font-bold text-black">
                        Embedded Google Drive View: <span className="text-[#1a73e8]">{activeItem.title}</span>
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <a
                        href={activeItem.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs font-bold text-[#1a73e8] hover:underline flex items-center gap-1"
                      >
                        <span>Open Direct Link</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                      <button
                        onClick={() => setActiveEmbedDriveId(null)}
                        className="text-gray-400 hover:text-black p-1 rounded-lg"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  {embedUrl ? (
                    <div className="w-full h-[480px] rounded-xl overflow-hidden border border-gray-200 bg-gray-50 relative">
                      <iframe
                        src={embedUrl}
                        title={activeItem.title}
                        className="w-full h-full border-0"
                        allow="autoplay"
                      />
                      <div className="absolute bottom-3 right-3 bg-white/95 backdrop-blur-md px-3 py-2 rounded-xl border border-gray-200 shadow-md text-xs text-gray-700 flex items-center gap-2">
                        <span className="text-gray-500">Preview not loading?</span>
                        <a
                          href={activeItem.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-bold text-[#1a73e8] hover:underline flex items-center gap-1"
                        >
                          <span>Open in Google Drive</span>
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      </div>
                    </div>
                  ) : (
                    <div className="p-8 text-center bg-[#f8fafd] rounded-xl border border-dashed border-[#b0c4de]">
                      <svg className="w-10 h-10 mx-auto mb-2 opacity-80" viewBox="0 0 87.3 78" fill="none">
                        <path d="M6.6 66.85l12.35-21.3h51.7l-12.35 21.3z" fill="#0066DA"/>
                        <path d="M43.65 2.85l25.85 44.8H17.8z" fill="#00AC47"/>
                        <path d="M17.8 47.65L5.45 26.35 18.7 3.4h24.95z" fill="#EA4335"/>
                        <path d="M43.65 2.85L56.9 25.8h23.8L67.35 3.4z" fill="#FFBA00"/>
                      </svg>
                      <h5 className="font-bold text-sm text-black mb-1">{activeItem.title}</h5>
                      <p className="text-xs text-gray-600 max-w-md mx-auto mb-4">
                        Google Drive link is active! Click below to open and access all files directly on Google Drive.
                      </p>
                      <a
                        href={activeItem.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#1a73e8] hover:bg-[#1557b0] text-white text-xs font-bold shadow-md transition-all"
                      >
                        <span>Launch Google Drive Folder</span>
                        <ExternalLink className="w-4 h-4" />
                      </a>
                    </div>
                  )}
                </div>
              );
            })()}
          </div>
        </div>
      </div>
    </section>
  );
};
