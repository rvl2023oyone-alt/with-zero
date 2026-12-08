import React, { useState } from 'react';
import { X, Upload, Plus, Image as ImageIcon, Trash2, CheckCircle2, Sparkles, Video, Film, Play } from 'lucide-react';
import { PortfolioFolder, PortfolioImage } from '../types';
import { isVideoUrl, cleanMediaUrl, getDisplayImageUrl, handleImageLoadError } from '../utils/media';

interface UploadPortfolioModalProps {
  isOpen: boolean;
  onClose: () => void;
  onFolderCreated: (folder: PortfolioFolder) => void;
}

interface MediaItemInput {
  url: string;
  type: 'image' | 'video';
}

export const UploadPortfolioModal: React.FC<UploadPortfolioModalProps> = ({
  isOpen,
  onClose,
  onFolderCreated,
}) => {
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('UI/UX Design');
  const [description, setDescription] = useState('');
  const [driveUrl, setDriveUrl] = useState('');
  const [layoutStyle, setLayoutStyle] = useState<'grid' | 'masonry' | 'carousel' | 'showcase'>('grid');
  const [mediaItems, setMediaItems] = useState<MediaItemInput[]>([]);
  const [urlInput, setUrlInput] = useState('');
  const [urlTypeInput, setUrlTypeInput] = useState<'auto' | 'image' | 'video'>('auto');
  const [isUploading, setIsUploading] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  if (!isOpen) return null;

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    setIsUploading(true);
    setErrorMessage('');
    const newItems: MediaItemInput[] = [];
    const fileList = Array.from(files) as File[];
    let processed = 0;

    fileList.forEach((file) => {
      // Limit to 500MB per file
      if (file.size > 500 * 1024 * 1024) {
        setErrorMessage(`File "${file.name}" exceeds 500MB limit. Please upload a smaller file or use a media URL.`);
        processed++;
        if (processed === fileList.length) {
          if (newItems.length > 0) setMediaItems((prev) => [...prev, ...newItems]);
          setIsUploading(false);
        }
        return;
      }

      const isVid = file.type.startsWith('video/') || /\.(mp4|webm|mov|m4v|ogg)$/i.test(file.name);
      const reader = new FileReader();

      reader.onerror = () => {
        processed++;
        setErrorMessage(`Failed to read file "${file.name}". Please try another file.`);
        if (processed === fileList.length) {
          if (newItems.length > 0) setMediaItems((prev) => [...prev, ...newItems]);
          setIsUploading(false);
        }
      };

      reader.onload = async (event) => {
        if (event.target?.result) {
          const rawDataUrl = event.target.result as string;
          let mediaUrl = rawDataUrl;

          // Attempt to upload to server endpoint to get a permanent public static URL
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
            url: mediaUrl,
            type: isVid ? 'video' : 'image',
          });
        }
        processed++;
        if (processed === fileList.length) {
          setMediaItems((prev) => [...prev, ...newItems]);
          setIsUploading(false);
        }
      };
      reader.readAsDataURL(file);
    });
  };

  const handleAddUrl = () => {
    if (!urlInput.trim()) return;
    const rawUrl = urlInput.trim();
    let isVid = isVideoUrl(rawUrl);
    if (urlTypeInput === 'image') isVid = false;
    if (urlTypeInput === 'video') isVid = true;

    const cleanedUrl = isVid ? rawUrl : cleanMediaUrl(rawUrl);

    setMediaItems((prev) => [...prev, { url: cleanedUrl, type: isVid ? 'video' : 'image' }]);
    setUrlInput('');
    setErrorMessage('');
  };

  const handleRemoveMedia = (index: number) => {
    setMediaItems((prev) => prev.filter((_, i) => i !== index));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');
    if (!title.trim()) {
      setErrorMessage('Please enter a title for your portfolio folder.');
      return;
    }
    if (mediaItems.length === 0) {
      setErrorMessage('Please upload or add at least one picture or video to this portfolio folder.');
      return;
    }

    const newFolder: PortfolioFolder = {
      id: `custom-folder-${Date.now()}`,
      title: title.trim(),
      category: category.trim() || 'UI/UX Design',
      description: description.trim() || 'Uploaded portfolio showcase collection.',
      coverImage: mediaItems[0].url,
      layoutStyle,
      isCustom: true,
      driveUrl: driveUrl.trim() || undefined,
      createdAt: new Date().toISOString(),
      images: mediaItems.map((item, idx) => ({
        id: `media-${Date.now()}-${idx}`,
        url: item.url,
        type: item.type,
        title: item.type === 'video' ? `${title} - Video #${idx + 1}` : `${title} - Picture #${idx + 1}`,
        caption: `Uploaded ${item.type === 'video' ? 'video' : 'image'} ${idx + 1} for ${title}`,
      })),
    };

    onFolderCreated(newFolder);
    // Reset fields
    setTitle('');
    setDescription('');
    setDriveUrl('');
    setMediaItems([]);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto animate-in fade-in duration-200">
      <div className="bg-white rounded-3xl border border-[#cfc4c5] shadow-2xl max-w-2xl w-full overflow-hidden relative p-6 sm:p-8 my-8">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 text-gray-400 hover:text-black rounded-full hover:bg-gray-100 transition-all cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="mb-6">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#0058be] mb-1">
            <Sparkles className="w-4 h-4 text-[#0058be]" />
            <span>CREATE PORTFOLIO FOLDER</span>
          </div>
          <h3 className="font-manrope text-2xl font-bold text-black">
            Upload Portfolio Folder
          </h3>
          <p className="text-xs text-gray-600 mt-1">
            Add pictures, photos, or videos into a categorized portfolio folder with custom visual layouts.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-xs font-bold text-black uppercase tracking-wider mb-1.5">
              Folder Title *
            </label>
            <input
              type="text"
              required
              placeholder="e.g., Brand Visuals & Motion Showreel"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full px-4 py-3 rounded-xl border border-[#cfc4c5] text-sm focus:outline-none focus:ring-2 focus:ring-[#0058be] bg-[#f9f9f9]"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-black uppercase tracking-wider mb-1.5">
                Category
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-[#cfc4c5] text-sm focus:outline-none focus:ring-2 focus:ring-[#0058be] bg-[#f9f9f9]"
              >
                <option value="UI/UX Design">UI/UX Design</option>
                <option value="Graphics & Illustrations">Graphics & Illustrations</option>
                <option value="Brand Identity">Brand Identity</option>
                <option value="Social Media Handling">Social Media Handling</option>
                <option value="Sample Edits">Sample Edits</option>
                <option value="AI Designs">AI Designs</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-black uppercase tracking-wider mb-1.5">
                Visual Layout Style
              </label>
              <select
                value={layoutStyle}
                onChange={(e) => setLayoutStyle(e.target.value as any)}
                className="w-full px-4 py-3 rounded-xl border border-[#cfc4c5] text-sm focus:outline-none focus:ring-2 focus:ring-[#0058be] bg-[#f9f9f9]"
              >
                <option value="grid">Grid Layout (Clean Columns)</option>
                <option value="masonry">Masonry Gallery (Staggered Wall)</option>
                <option value="carousel">Carousel View (Interactive Slider)</option>
                <option value="showcase">Showcase View (Featured + Thumbnails)</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-black uppercase tracking-wider mb-1.5">
              Folder Description
            </label>
            <textarea
              rows={2}
              placeholder="Brief overview of the pictures or videos inside this folder..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full px-4 py-2.5 rounded-xl border border-[#cfc4c5] text-sm focus:outline-none focus:ring-2 focus:ring-[#0058be] bg-[#f9f9f9]"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-black uppercase tracking-wider mb-1.5 flex items-center justify-between">
              <span>Google Drive Link (Optional)</span>
              <span className="text-[10px] text-[#0058be] font-medium lowercase">Auto-opens on click</span>
            </label>
            <div className="relative">
              <input
                type="url"
                placeholder="https://drive.google.com/drive/folders/your-folder-id"
                value={driveUrl}
                onChange={(e) => setDriveUrl(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-[#cfc4c5] text-sm focus:outline-none focus:ring-2 focus:ring-[#0058be] bg-[#f9f9f9]"
              />
              <div className="absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none">
                <svg className="w-4 h-4" viewBox="0 0 87.3 78" fill="none">
                  <path d="M6.6 66.85l12.35-21.3h51.7l-12.35 21.3z" fill="#0066DA"/>
                  <path d="M43.65 2.85l25.85 44.8H17.8z" fill="#00AC47"/>
                  <path d="M17.8 47.65L5.45 26.35 18.7 3.4h24.95z" fill="#EA4335"/>
                  <path d="M43.65 2.85L56.9 25.8h23.8L67.35 3.4z" fill="#FFBA00"/>
                </svg>
              </div>
            </div>
          </div>

          {/* Media Upload Area */}
          <div>
            <label className="block text-xs font-bold text-black uppercase tracking-wider mb-1.5">
              Upload Pictures & Videos ({mediaItems.length} added) *
            </label>

            {/* Dropzone File Selector */}
            <div className="border-2 border-dashed border-[#cfc4c5] rounded-2xl p-6 text-center hover:border-[#0058be] transition-colors bg-[#f9f9f9] relative">
              <input
                type="file"
                multiple
                accept="image/*,video/*,video/mp4,video/webm,video/quicktime"
                onChange={handleFileUpload}
                className="absolute inset-0 opacity-0 w-full h-full cursor-pointer z-10"
              />
              <div className="flex justify-center items-center gap-2 mb-2 text-[#0058be]">
                <Upload className="w-7 h-7" />
                <Video className="w-7 h-7" />
              </div>
              <p className="text-sm font-bold text-black">
                {isUploading ? 'Uploading files...' : 'Click or Drag & Drop Pictures & Videos Here'}
              </p>
              <p className="text-xs text-gray-500 mt-1">
                Select PNG, JPG, WEBP photos or MP4, WEBM, MOV video files from your device
              </p>
            </div>

            {/* Or Paste URL */}
            <div className="mt-3 flex flex-col sm:flex-row gap-2">
              <input
                type="text"
                placeholder="Or paste photo or video URL (Google Drive photo, Unsplash, MP4, YouTube...)"
                value={urlInput}
                onChange={(e) => setUrlInput(e.target.value)}
                className="flex-1 px-3 py-2 rounded-xl border border-[#cfc4c5] text-xs focus:outline-none focus:ring-2 focus:ring-[#0058be] bg-white"
              />
              <select
                value={urlTypeInput}
                onChange={(e) => setUrlTypeInput(e.target.value as any)}
                className="px-2.5 py-2 rounded-xl border border-[#cfc4c5] text-xs font-bold bg-white focus:outline-none focus:ring-2 focus:ring-[#0058be]"
              >
                <option value="auto">Auto Detect</option>
                <option value="image">📷 Photo</option>
                <option value="video">🎬 Video</option>
              </select>
              <button
                type="button"
                onClick={handleAddUrl}
                className="px-4 py-2 bg-gray-900 text-white rounded-xl text-xs font-bold hover:bg-black transition-all cursor-pointer flex items-center justify-center gap-1 shrink-0"
              >
                <Plus className="w-3.5 h-3.5" /> Add URL
              </button>
            </div>

            {/* Preview Grid */}
            {mediaItems.length > 0 && (
              <div className="mt-4 grid grid-cols-3 sm:grid-cols-4 gap-3 max-h-48 overflow-y-auto p-2 bg-gray-50 rounded-2xl border border-gray-200">
                {mediaItems.map((item, index) => (
                  <div key={index} className="relative aspect-square rounded-xl overflow-hidden group border border-gray-300 bg-neutral-900 flex items-center justify-center p-1">
                    {item.type === 'video' || isVideoUrl(item.url) ? (
                      <div className="relative w-full h-full flex items-center justify-center">
                        <video src={item.url} className="max-h-full max-w-full object-contain" muted />
                        <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                          <Play className="w-6 h-6 text-white fill-white" />
                        </div>
                      </div>
                    ) : (
                      <img
                        src={getDisplayImageUrl(item.url)}
                        alt={`Uploaded ${index}`}
                        className="max-h-full max-w-full object-contain"
                        referrerPolicy="no-referrer"
                        onError={(e) => handleImageLoadError(e, item.url)}
                      />
                    )}

                    {/* Remove button */}
                    <button
                      type="button"
                      onClick={() => handleRemoveMedia(index)}
                      className="absolute top-1 right-1 p-1 bg-red-600 text-white rounded-full opacity-90 group-hover:opacity-100 transition-opacity hover:scale-110 cursor-pointer shadow-md z-10"
                    >
                      <Trash2 className="w-3 h-3" />
                    </button>

                    {/* Media Type Tag */}
                    <span className="absolute bottom-1 left-1 bg-black/80 text-white text-[9px] font-bold px-1.5 py-0.5 rounded flex items-center gap-0.5 z-10">
                      {item.type === 'video' || isVideoUrl(item.url) ? (
                        <>
                          <Video className="w-2.5 h-2.5 text-amber-400" /> Video
                        </>
                      ) : (
                        index === 0 ? 'Cover' : 'Photo'
                      )}
                    </span>
                  </div>
                ))}
              </div>
            )}
            {/* Error Message */}
            {errorMessage && (
              <div className="mt-3 bg-red-50 border border-red-200 text-red-700 text-xs font-bold px-4 py-3 rounded-xl">
                {errorMessage}
              </div>
            )}
          </div>

          <div className="pt-4 border-t border-[#e2e2e2] flex gap-3">
            <button
              type="submit"
              className="flex-1 bg-[#0058be] hover:bg-blue-700 text-white py-3.5 rounded-xl font-bold text-sm transition-all shadow-md cursor-pointer flex items-center justify-center gap-2"
            >
              <CheckCircle2 className="w-4 h-4" />
              <span>Create Portfolio Folder ({mediaItems.length} Items)</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-3.5 border border-[#cfc4c5] rounded-xl text-sm font-bold text-[#1b1b1b] hover:bg-[#f3f3f3] transition-colors cursor-pointer"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

