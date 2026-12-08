import React, { useState, useEffect, useRef } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { FlexibleOptions } from './components/FlexibleOptions';
import { MidBanner } from './components/MidBanner';
import { SocialPresence } from './components/SocialPresence';
import { Portfolio } from './components/Portfolio';
import { Marquee } from './components/Marquee';
import { Testimonials } from './components/Testimonials';
import { PricingSection } from './components/PricingSection';
import { ContactSection } from './components/ContactSection';
import { FAQSection } from './components/FAQSection';
import { Footer } from './components/Footer';
import { WhatsAppFAB } from './components/WhatsAppFAB';
import {
  ReelModal,
  ProjectModal,
  OptionModal
} from './components/Modals';
import { PortfolioFolderModal } from './components/PortfolioFolderModal';
import { UploadPortfolioModal } from './components/UploadPortfolioModal';
import { PrivacyPolicyModal } from './components/PrivacyPolicyModal';
import { Project, Testimonial, SocialReel, PortfolioFolder, PortfolioImage } from './types';
import { DEFAULT_PORTFOLIO_FOLDERS } from './data';
import { saveFoldersToIndexedDB, loadFoldersFromIndexedDB, safeSaveToLocalStorage } from './utils/storage';

export function App() {
  // Modal & Portfolio States
  const [initialScope, setInitialScope] = useState('');
  const [selectedReel, setSelectedReel] = useState<SocialReel | null>(null);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [selectedOption, setSelectedOption] = useState<'custom' | 'prebuilt' | null>(null);
  const [isPrivacyOpen, setIsPrivacyOpen] = useState(false);

  // Legacy demo folder IDs that must be completely removed and suppressed
  const BANNED_FOLDER_IDS = new Set([
    'custom-folder-ai-designs-01',
    'protirodh-graphics-folder',
    'custom-folder-1785119631031',
    'custom-folder-1785119804098',
    'custom-folder-1785120036859',
    'custom-folder-1785120271571',
    'lal-sweets-folder',
    'kirtilals-folder',
    'tradescribe-folder',
    'social-branding-folder',
    'sample-video-edit-3zero'
  ]);

  // Deleted Folder IDs State to persist user folder deletions
  const [deletedFolderIds, setDeletedFolderIds] = useState<Set<string>>(() => {
    try {
      const raw = localStorage.getItem('deleted_folder_ids');
      return new Set(raw ? JSON.parse(raw) : []);
    } catch (e) {
      return new Set();
    }
  });

  const getLatestDeletedSet = (): Set<string> => {
    try {
      const raw = localStorage.getItem('deleted_folder_ids');
      if (raw) return new Set(JSON.parse(raw));
    } catch (e) {}
    return deletedFolderIds;
  };

  const isAllowedFolder = (folder: PortfolioFolder, customDeletedSet?: Set<string>): boolean => {
    if (!folder || !folder.id) return false;
    const currentDeleted = customDeletedSet || getLatestDeletedSet();
    if (currentDeleted.has(folder.id)) return false;
    if (BANNED_FOLDER_IDS.has(folder.id)) return false;
    if (
      folder.id.startsWith('lal-') ||
      folder.id.startsWith('kirtilals-') ||
      folder.id.startsWith('tradescribe-') ||
      folder.id.startsWith('social-')
    ) {
      return false;
    }
    return true;
  };

  const mergeFoldersList = (customDeletedSet?: Set<string>, ...folderSources: PortfolioFolder[][]): PortfolioFolder[] => {
    const activeDeletedSet = customDeletedSet || getLatestDeletedSet();
    const folderMap = new Map<string, PortfolioFolder>();

    // Seed with DEFAULT_PORTFOLIO_FOLDERS
    DEFAULT_PORTFOLIO_FOLDERS.filter((df) => isAllowedFolder(df, activeDeletedSet)).forEach((df) => {
      folderMap.set(df.id, df);
    });

    folderSources.forEach((source) => {
      if (!Array.isArray(source)) return;
      source.filter((f) => isAllowedFolder(f, activeDeletedSet)).forEach((f) => {
        const normalizeTitle = (str?: string) => {
          if (!str) return str;
          return str
            .replace(/Websitw Landing Page/gi, 'Website Landing Page')
            .replace(/Website Landing Design/gi, 'Website Landing Page')
            .replace(/Websitw/gi, 'Website');
        };

        const normalizeCategory = (cat?: string, folderTitle?: string) => {
          const lowerTitle = (folderTitle || '').toLowerCase();
          const lowerCat = (cat || '').toLowerCase();
          if (
            lowerTitle.includes('ai image') ||
            lowerTitle.includes('ai design') ||
            lowerCat.includes('ai image') ||
            lowerCat.includes('ai design')
          ) {
            return 'AI Designs';
          }
          return cat || 'UI/UX Design';
        };

        let title = normalizeTitle(f.title);
        const cleanedImages = (f.images || []).map((img) => ({
          ...img,
          title: normalizeTitle(img.title),
          caption: normalizeTitle(img.caption),
        }));

        const defaultMatch = DEFAULT_PORTFOLIO_FOLDERS.find((df) => df.id === f.id);
        if (defaultMatch) {
          const mergedImages = [...defaultMatch.images];
          cleanedImages.forEach((img) => {
            if (!mergedImages.some((m) => m.id === img.id || m.url === img.url)) {
              mergedImages.push(img);
            }
          });
          folderMap.set(f.id, {
            ...f,
            title: defaultMatch.title,
            category: defaultMatch.category,
            coverImage: defaultMatch.coverImage || f.coverImage,
            images: mergedImages
          });
        } else {
          const existing = folderMap.get(f.id);
          if (existing) {
            const mergedImages = [...existing.images];
            cleanedImages.forEach((img) => {
              if (!mergedImages.some((m) => m.id === img.id || m.url === img.url)) {
                mergedImages.push(img);
              }
            });
            folderMap.set(f.id, {
              ...existing,
              ...f,
              title,
              images: mergedImages
            });
          } else {
            folderMap.set(f.id, { ...f, title, images: cleanedImages });
          }
        }
      });
    });

    const result = Array.from(folderMap.values()).map((folder) => {
      const lowerTitle = (folder.title || '').toLowerCase();
      const lowerCat = (folder.category || '').toLowerCase();
      let category = folder.category;
      if (
        lowerTitle.includes('ai image') ||
        lowerTitle.includes('ai design') ||
        lowerCat.includes('ai image') ||
        lowerCat.includes('ai design')
      ) {
        category = 'AI Designs';
      }
      return { ...folder, category };
    });

    // Keep AI Designs folder(s) at the front
    result.sort((a, b) => {
      const aIsAI = a.id === 'custom-folder-ai-designs-01' || a.category === 'AI Designs';
      const bIsAI = b.id === 'custom-folder-ai-designs-01' || b.category === 'AI Designs';
      if (aIsAI && !bIsAI) return -1;
      if (!aIsAI && bIsAI) return 1;
      return 0;
    });

    return result;
  };

  // Portfolio Folders State (unified for both default and custom folders with bulletproof persistence)
  const [selectedFolder, setSelectedFolder] = useState<PortfolioFolder | null>(null);
  const [isUploadModalOpen, setIsUploadModalOpen] = useState(false);
  const [portfolioFolders, setPortfolioFolders] = useState<PortfolioFolder[]>(() => {
    let initialDeleted = new Set<string>();
    try {
      const raw = localStorage.getItem('deleted_folder_ids');
      if (raw) initialDeleted = new Set(JSON.parse(raw));
    } catch (e) {}

    const keysToTry = [
      'with_zero_portfolio_folders_v4',
      'with_zero_portfolio_folders_v3',
      'with_zero_portfolio_folders_v2',
      'with_zero_portfolio_folders',
      'portfolio_folders',
      'custom_portfolio_folders',
      'user_portfolio_folders',
    ];

    const allSaved: PortfolioFolder[] = [];
    keysToTry.forEach((key) => {
      try {
        const raw = localStorage.getItem(key);
        if (raw) {
          const parsed = JSON.parse(raw);
          if (Array.isArray(parsed)) {
            parsed.forEach((f) => {
              if (f && f.id && isAllowedFolder(f, initialDeleted) && !allSaved.some((x) => x.id === f.id)) {
                allSaved.push(f);
              }
            });
          }
        }
      } catch (e) {
        console.error(`Error reading ${key} from localStorage:`, e);
      }
    });

    return mergeFoldersList(initialDeleted, allSaved);
  });

  // Track whether initial hydration from server / IndexedDB is complete
  const isHydratedRef = useRef<boolean>(false);

  // Asynchronously hydrate from IndexedDB AND backend server on mount
  useEffect(() => {
    // Load from IndexedDB
    loadFoldersFromIndexedDB().then((dbFolders) => {
      setPortfolioFolders((prev) => mergeFoldersList(undefined, dbFolders || [], prev));
    });

    // Fetch public server-synced folders
    fetch('/api/custom-folders')
      .then((res) => res.json())
      .then((data) => {
        if (data && data.success && Array.isArray(data.folders) && data.folders.length > 0) {
          const validFolders = data.folders.filter((f: PortfolioFolder) => isAllowedFolder(f));
          setPortfolioFolders((prev) => mergeFoldersList(undefined, validFolders, prev));
        }
      })
      .catch((err) => console.error('Failed to fetch public custom folders:', err))
      .finally(() => {
        isHydratedRef.current = true;
      });
  }, []);

  // Listen for hash changes to support deep links (e.g. #portfolio-folder-ID)
  useEffect(() => {
    const handleHashCheck = () => {
      const hash = window.location.hash;
      if (hash && hash.includes('portfolio-folder-')) {
        const folderId = hash.replace('#portfolio-folder-', '').trim();
        const found = portfolioFolders.find((f) => f.id === folderId);
        if (found) {
          setSelectedFolder(found);
        }
      }
    };

    handleHashCheck();
    window.addEventListener('hashchange', handleHashCheck);
    return () => window.removeEventListener('hashchange', handleHashCheck);
  }, [portfolioFolders]);

  // Keep active selectedFolder in sync with updated portfolioFolders state
  useEffect(() => {
    if (selectedFolder) {
      const updated = portfolioFolders.find((f) => f.id === selectedFolder.id);
      if (updated && (updated !== selectedFolder || selectedFolder.title !== updated.title)) {
        setSelectedFolder(updated);
      }
    }
  }, [portfolioFolders]);

  // Sync hash with selectedFolder state
  useEffect(() => {
    if (selectedFolder) {
      if (window.location.hash !== `#portfolio-folder-${selectedFolder.id}`) {
        window.history.replaceState(null, '', `#portfolio-folder-${selectedFolder.id}`);
      }
    } else if (window.location.hash.includes('portfolio-folder-')) {
      window.history.replaceState(null, '', window.location.pathname + window.location.search);
    }
  }, [selectedFolder]);

  // Save portfolio folders to IndexedDB, localStorage AND server backend API
  useEffect(() => {
    const cleanFolders = portfolioFolders.filter((f) => isAllowedFolder(f));

    // 1. Save to IndexedDB (handles unlimited base64 images/videos)
    saveFoldersToIndexedDB(cleanFolders);

    // 2. Safe save to localStorage across key aliases
    safeSaveToLocalStorage('with_zero_portfolio_folders_v4', cleanFolders);
    safeSaveToLocalStorage('with_zero_portfolio_folders_v3', cleanFolders);
    safeSaveToLocalStorage('portfolio_folders', cleanFolders);

    // 3. Sync custom folders to server endpoint so all public visitors see them (only after initial hydration complete)
    if (isHydratedRef.current) {
      fetch('/api/custom-folders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ folders: cleanFolders })
      }).catch((err) => console.error('Error syncing custom folders to server:', err));
    }
  }, [portfolioFolders]);

  const handleFolderCreated = (newFolder: PortfolioFolder) => {
    setPortfolioFolders((prev) => [newFolder, ...prev]);
    setSelectedFolder(newFolder); // Automatically open the newly created portfolio folder!
  };

  const handleDeleteFolder = (folderId: string) => {
    const updatedDeletedSet = new Set(deletedFolderIds);
    updatedDeletedSet.add(folderId);
    setDeletedFolderIds(updatedDeletedSet);

    try {
      localStorage.setItem('deleted_folder_ids', JSON.stringify(Array.from(updatedDeletedSet)));
    } catch (e) {
      console.error('Failed to update deleted_folder_ids:', e);
    }

    const nextFolders = portfolioFolders.filter((f) => f.id !== folderId && !updatedDeletedSet.has(f.id));
    setPortfolioFolders(nextFolders);

    if (selectedFolder?.id === folderId) {
      setSelectedFolder(null);
    }

    saveFoldersToIndexedDB(nextFolders);
    safeSaveToLocalStorage('with_zero_portfolio_folders_v4', nextFolders);
    safeSaveToLocalStorage('portfolio_folders', nextFolders);

    fetch('/api/custom-folders', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ folders: nextFolders })
    }).catch((err) => console.error('Error updating server on delete:', err));
  };

  const handleDeleteImage = (folderId: string, imageId: string) => {
    setPortfolioFolders((prev) =>
      prev.map((f) => {
        if (f.id === folderId) {
          const filteredImages = (f.images || []).filter((img) => img.id !== imageId);
          return {
            ...f,
            images: filteredImages,
            coverImage: filteredImages.length > 0 ? filteredImages[0].url : f.coverImage
          };
        }
        return f;
      })
    );

    if (selectedFolder && selectedFolder.id === folderId) {
      setSelectedFolder((prev) => {
        if (!prev) return null;
        const filteredImages = (prev.images || []).filter((img) => img.id !== imageId);
        return {
          ...prev,
          images: filteredImages,
          coverImage: filteredImages.length > 0 ? filteredImages[0].url : prev.coverImage
        };
      });
    }
  };

  const handleAddMedia = (folderId: string, newMediaItems: PortfolioImage[]) => {
    setPortfolioFolders((prev) =>
      prev.map((f) => {
        if (f.id === folderId) {
          const currentImages = f.images || [
            { id: `${f.id}-cover`, url: f.coverImage, title: f.title, caption: f.description }
          ];
          const updatedImages = [...currentImages, ...newMediaItems];
          return {
            ...f,
            images: updatedImages,
            coverImage: updatedImages[0]?.url || f.coverImage,
          };
        }
        return f;
      })
    );

    if (selectedFolder && selectedFolder.id === folderId) {
      setSelectedFolder((prev) => {
        if (!prev) return null;
        const currentImages = prev.images || [
          { id: `${prev.id}-cover`, url: prev.coverImage, title: prev.title, caption: prev.description }
        ];
        const updatedImages = [...currentImages, ...newMediaItems];
        return {
          ...prev,
          images: updatedImages,
          coverImage: updatedImages[0]?.url || prev.coverImage,
        };
      });
    }
  };

  const scrollToPortfolio = () => {
    const el = document.getElementById('portfolio');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const scrollToContact = (scopeText?: string) => {
    if (scopeText) {
      setInitialScope(scopeText);
    }
    const el = document.getElementById('contact-us');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const scrollToEstimator = () => {
    const el = document.getElementById('pricing');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    } else {
      scrollToContact();
    }
  };

  return (
    <div className="min-h-screen bg-[#f9f9f9] text-[#1b1b1b] flex flex-col font-inter selection:bg-[#d8e2ff] selection:text-[#001a42] relative">
      {/* Top Navbar */}
      <Navbar
        onOpenExploreModal={scrollToPortfolio}
        onOpenEstimator={scrollToEstimator}
        onOpenUploadModal={() => setIsUploadModalOpen(true)}
      />

      {/* Main Content Sections */}
      <main className="flex-1">
        {/* 1. Hero Section */}
        <Hero
          onOpenExploreModal={scrollToPortfolio}
          onOpenEstimator={scrollToEstimator}
        />

        {/* 2. Flexible Options (Custom Dev vs SaaS Prebuilt) */}
        <FlexibleOptions
          onSelectOption={(option) => setSelectedOption(option)}
        />

        {/* 3. Mid Banner CTA */}
        <MidBanner
          onOpenExploreModal={() => scrollToContact()}
        />

        {/* 4. Social Presence & Video Reels */}
        <SocialPresence />

        {/* 5. Portfolio Section (Interactive Portfolio Folders) */}
        <Portfolio
          onSelectFolder={(folder) => setSelectedFolder(folder)}
          onOpenUploadModal={() => setIsUploadModalOpen(true)}
          onDeleteFolder={handleDeleteFolder}
          folders={portfolioFolders}
        />

        {/* 6. Continuous Marquee Banner */}
        <Marquee />

        {/* 7. Client Testimonials */}
        <Testimonials
          onSelectTestimonial={(testimonial) => {
            setSelectedReel({
              id: testimonial.id,
              title: `${testimonial.name} (${testimonial.company}) Video Testimonial`,
              image: testimonial.image,
              views: '12.4K Views'
            });
          }}
        />

        {/* 8. Transparent Pricing Accordion */}
        <PricingSection
          onOpenCustomQuote={(scope) => scrollToContact(scope || 'Custom Quote Request')}
        />

        {/* 10. Contact Us Page / Section */}
        <ContactSection initialScope={initialScope} />

        {/* 11. Frequently Asked Questions */}
        <FAQSection />
      </main>

      {/* Footer */}
      <Footer
        onOpenExploreModal={() => scrollToContact()}
        onOpenEstimator={scrollToEstimator}
        onOpenPrivacyPolicy={() => setIsPrivacyOpen(true)}
      />

      {/* Interactive Modals */}
      <PrivacyPolicyModal
        isOpen={isPrivacyOpen}
        onClose={() => setIsPrivacyOpen(false)}
      />
      <PortfolioFolderModal
        folder={selectedFolder}
        onClose={() => setSelectedFolder(null)}
        onOpenConsultation={() => {
          scrollToContact(selectedFolder ? `Inquiry regarding portfolio folder: ${selectedFolder.title}` : '');
        }}
        onOpenUploadModal={() => setIsUploadModalOpen(true)}
        onDeleteFolder={handleDeleteFolder}
        onDeleteImage={handleDeleteImage}
      />

      <UploadPortfolioModal
        isOpen={isUploadModalOpen}
        onClose={() => setIsUploadModalOpen(false)}
        onFolderCreated={handleFolderCreated}
      />

      <ReelModal
        reel={selectedReel}
        onClose={() => setSelectedReel(null)}
      />

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onOpenConsultation={() => {
          scrollToContact(selectedProject ? `Inquiry regarding ${selectedProject.title}` : '');
        }}
      />

      <OptionModal
        optionType={selectedOption}
        onClose={() => setSelectedOption(null)}
        onOpenConsultation={() => {
          scrollToContact(selectedOption === 'prebuilt' ? 'Brand Identity Package @ ₹50,000 / $600' : 'Custom Visual Design Scope');
        }}
      />

      {/* Floating WhatsApp Action Button */}
      <WhatsAppFAB />
    </div>
  );
}

export default App;

