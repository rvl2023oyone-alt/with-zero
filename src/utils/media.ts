import React from 'react';

export function getGoogleDriveFileId(url?: string): string | null {
  if (!url) return null;
  const match = url.match(/(?:file\/d\/|id=|\/d\/|open\?id=)([a-zA-Z0-9_-]+)/);
  return match && match[1] ? match[1] : null;
}

export function getGoogleDriveThumbnailUrl(url?: string): string | null {
  const fileId = getGoogleDriveFileId(url);
  if (!fileId) return null;
  return `https://lh3.googleusercontent.com/d/${fileId}=s1600`;
}

export function isDirectVideoFile(url?: string): boolean {
  if (!url) return false;
  const lower = url.toLowerCase();
  return (
    lower.startsWith('data:video/') ||
    lower.startsWith('blob:') ||
    lower.includes('.mp4') ||
    lower.includes('.webm') ||
    lower.includes('.mov') ||
    lower.includes('.m4v') ||
    lower.includes('.ogg') ||
    lower.includes('testimonial-video')
  );
}

export function isEmbedVideoUrl(url?: string): boolean {
  if (!url) return false;
  const lower = url.toLowerCase();
  return (
    lower.includes('youtube.com/watch') ||
    lower.includes('youtube.com/shorts') ||
    lower.includes('youtu.be/') ||
    lower.includes('vimeo.com/') ||
    lower.includes('tiktok.com/')
  );
}

export function isVideoUrl(url?: string, explicitType?: 'image' | 'video'): boolean {
  if (explicitType === 'image') return false;
  if (explicitType === 'video') {
    if (url && (url.includes('drive.google.com') || url.includes('docs.google.com')) && !isDirectVideoFile(url) && !isEmbedVideoUrl(url)) {
      return false;
    }
    return true;
  }
  return isDirectVideoFile(url) || isEmbedVideoUrl(url);
}

export function cleanMediaUrl(url: string): string {
  if (!url) return '';
  const trimmed = url.trim();

  // Google Drive
  if (trimmed.includes('drive.google.com') || trimmed.includes('docs.google.com')) {
    const fileId = getGoogleDriveFileId(trimmed);
    if (fileId) {
      return `https://lh3.googleusercontent.com/d/${fileId}=s1600`;
    }
  }

  // Dropbox
  if (trimmed.includes('dropbox.com')) {
    return trimmed.replace('dl=0', 'raw=1').replace('www.dropbox.com', 'dl.dropboxusercontent.com');
  }

  // Imgur page link to direct image link
  if (trimmed.includes('imgur.com/') && !trimmed.includes('i.imgur.com')) {
    const match = trimmed.match(/imgur\.com\/([a-zA-Z0-9]+)/);
    if (match && match[1]) {
      return `https://i.imgur.com/${match[1]}.jpg`;
    }
  }

  return trimmed;
}

export function getDisplayImageUrl(url?: string): string {
  if (!url) return 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800&auto=format&fit=crop&q=80';
  return cleanMediaUrl(url);
}

export function handleImageLoadError(e: React.SyntheticEvent<HTMLImageElement, Event>, originalUrl?: string) {
  const target = e.currentTarget;
  const fileId = getGoogleDriveFileId(originalUrl || target.src);

  if (fileId) {
    if (target.src.includes('lh3.googleusercontent.com')) {
      // Try drive direct export link
      target.src = `https://drive.google.com/uc?export=view&id=${fileId}`;
      return;
    }
    if (target.src.includes('drive.google.com/uc')) {
      // Try thumbnail API
      target.src = `https://drive.google.com/thumbnail?id=${fileId}&sz=w1200`;
      return;
    }
  }

  // Final fallback image
  target.src = 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800&auto=format&fit=crop&q=80';
}

export function getYouTubeOrVimeoEmbedUrl(url?: string): string | null {
  if (!url) return null;
  
  // Google Drive
  if (url.includes('drive.google.com') || url.includes('docs.google.com')) {
    const fileId = getGoogleDriveFileId(url);
    if (fileId) {
      return `https://drive.google.com/file/d/${fileId}/preview`;
    }
  }

  // YouTube
  if (url.includes('youtube.com/watch') || url.includes('youtu.be/') || url.includes('youtube.com/shorts/')) {
    const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|shorts\/|watch\?v=|\&v=)([^#\&\?]*).*/;
    const match = url.match(regExp);
    if (match && match[2] && match[2].length === 11) {
      return `https://www.youtube.com/embed/${match[2]}?autoplay=1&rel=0`;
    }
  }

  // Vimeo
  if (url.includes('vimeo.com/')) {
    const regExp = /vimeo\.com\/(?:channels\/(?:\w+\/)?|groups\/([^\/]*)\/videos\/|album\/(\d+)\/video\/|video\/|)(\d+)/;
    const match = url.match(regExp);
    if (match && match[3]) {
      return `https://player.vimeo.com/video/${match[3]}?autoplay=1`;
    }
  }

  return null;
}

