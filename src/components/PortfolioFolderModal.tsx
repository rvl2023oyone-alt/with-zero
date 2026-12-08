import React, { useState, useEffect } from 'react';
import {
  X,
  Share2,
  Download,
  Grid,
  Columns,
  Maximize2,
  ChevronLeft,
  ChevronRight,
  Layers,
  Copy,
  Check,
  LayoutGrid,
  Eye,
  FolderOpen,
  ZoomIn,
  ZoomOut,
  Trash2,
  Video,
  Play,
  Film,
  Plus,
  Upload,
  ExternalLink
} from 'lucide-react';
import { PortfolioFolder, PortfolioImage } from '../types';
import { isVideoUrl, getYouTubeOrVimeoEmbedUrl, isDirectVideoFile, getDisplayImageUrl, cleanMediaUrl, handleImageLoadError } from '../utils/media';

interface PortfolioFolderModalProps {
  folder: PortfolioFolder | null;
  onClose: () => void;
  onOpenConsultation?: () => void;
  onDeleteFolder?: (folderId: string) => void;
  onDeleteImage?: (folderId: string, imageId: string) => void;
  onAddMedia?: (folderId: string, mediaItems: PortfolioImage[]) => void;
  onOpenUploadModal?: () => void;
}

export const PortfolioFolderModal: React.FC<PortfolioFolderModalProps> = ({
  folder,
  onClose,
  onOpenConsultation,
  onDeleteFolder,
  onDeleteImage,
  onAddMedia,
  onOpenUploadModal,
}) => {
  const [activeLayout, setActiveLayout] = useState<'grid' | 'masonry' | 'carousel' | 'showcase'>('grid');
  const [selectedImageIndex, setSelectedImageIndex] = useState<number | null>(null);
  const [selectedShowcaseIndex, setSelectedShowcaseIndex] = useState<number>(0);
  const [copiedShare, setCopiedShare] = useState(false);
  const [isOriginalZoom, setIsOriginalZoom] = useState(false);
  const [isDeletingFolder, setIsDeletingFolder] = useState(false);
  const [deletingImageId, setDeletingImageId] = useState<string | null>(null);

  // Add media state
  const [isAddMediaOpen, setIsAddMediaOpen] = useState(false);
  const [addUrlInput, setAddUrlInput] = useState('');
  const [addUrlType, setAddUrlType] = useState<'auto' | 'image' | 'video'>('auto');
  const [isUploadingAdd, setIsUploadingAdd] = useState(false);

  // Reset internal states whenever the selected folder changes
  useEffect(() => {
    if (folder) {
      setActiveLayout('grid');
      setSelectedShowcaseIndex(0);
      setSelectedImageIndex(null);
      setIsDeletingFolder(false);
      setIsAddMediaOpen(false);
    }
  }, [folder?.id]);

  if (!folder) return null;

  const images = folder.images !== undefined ? folder.images : [
    { id: `${folder.id}-cover`, url: folder.coverImage, title: folder.title, caption: folder.description }
  ];

  const safeShowcaseIndex = Math.min(selectedShowcaseIndex, Math.max(0, images.length - 1));
  const activeShowcaseItem = images[safeShowcaseIndex] || images[0];

  const currentLightboxImage = selectedImageIndex !== null && images[selectedImageIndex] ? images[selectedImageIndex] : null;

  const handleFileUploadToFolder = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0 || !onAddMedia) return;

    setIsUploadingAdd(true);
    const newItems: PortfolioImage[] = [];
    const fileList = Array.from(files) as File[];
    let processed = 0;

    fileList.forEach((file) => {
      // Limit file size to 500MB per file
      if (file.size > 500 * 1024 * 1024) {
        alert(`File "${file.name}" exceeds 500MB size limit. Please choose a smaller file or add a URL link.`);
        processed++;
        if (processed === fileList.length) {
          if (newItems.length > 0) onAddMedia(folder.id, newItems);
          setIsUploadingAdd(false);
          setIsAddMediaOpen(false);
        }
        return;
      }

      const isVid = file.type.startsWith('video/') || /\.(mp4|webm|mov|m4v|ogg)$/i.test(file.name);
      const reader = new FileReader();

      reader.onerror = () => {
        processed++;
        if (processed === fileList.length) {
          if (newItems.length > 0) onAddMedia(folder.id, newItems);
          setIsUploadingAdd(false);
          setIsAddMediaOpen(false);
        }
      };

      reader.onload = async (event) => {
        if (event.target?.result) {
          const rawDataUrl = event.target.result as string;
          let mediaUrl = rawDataUrl;

          try {
            const resp = await fetch('/api/upload-media', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({ fileData: rawDataUrl, fileName: file.name }),
            });
            const data = await resp.json();
            if (data && data.success && data.url) {
              mediaUrl = data.url;
            }
          } catch (err) {
            console.warn('Server upload media fallback to data URL:', err);
          }

          newItems.push({
            id: `media-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`,
            url: mediaUrl,
            type: isVid ? 'video' : 'image',
            title: isVid ? `${folder.title} - Video #${images.length + newItems.length + 1}` : `${folder.title} - Photo #${images.length + newItems.length + 1}`,
            caption: `Added to ${folder.title}`,
          });
        }
        processed++;
        if (processed === fileList.length) {
          if (newItems.length > 0) onAddMedia(folder.id, newItems);
          setIsUploadingAdd(false);
          setIsAddMediaOpen(false);
        }
      };
      reader.readAsDataURL(file);
    });
  };

  const handleAddUrlToFolder = () => {
    if (!addUrlInput.trim() || !onAddMedia) return;
    const rawUrl = addUrlInput.trim();
    let isVid = isVideoUrl(rawUrl);
    if (addUrlType === 'image') isVid = false;
    if (addUrlType === 'video') isVid = true;

    const cleanedUrl = isVid ? rawUrl : cleanMediaUrl(rawUrl);

    onAddMedia(folder.id, [
      {
        id: `media-url-${Date.now()}`,
        url: cleanedUrl,
        type: isVid ? 'video' : 'image',
        title: isVid ? `${folder.title} - Video` : `${folder.title} - Photo`,
        caption: `Added to ${folder.title}`,
      },
    ]);
    setAddUrlInput('');
    setIsAddMediaOpen(false);
  };

  const handleRemovePicture = (imgId: string) => {
    if (onDeleteImage) {
      onDeleteImage(folder.id, imgId);
    }
    setDeletingImageId(null);
    if (images.length <= 1) {
      setSelectedImageIndex(null);
      setSelectedShowcaseIndex(0);
    } else {
      setSelectedShowcaseIndex((prev) => Math.max(0, prev - 1));
      if (selectedImageIndex !== null) {
        setSelectedImageIndex((prev) => (prev !== null && prev > 0 ? prev - 1 : 0));
      }
    }
  };

  const handleShareCategory = () => {
    const shareUrl = `${window.location.origin}#portfolio-folder-${folder.id}`;
    navigator.clipboard.writeText(shareUrl).then(() => {
      setCopiedShare(true);
      setTimeout(() => setCopiedShare(false), 3000);
    }).catch(() => {
      setCopiedShare(true);
      setTimeout(() => setCopiedShare(false), 3000);
    });
  };

  const handleNextImage = () => {
    if (selectedImageIndex === null) return;
    setSelectedImageIndex((selectedImageIndex + 1) % images.length);
  };

  const handlePrevImage = () => {
    if (selectedImageIndex === null) return;
    setSelectedImageIndex((selectedImageIndex - 1 + images.length) % images.length);
  };

  const handleDownloadImage = (imgUrl: string, title?: string) => {
    const link = document.createElement('a');
    link.href = imgUrl;
    link.download = `${title || 'portfolio-media'}.${isVideoUrl(imgUrl) ? 'mp4' : 'jpg'}`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const videoCount = images.filter((img) => isVideoUrl(img.url, img.type)).length;

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 overflow-y-auto animate-in fade-in duration-200">
      <div className="bg-white rounded-3xl border border-[#cfc4c5] shadow-2xl max-w-5xl w-full max-h-[92vh] overflow-y-auto relative flex flex-col my-auto">
        {/* Sticky Modal Header */}
        <div className="sticky top-0 z-30 bg-white/95 backdrop-blur-md px-6 py-4 border-b border-[#e2e2e2] flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-[#0058be] text-white flex items-center justify-center font-bold shadow-md shrink-0">
              <FolderOpen className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="bg-[#f3f4f6] text-[#0058be] text-[10px] font-bold px-2.5 py-0.5 rounded-full border border-blue-200 uppercase">
                  {folder.category}
                </span>
                <span className="text-xs text-gray-500 font-medium flex items-center gap-1">
                  {images.length} {images.length === 1 ? 'Item' : 'Items'}
                  {videoCount > 0 && (
                    <span className="text-amber-700 bg-amber-50 px-2 py-0.5 rounded-full font-bold text-[10px] border border-amber-200 flex items-center gap-1">
                      <Video className="w-3 h-3 text-amber-600" /> {videoCount} {videoCount === 1 ? 'Video' : 'Videos'}
                    </span>
                  )}
                </span>
              </div>
              <h2 className="font-manrope text-xl sm:text-2xl font-bold text-black line-clamp-1">
                {folder.title}
              </h2>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {/* Share Category Button */}
            <button
              type="button"
              onClick={handleShareCategory}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 shadow-sm ${
                copiedShare
                  ? 'bg-emerald-600 text-white'
                  : 'bg-gray-100 hover:bg-gray-200 text-gray-800 border border-gray-300'
              }`}
            >
              {copiedShare ? <Check className="w-4 h-4 text-white" /> : <Share2 className="w-4 h-4 text-[#0058be]" />}
              <span className="hidden sm:inline">{copiedShare ? 'Category Link Copied!' : 'Share Portfolio'}</span>
            </button>

            {/* Close Button */}
            <button
              type="button"
              onClick={onClose}
              className="p-2 text-gray-500 hover:text-black rounded-full hover:bg-gray-100 transition-all cursor-pointer"
            >
              <X className="w-6 h-6" />
            </button>
          </div>
        </div>

        {/* Modal Content Body */}
        <div className="p-6 sm:p-8 space-y-6 flex-1">
          {/* Category Description & Layout Switcher Controls */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-[#f9f9f9] p-4 rounded-2xl border border-[#cfc4c5]">
            <p className="text-xs sm:text-sm text-[#4c4546] leading-relaxed max-w-2xl">
              {folder.description}
            </p>

            {/* Layout Style Toggles (Grid First, Showcase Last) */}
            <div className="flex items-center gap-1 bg-white p-1 rounded-xl border border-gray-200 self-start md:self-auto shrink-0 shadow-xs">
              <button
                onClick={() => setActiveLayout('grid')}
                title="Grid Layout"
                className={`p-2 rounded-lg text-xs font-semibold flex items-center gap-1 transition-all cursor-pointer ${
                  activeLayout === 'grid' ? 'bg-[#000000] text-white shadow-xs' : 'text-gray-600 hover:bg-gray-100'
                }`}
              >
                <Grid className="w-3.5 h-3.5" />
                <span className="text-[11px] hidden sm:inline">Grid</span>
              </button>

              <button
                onClick={() => setActiveLayout('masonry')}
                title="Masonry View"
                className={`p-2 rounded-lg text-xs font-semibold flex items-center gap-1 transition-all cursor-pointer ${
                  activeLayout === 'masonry' ? 'bg-[#000000] text-white shadow-xs' : 'text-gray-600 hover:bg-gray-100'
                }`}
              >
                <Columns className="w-3.5 h-3.5" />
                <span className="text-[11px] hidden sm:inline">Masonry</span>
              </button>

              <button
                onClick={() => setActiveLayout('carousel')}
                title="Carousel View"
                className={`p-2 rounded-lg text-xs font-semibold flex items-center gap-1 transition-all cursor-pointer ${
                  activeLayout === 'carousel' ? 'bg-[#000000] text-white shadow-xs' : 'text-gray-600 hover:bg-gray-100'
                }`}
              >
                <LayoutGrid className="w-3.5 h-3.5" />
                <span className="text-[11px] hidden sm:inline">Carousel</span>
              </button>

              <button
                onClick={() => setActiveLayout('showcase')}
                title="Showcase View"
                className={`p-2 rounded-lg text-xs font-semibold flex items-center gap-1 transition-all cursor-pointer ${
                  activeLayout === 'showcase' ? 'bg-[#000000] text-white shadow-xs' : 'text-gray-600 hover:bg-gray-100'
                }`}
              >
                <Maximize2 className="w-3.5 h-3.5" />
                <span className="text-[11px] hidden sm:inline">Showcase</span>
              </button>
            </div>
          </div>

          {/* Share Category Banner Notification */}
          {copiedShare && (
            <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 px-4 py-2.5 rounded-xl text-xs font-bold flex items-center gap-2 animate-in fade-in">
              <Check className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>Shareable link copied to clipboard! Anyone opening this link will see all items in this category.</span>
            </div>
          )}

          {/* Layout Content Body or Empty State */}
          {images.length === 0 ? (
            <div className="bg-white rounded-3xl border border-gray-200 p-10 text-center max-w-md mx-auto my-6 shadow-sm">
              <FolderOpen className="w-12 h-12 text-gray-300 mx-auto mb-3" />
              <p className="font-bold text-lg text-black">No Items in this Folder</p>
              <p className="text-xs text-gray-500 mt-1 mb-6">There are currently no media items in this folder.</p>
              <div className="flex justify-center gap-3">
                <button
                  onClick={onClose}
                  className="bg-gray-200 hover:bg-gray-300 text-gray-800 px-5 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer"
                >
                  Close
                </button>
              </div>
            </div>
          ) : (
            <>
              {/* 1. SHOWCASE LAYOUT */}
              {activeLayout === 'showcase' && (
                <div className="space-y-4">
                  {/* Main Big Feature Display */}
                  <div className="relative min-h-[320px] max-h-[80vh] bg-neutral-950 rounded-3xl overflow-hidden shadow-xl border border-gray-800 group flex items-center justify-center p-3 sm:p-6">
                    {getYouTubeOrVimeoEmbedUrl(activeShowcaseItem?.url) ? (
                      <iframe
                        src={getYouTubeOrVimeoEmbedUrl(activeShowcaseItem?.url)!}
                        title={activeShowcaseItem?.title || folder.title}
                        className="w-full min-h-[360px] sm:min-h-[480px] rounded-xl shadow-md"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                      />
                    ) : isDirectVideoFile(activeShowcaseItem?.url) ? (
                      <video
                        src={activeShowcaseItem?.url}
                        controls
                        autoPlay
                        playsInline
                        className="max-h-[72vh] max-w-full w-auto h-auto object-contain rounded-xl shadow-md"
                      />
                    ) : (
                      <img
                        src={getDisplayImageUrl(activeShowcaseItem?.url)}
                        alt={activeShowcaseItem?.title || folder.title}
                        className="max-h-[72vh] max-w-full w-auto h-auto object-contain rounded-xl shadow-md transition-all duration-300 cursor-pointer"
                        onClick={() => setSelectedImageIndex(safeShowcaseIndex)}
                        referrerPolicy="no-referrer"
                        onError={(e) => handleImageLoadError(e, activeShowcaseItem?.url)}
                      />
                    )}

                    {/* Top Action Buttons (Fullscreen Eye) */}
                    <div className="absolute top-4 right-4 flex items-center gap-2 z-10">
                      <button
                        onClick={() => setSelectedImageIndex(safeShowcaseIndex)}
                        className="p-2.5 bg-black/80 hover:bg-black text-white rounded-full transition-all cursor-pointer opacity-90 hover:scale-110 shadow-lg border border-white/20"
                        title="Expand Fullscreen View"
                      >
                        <Eye className="w-5 h-5" />
                      </button>
                    </div>

                    <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/95 via-black/60 to-transparent p-4 sm:p-6 text-white flex flex-col sm:flex-row justify-between items-start sm:items-end gap-2 pointer-events-none z-10">
                      <div>
                        <h4 className="font-bold text-base sm:text-lg flex items-center gap-2">
                          {activeShowcaseItem?.title || folder.title}
                          {isVideoUrl(activeShowcaseItem?.url, activeShowcaseItem?.type) && (
                            <span className="bg-amber-500/90 text-black text-[10px] font-bold px-2 py-0.5 rounded-full flex items-center gap-1">
                              <Video className="w-3 h-3" /> VIDEO
                            </span>
                          )}
                        </h4>
                        {activeShowcaseItem?.caption && (
                          <p className="text-xs text-gray-300 mt-1">{activeShowcaseItem?.caption}</p>
                        )}
                      </div>
                      <span className="text-xs bg-white/20 backdrop-blur-md px-3 py-1 rounded-full font-bold shrink-0">
                        Item {safeShowcaseIndex + 1} of {images.length}
                      </span>
                    </div>
                  </div>

                  {/* Horizontal Thumbnail Selector */}
                  <div className="flex gap-3 overflow-x-auto pb-2 no-scrollbar">
                    {images.map((img, idx) => (
                      <button
                        key={img.id || idx}
                        onClick={() => setSelectedShowcaseIndex(idx)}
                        className={`relative w-24 h-24 rounded-2xl overflow-hidden shrink-0 border-2 transition-all cursor-pointer bg-neutral-900 flex items-center justify-center p-1 ${
                          safeShowcaseIndex === idx
                            ? 'border-[#0058be] scale-105 shadow-md'
                            : 'border-transparent opacity-70 hover:opacity-100'
                        }`}
                      >
                        {isDirectVideoFile(img.url) ? (
                          <div className="relative w-full h-full flex items-center justify-center">
                            <video src={img.url} className="max-h-full max-w-full object-contain" muted />
                            <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                              <Play className="w-5 h-5 text-white fill-white" />
                            </div>
                          </div>
                        ) : (
                          <div className="relative w-full h-full flex items-center justify-center">
                            <img
                              src={getDisplayImageUrl(img.url)}
                              alt={img.title || ''}
                              className="max-h-full max-w-full w-auto h-auto object-contain"
                              referrerPolicy="no-referrer"
                              onError={(e) => handleImageLoadError(e, img.url)}
                            />
                            {isVideoUrl(img.url, img.type) && (
                              <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
                                <Play className="w-5 h-5 text-white fill-white" />
                              </div>
                            )}
                          </div>
                        )}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* 2. GRID LAYOUT */}
              {activeLayout === 'grid' && (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {images.map((img, idx) => {
                    const isVid = isVideoUrl(img.url, img.type);
                    return (
                      <div
                        key={img.id || idx}
                        onClick={() => setSelectedImageIndex(idx)}
                        className="group relative rounded-2xl overflow-hidden bg-neutral-900 border border-gray-800 p-3 flex flex-col items-center justify-center hover:shadow-xl transition-all duration-300 cursor-pointer min-h-[280px]"
                      >
                        {isDirectVideoFile(img.url) ? (
                          <div className="relative w-full h-full flex items-center justify-center min-h-[240px]">
                            <video src={img.url} className="max-h-[380px] w-auto h-auto max-w-full object-contain rounded-lg" muted />
                            <div className="absolute inset-0 bg-black/30 group-hover:bg-black/50 transition-colors flex items-center justify-center rounded-lg">
                              <div className="w-12 h-12 rounded-full bg-[#0058be] text-white flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                                <Play className="w-6 h-6 fill-white ml-0.5" />
                              </div>
                            </div>
                          </div>
                        ) : (
                          <div className="relative w-full h-full flex items-center justify-center">
                            <img
                              src={getDisplayImageUrl(img.url)}
                              alt={img.title || ''}
                              className="max-h-[480px] w-auto h-auto max-w-full object-contain rounded-lg group-hover:scale-102 transition-transform duration-300"
                              referrerPolicy="no-referrer"
                              onError={(e) => handleImageLoadError(e, img.url)}
                            />
                            {isVid && (
                              <div className="absolute inset-0 bg-black/20 flex items-center justify-center pointer-events-none rounded-lg">
                                <div className="w-12 h-12 rounded-full bg-[#0058be] text-white flex items-center justify-center shadow-lg">
                                  <Play className="w-6 h-6 fill-white ml-0.5" />
                                </div>
                              </div>
                            )}
                          </div>
                        )}

                        <div className="absolute inset-0 bg-black/75 opacity-0 group-hover:opacity-100 transition-opacity p-4 flex flex-col justify-between text-white rounded-2xl">
                          <div className="flex justify-between items-center">
                            <span className="text-[10px] bg-white/20 px-2.5 py-0.5 rounded font-bold uppercase tracking-wider flex items-center gap-1">
                              {isVid ? <Video className="w-3 h-3 text-amber-300" /> : null}
                              {isVid ? 'Video File' : '100% Uncropped Ratio'}
                            </span>
                            <div className="flex items-center gap-1.5">
                              <span className="p-2 bg-white/20 rounded-full backdrop-blur-md">
                                <Eye className="w-4 h-4 text-white" />
                              </span>
                            </div>
                          </div>
                          <div>
                            <p className="font-bold text-sm leading-snug">{img.title || `Item #${idx + 1}`}</p>
                            {img.caption && <p className="text-xs text-gray-300 mt-1 line-clamp-2">{img.caption}</p>}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}

              {/* 3. MASONRY LAYOUT */}
              {activeLayout === 'masonry' && (
                <div className="columns-1 sm:columns-2 lg:columns-3 gap-4 space-y-4">
                  {images.map((img, idx) => {
                    const isVid = isVideoUrl(img.url, img.type);
                    return (
                      <div
                        key={img.id || idx}
                        onClick={() => setSelectedImageIndex(idx)}
                        className="break-inside-avoid relative rounded-2xl overflow-hidden bg-neutral-900 border border-gray-800 p-2 hover:shadow-xl transition-all duration-300 cursor-pointer group"
                      >
                        {isDirectVideoFile(img.url) ? (
                          <div className="relative w-full h-auto min-h-[180px] flex items-center justify-center bg-black rounded-xl overflow-hidden">
                            <video src={img.url} className="w-full h-auto object-contain rounded-xl" muted />
                            <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                              <div className="w-10 h-10 rounded-full bg-[#0058be] text-white flex items-center justify-center shadow-lg">
                                <Play className="w-5 h-5 fill-white ml-0.5" />
                              </div>
                            </div>
                          </div>
                        ) : (
                          <div className="relative w-full h-auto flex items-center justify-center overflow-hidden rounded-xl">
                            <img
                              src={getDisplayImageUrl(img.url)}
                              alt={img.title || ''}
                              className="w-full h-auto object-contain rounded-xl group-hover:scale-102 transition-transform duration-300"
                              referrerPolicy="no-referrer"
                              onError={(e) => handleImageLoadError(e, img.url)}
                            />
                            {isVid && (
                              <div className="absolute inset-0 bg-black/20 flex items-center justify-center pointer-events-none">
                                <div className="w-10 h-10 rounded-full bg-[#0058be] text-white flex items-center justify-center shadow-lg">
                                  <Play className="w-5 h-5 fill-white ml-0.5" />
                                </div>
                              </div>
                            )}
                          </div>
                        )}
                        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity p-4 flex flex-col justify-between text-white rounded-2xl">
                          <div className="flex justify-end">
                          </div>
                          <div>
                            <p className="font-bold text-sm flex items-center gap-1.5">
                              {isVid && <Video className="w-3.5 h-3.5 text-amber-300" />}
                              {img.title || `Item #${idx + 1}`}
                            </p>
                            {img.caption && <p className="text-xs text-gray-300 mt-1">{img.caption}</p>}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}

              {/* 4. CAROUSEL LAYOUT */}
              {activeLayout === 'carousel' && (
                <div className="relative bg-neutral-950 rounded-3xl overflow-hidden min-h-[350px] max-h-[80vh] shadow-2xl group flex items-center justify-center p-3 sm:p-6">
                  {getYouTubeOrVimeoEmbedUrl(images[selectedShowcaseIndex]?.url) ? (
                    <iframe
                      src={getYouTubeOrVimeoEmbedUrl(images[selectedShowcaseIndex]?.url)!}
                      title={images[selectedShowcaseIndex]?.title || folder.title}
                      className="w-full min-h-[360px] sm:min-h-[480px] rounded-xl shadow-md"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                    />
                  ) : isDirectVideoFile(images[selectedShowcaseIndex]?.url) ? (
                    <video
                      src={images[selectedShowcaseIndex]?.url}
                      controls
                      autoPlay
                      playsInline
                      className="max-h-[72vh] max-w-full w-auto h-auto object-contain rounded-xl shadow-md"
                    />
                  ) : (
                    <img
                      src={getDisplayImageUrl(images[selectedShowcaseIndex]?.url)}
                      alt={images[selectedShowcaseIndex]?.title || ''}
                      className="max-h-[72vh] max-w-full w-auto h-auto object-contain rounded-xl shadow-md cursor-pointer"
                      onClick={() => setSelectedImageIndex(selectedShowcaseIndex)}
                      referrerPolicy="no-referrer"
                      onError={(e) => handleImageLoadError(e, images[selectedShowcaseIndex]?.url)}
                    />
                  )}

                  {/* Prev / Next Arrows */}
                  <button
                    onClick={() =>
                      setSelectedShowcaseIndex((selectedShowcaseIndex - 1 + images.length) % images.length)
                    }
                    className="absolute left-4 top-1/2 -translate-y-1/2 p-3 rounded-full bg-black/70 hover:bg-black text-white transition-all cursor-pointer border border-white/20 shadow-lg z-10"
                  >
                    <ChevronLeft className="w-6 h-6" />
                  </button>
                  <button
                    onClick={() =>
                      setSelectedShowcaseIndex((selectedShowcaseIndex + 1) % images.length)
                    }
                    className="absolute right-4 top-1/2 -translate-y-1/2 p-3 rounded-full bg-black/70 hover:bg-black text-white transition-all cursor-pointer border border-white/20 shadow-lg z-10"
                  >
                    <ChevronRight className="w-6 h-6" />
                  </button>

                  {/* Caption Overlay */}
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black via-black/70 to-transparent p-4 sm:p-6 text-white flex justify-between items-end pointer-events-none z-10">
                    <div>
                      <p className="font-bold text-base flex items-center gap-2">
                        {images[selectedShowcaseIndex]?.title}
                        {isVideoUrl(images[selectedShowcaseIndex]?.url, images[selectedShowcaseIndex]?.type) && (
                          <span className="bg-amber-500 text-black text-[10px] font-bold px-2 py-0.5 rounded-full flex items-center gap-1">
                            <Video className="w-3 h-3" /> VIDEO
                          </span>
                        )}
                      </p>
                      <p className="text-xs text-gray-300 mt-1">{images[selectedShowcaseIndex]?.caption}</p>
                    </div>
                    <div className="flex gap-1.5 pointer-events-auto">
                      {images.map((_, i) => (
                        <span
                          key={i}
                          onClick={() => setSelectedShowcaseIndex(i)}
                          className={`w-2.5 h-2.5 rounded-full cursor-pointer transition-all ${
                            selectedShowcaseIndex === i ? 'bg-[#0058be] w-6' : 'bg-white/40'
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </>
          )}
        </div>

        {/* Modal Bottom CTA Footer */}
        <div className="p-6 border-t border-[#e2e2e2] bg-gray-50 flex flex-col sm:flex-row justify-between items-center gap-4">
          <div className="text-center sm:text-left">
            <p className="text-xs font-bold text-gray-900 uppercase tracking-wider">
              Want a custom portfolio system like this for your brand?
            </p>
            <p className="text-xs text-gray-500">Fast delivery with custom design & high performance.</p>
          </div>

          <div className="flex gap-3 w-full sm:w-auto">
            {onOpenConsultation && (
              <button
                onClick={() => {
                  onClose();
                  onOpenConsultation();
                }}
                className="flex-1 sm:flex-initial bg-[#0058be] hover:bg-blue-700 text-white px-6 py-3 rounded-xl font-bold text-xs uppercase tracking-wider transition-all shadow-sm cursor-pointer"
              >
                Get Custom Project Quote
              </button>
            )}
            <button
              onClick={onClose}
              className="px-5 py-3 border border-gray-300 rounded-xl text-xs font-bold text-gray-800 hover:bg-gray-200 transition-colors cursor-pointer"
            >
              Close
            </button>
          </div>
        </div>
      </div>

      {/* FULLSCREEN LIGHTBOX MEDIA VIEWER */}
      {currentLightboxImage && (
        <div className="fixed inset-0 z-60 bg-black/95 backdrop-blur-xl flex flex-col justify-between p-4 sm:p-8 animate-in fade-in duration-200">
          {/* Top Control Bar */}
          <div className="flex justify-between items-center text-white z-20">
            <div>
              <p className="font-bold text-sm flex items-center gap-2">
                {currentLightboxImage.title || folder.title}
                {isVideoUrl(currentLightboxImage.url, currentLightboxImage.type) && (
                  <span className="bg-amber-500 text-black text-[10px] font-bold px-2 py-0.5 rounded-full flex items-center gap-1">
                    <Video className="w-3 h-3" /> VIDEO
                  </span>
                )}
              </p>
              <p className="text-xs text-gray-400">
                Item {(selectedImageIndex || 0) + 1} of {images.length}
              </p>
            </div>

            <div className="flex items-center gap-2 sm:gap-3">

              {/* Download Button */}
              <button
                onClick={() =>
                  handleDownloadImage(currentLightboxImage.url, currentLightboxImage.title)
                }
                className="p-2.5 bg-white/10 hover:bg-white/20 border border-white/20 rounded-full text-white transition-all cursor-pointer flex items-center gap-1.5 text-xs font-bold"
                title="Download Item"
              >
                <Download className="w-4 h-4" />
                <span className="hidden sm:inline">Download</span>
              </button>

              <button
                onClick={() => {
                  setSelectedImageIndex(null);
                  setIsOriginalZoom(false);
                }}
                className="p-2.5 bg-white/10 hover:bg-white/20 rounded-full text-white transition-all cursor-pointer border border-white/20"
              >
                <X className="w-6 h-6" />
              </button>
            </div>
          </div>

          {/* Main Fullscreen Media Area */}
          <div className="relative flex-1 my-4 flex items-center justify-center overflow-hidden">
            {getYouTubeOrVimeoEmbedUrl(currentLightboxImage.url) ? (
              <iframe
                src={getYouTubeOrVimeoEmbedUrl(currentLightboxImage.url)!}
                title={currentLightboxImage.title || folder.title}
                className="w-full max-w-4xl h-[70vh] rounded-2xl shadow-2xl border border-gray-800"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            ) : isDirectVideoFile(currentLightboxImage.url) ? (
              <video
                src={currentLightboxImage.url}
                controls
                autoPlay
                playsInline
                className="max-h-[82vh] max-w-full w-auto h-auto rounded-2xl shadow-2xl border border-gray-800"
              />
            ) : (
              <img
                src={getDisplayImageUrl(currentLightboxImage.url)}
                alt={currentLightboxImage.title || ''}
                className={`transition-all duration-300 rounded-2xl shadow-2xl ${
                  isOriginalZoom
                    ? 'max-w-none max-h-none w-auto h-auto cursor-grab active:cursor-grabbing block ring-1 ring-white/20'
                    : 'max-h-[85vh] max-w-full w-auto h-auto object-contain'
                }`}
                referrerPolicy="no-referrer"
                onError={(e) => handleImageLoadError(e, currentLightboxImage.url)}
              />
            )}

            {/* Navigation Controls */}
            {images.length > 1 && (
              <>
                <button
                  onClick={handlePrevImage}
                  className="absolute left-2 sm:left-6 top-1/2 -translate-y-1/2 p-3.5 rounded-full bg-black/60 hover:bg-black text-white transition-all cursor-pointer border border-white/20 shadow-2xl z-10"
                >
                  <ChevronLeft className="w-7 h-7" />
                </button>
                <button
                  onClick={handleNextImage}
                  className="absolute right-2 sm:right-6 top-1/2 -translate-y-1/2 p-3.5 rounded-full bg-black/60 hover:bg-black text-white transition-all cursor-pointer border border-white/20 shadow-2xl z-10"
                >
                  <ChevronRight className="w-7 h-7" />
                </button>
              </>
            )}
          </div>

          {/* Bottom Caption Bar */}
          <div className="text-center text-white/80 text-xs sm:text-sm max-w-xl mx-auto z-20">
            {currentLightboxImage.caption && (
              <p className="bg-black/60 backdrop-blur-md px-4 py-2 rounded-xl border border-white/10">
                {currentLightboxImage.caption}
              </p>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
