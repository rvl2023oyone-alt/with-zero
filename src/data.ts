import { Project, TeamMember, Testimonial, SocialReel, FAQItem, PortfolioFolder } from './types';

export const DEFAULT_PORTFOLIO_FOLDERS: PortfolioFolder[] = [
  {
    id: 'custom-folder-1785495383124',
    title: 'AI Images & Designs (1)',
    category: 'AI Designs',
    description: 'Uploaded portfolio showcase collection.',
    coverImage: 'https://lh3.googleusercontent.com/d/1eksyUR-MSx8x4JI2olng_ctlmYWqSd7C=s1600',
    layoutStyle: 'showcase',
    isCustom: true,
    createdAt: '2026-07-31T10:56:23.124Z',
    images: [
      {
        id: 'media-1785495383125-0',
        url: 'https://lh3.googleusercontent.com/d/1eksyUR-MSx8x4JI2olng_ctlmYWqSd7C=s1600',
        type: 'image',
        title: 'AI Images & Designs (1) - Picture #1',
        caption: 'Uploaded image 1 for AI Images & Designs (1)'
      },
      {
        id: 'media-1785495383125-1',
        url: 'https://lh3.googleusercontent.com/d/10LZy_mfJ3DmUvqnYQvKDVkZxVEkQUz4t=s1600',
        type: 'image',
        title: 'AI Images & Designs (1) - Picture #2',
        caption: 'Uploaded image 2 for AI Images & Designs (1)'
      },
      {
        id: 'media-1785495383125-2',
        url: 'https://lh3.googleusercontent.com/d/1W0qBqJEjzA-9RaEriW0OOpQ5TPgozeyR=s1600',
        type: 'image',
        title: 'AI Images & Designs (1) - Picture #3',
        caption: 'Uploaded image 3 for AI Images & Designs (1)'
      },
      {
        id: 'media-1785495383125-3',
        url: 'https://lh3.googleusercontent.com/d/1qK-5T7y2D7WzCp9Wx1n-cymPhIpExJTa=s1600',
        type: 'image',
        title: 'AI Images & Designs (1) - Picture #4',
        caption: 'Uploaded image 4 for AI Images & Designs (1)'
      },
      {
        id: 'media-1785495383125-4',
        url: 'https://lh3.googleusercontent.com/d/14P1cRBCpuo9Su0UqR9wpWb6ny1C2rDhW=s1600',
        type: 'image',
        title: 'AI Images & Designs (1) - Picture #5',
        caption: 'Uploaded image 5 for AI Images & Designs (1)'
      },
      {
        id: 'media-1785495383125-5',
        url: 'https://lh3.googleusercontent.com/d/1Dcrb7l9mBdCKQGKUsPQqILwifT399bpb=s1600',
        type: 'image',
        title: 'AI Images & Designs (1) - Picture #6',
        caption: 'Uploaded image 6 for AI Images & Designs (1)'
      },
      {
        id: 'media-1785495383125-6',
        url: 'https://lh3.googleusercontent.com/d/1FLIJQCaMmX0eSrhkPDwNjauRvHv7urwE=s1600',
        type: 'image',
        title: 'AI Images & Designs (1) - Picture #7',
        caption: 'Uploaded image 7 for AI Images & Designs (1)'
      },
      {
        id: 'media-1785495383125-7',
        url: 'https://lh3.googleusercontent.com/d/11lU8ftcyhEHptNQaT_6LmwMxjkoY9Ybd=s1600',
        type: 'image',
        title: 'AI Images & Designs (1) - Picture #8',
        caption: 'Uploaded image 8 for AI Images & Designs (1)'
      }
    ]
  },
  {
    id: 'custom-folder-1785500319503',
    title: 'AI Images & Designs 2',
    category: 'AI Designs',
    description: 'Uploaded portfolio showcase collection.',
    coverImage: 'https://lh3.googleusercontent.com/d/17fHkP9GpbmuV2GBqKMDafLVln3epvZYl=s1600',
    layoutStyle: 'grid',
    isCustom: true,
    createdAt: '2026-07-31T12:18:39.503Z',
    images: [
      {
        id: 'media-1785500319504-0',
        url: 'https://lh3.googleusercontent.com/d/17fHkP9GpbmuV2GBqKMDafLVln3epvZYl=s1600',
        type: 'image',
        title: 'AI Images & Designs 2 - Picture #1',
        caption: 'Uploaded image 1 for AI Images & Designs 2'
      },
      {
        id: 'media-1785500319504-1',
        url: 'https://lh3.googleusercontent.com/d/1tkeItI-z7rDu0cpyTEag-vj-H_Xo3U2m=s1600',
        type: 'image',
        title: 'AI Images & Designs 2 - Picture #2',
        caption: 'Uploaded image 2 for AI Images & Designs 2'
      },
      {
        id: 'media-1785500319504-2',
        url: 'https://lh3.googleusercontent.com/d/1J0oTg4qI2ZsL1lRm9Mw-t7gJdrgFmASV=s1600',
        type: 'image',
        title: 'AI Images & Designs 2 - Picture #3',
        caption: 'Uploaded image 3 for AI Images & Designs 2'
      },
      {
        id: 'media-1785500319504-3',
        url: 'https://lh3.googleusercontent.com/d/1WpmtJBP3eF35mi40DKiTsw1FldJWTsj_=s1600',
        type: 'image',
        title: 'AI Images & Designs 2 - Picture #4',
        caption: 'Uploaded image 4 for AI Images & Designs 2'
      },
      {
        id: 'media-1785500319504-4',
        url: 'https://lh3.googleusercontent.com/d/1Ov7jUOOeLGmCujT0fUFiuGgivuPMnvQc=s1600',
        type: 'image',
        title: 'AI Images & Designs 2 - Picture #5',
        caption: 'Uploaded image 5 for AI Images & Designs 2'
      },
      {
        id: 'media-1785500319504-5',
        url: 'https://lh3.googleusercontent.com/d/1IRgBAT7jbetYAUMGwAiIUaVUkm55G2qi=s1600',
        type: 'image',
        title: 'AI Images & Designs 2 - Picture #6',
        caption: 'Uploaded image 6 for AI Images & Designs 2'
      },
      {
        id: 'media-1785500319504-6',
        url: 'https://lh3.googleusercontent.com/d/1XY4hKuRpSwY8_9mId2m2CQ9WUnhOe4G3=s1600',
        type: 'image',
        title: 'AI Images & Designs 2 - Picture #7',
        caption: 'Uploaded image 7 for AI Images & Designs 2'
      },
      {
        id: 'media-1785500319504-7',
        url: 'https://lh3.googleusercontent.com/d/1hJKDtDKvIo1Egtev4_QKeHMv4PHRWuCT=s1600',
        type: 'image',
        title: 'AI Images & Designs 2 - Picture #8',
        caption: 'Uploaded image 8 for AI Images & Designs 2'
      }
    ]
  },
  {
    id: 'custom-folder-1785372859685',
    title: 'Banners & Festoons',
    category: 'Graphics & Illustrations',
    description: 'Uploaded portfolio showcase collection.',
    coverImage: 'https://lh3.googleusercontent.com/d/1H_KIkSfB2EULXNw_d2GnFllAKBOoZdWJ=s1600',
    layoutStyle: 'showcase',
    images: [
      {
        id: 'media-1785372859685-0',
        url: 'https://lh3.googleusercontent.com/d/1H_KIkSfB2EULXNw_d2GnFllAKBOoZdWJ=s1600',
        type: 'image',
        title: 'Banners & Festoons - Picture #1',
        caption: 'Uploaded image 1 for Banners & Festoons'
      },
      {
        id: 'media-1785372859685-1',
        url: 'https://lh3.googleusercontent.com/d/1jD7W-ZJtSyMB2gRvrOZOTFk5eO7rhJaQ=s1600',
        type: 'image',
        title: 'Banners & Festoons - Picture #2',
        caption: 'Uploaded image 2 for Banners & Festoons'
      },
      {
        id: 'media-1785372859685-2',
        url: 'https://lh3.googleusercontent.com/d/1q0ehHkWUxVfw35PXR8UopciJSCxwZbka=s1600',
        type: 'image',
        title: 'Banners & Festoons - Picture #3',
        caption: 'Uploaded image 3 for Banners & Festoons'
      },
      {
        id: 'media-1785372859685-3',
        url: 'https://lh3.googleusercontent.com/d/1IfZ6NnaXf_LeTS9Xn3qe6KOUhNa5UnqU=s1600',
        type: 'image',
        title: 'Banners & Festoons - Picture #4',
        caption: 'Uploaded image 4 for Banners & Festoons'
      },
      {
        id: 'media-1785372859685-4',
        url: 'https://lh3.googleusercontent.com/d/1g4wzK0JTezUqC40pISP0Rxif_qcWnCEM=s1600',
        type: 'image',
        title: 'Banners & Festoons - Picture #5',
        caption: 'Uploaded image 5 for Banners & Festoons'
      },
      {
        id: 'media-1785372859685-5',
        url: 'https://lh3.googleusercontent.com/d/1FHwCzWea4fXj21N-ZqPRinGYgdbJyFb9=s1600',
        type: 'image',
        title: 'Banners & Festoons - Picture #6',
        caption: 'Uploaded image 6 for Banners & Festoons'
      },
      {
        id: 'media-1785372859685-6',
        url: 'https://lh3.googleusercontent.com/d/1WirWDd5hggtz0QBEaZALYnGMBeu6oT2t=s1600',
        type: 'image',
        title: 'Banners & Festoons - Picture #7',
        caption: 'Uploaded image 7 for Banners & Festoons'
      }
    ]
  },
  {
    id: 'custom-folder-1785373015274',
    title: 'Branding Designs',
    category: 'Brand Identity',
    description: 'Uploaded portfolio showcase collection.',
    coverImage: 'https://lh3.googleusercontent.com/d/1JQ83bpF-FPh3lvON_w1eVfjYfWaLsJgg=s1600',
    layoutStyle: 'showcase',
    images: [
      {
        id: 'media-1785373015274-0',
        url: 'https://lh3.googleusercontent.com/d/1JQ83bpF-FPh3lvON_w1eVfjYfWaLsJgg=s1600',
        type: 'image',
        title: 'Branding Designs - Picture #1',
        caption: 'Uploaded image 1 for Branding Designs'
      },
      {
        id: 'media-1785373015274-1',
        url: 'https://lh3.googleusercontent.com/d/1ndFi2E7sIaFKxBk6XZpo4G5doZESPa9X=s1600',
        type: 'image',
        title: 'Branding Designs - Picture #2',
        caption: 'Uploaded image 2 for Branding Designs'
      },
      {
        id: 'media-1785373015274-2',
        url: 'https://lh3.googleusercontent.com/d/1CqPwB6YzZAlIFxNkV6_iRTZlueUrPo02=s1600',
        type: 'image',
        title: 'Branding Designs - Picture #3',
        caption: 'Uploaded image 3 for Branding Designs'
      },
      {
        id: 'media-1785373015274-3',
        url: 'https://lh3.googleusercontent.com/d/1Q-lGI80HC_xOmrJS-8PJCr8pFzFRJgvg=s1600',
        type: 'image',
        title: 'Branding Designs - Picture #4',
        caption: 'Uploaded image 4 for Branding Designs'
      },
      {
        id: 'media-1785373015274-4',
        url: 'https://lh3.googleusercontent.com/d/1x064JQlg_L4xPbuRxGtf4a-lOchiVNEU=s1600',
        type: 'image',
        title: 'Branding Designs - Picture #5',
        caption: 'Uploaded image 5 for Branding Designs'
      },
      {
        id: 'media-1785373015274-5',
        url: 'https://lh3.googleusercontent.com/d/1edlx4lI1MVZ8Zod_4tvYkTIeROVzsqLe=s1600',
        type: 'image',
        title: 'Branding Designs - Picture #6',
        caption: 'Uploaded image 6 for Branding Designs'
      }
    ]
  },
  {
    id: 'custom-folder-1785373150100',
    title: 'Logo Design',
    category: 'Graphics & Illustrations',
    description: 'Uploaded portfolio showcase collection.',
    coverImage: 'https://lh3.googleusercontent.com/d/1lzE5EffrhvIICbdRFjAOUlDdGEWctjUl=s1600',
    layoutStyle: 'showcase',
    images: [
      {
        id: 'media-1785373150100-0',
        url: 'https://lh3.googleusercontent.com/d/1lzE5EffrhvIICbdRFjAOUlDdGEWctjUl=s1600',
        type: 'image',
        title: 'Logo Design - Picture #1',
        caption: 'Uploaded image 1 for Logo Design'
      },
      {
        id: 'media-1785373150100-1',
        url: 'https://lh3.googleusercontent.com/d/1GgBKVno7urImQ351n0ElYjeLvUhQ14UQ=s1600',
        type: 'image',
        title: 'Logo Design - Picture #2',
        caption: 'Uploaded image 2 for Logo Design'
      },
      {
        id: 'media-1785373150100-2',
        url: 'https://lh3.googleusercontent.com/d/1RafYaphsPQ7NN2-4JdeWuyXqNlj6FKMr=s1600',
        type: 'image',
        title: 'Logo Design - Picture #3',
        caption: 'Uploaded image 3 for Logo Design'
      },
      {
        id: 'media-1785373150100-3',
        url: 'https://lh3.googleusercontent.com/d/1X3dlT6F1OoUyGOXRZRWQ9Utg9gu-Exlg=s1600',
        type: 'image',
        title: 'Logo Design - Picture #4',
        caption: 'Uploaded image 4 for Logo Design'
      },
      {
        id: 'media-1785373150100-4',
        url: 'https://lh3.googleusercontent.com/d/16DXNhVEFc9J2-zlZHQ5GtVbjUk_JRypr=s1600',
        type: 'image',
        title: 'Logo Design - Picture #5',
        caption: 'Uploaded image 5 for Logo Design'
      }
    ]
  },
  {
    id: 'custom-folder-1785373822730',
    title: 'Website Landing Page',
    category: 'UI/UX Design',
    description: 'Uploaded portfolio showcase collection.',
    coverImage: 'https://lh3.googleusercontent.com/d/1Av3h8bdIEK1L2oLZ8j8GRur60oBw93Yt=s1600',
    layoutStyle: 'showcase',
    images: [
      {
        id: 'media-1785373822730-0',
        url: 'https://lh3.googleusercontent.com/d/1Av3h8bdIEK1L2oLZ8j8GRur60oBw93Yt=s1600',
        type: 'image',
        title: 'Website Landing Page - Picture #1',
        caption: 'Uploaded image 1 for Website Landing Page'
      },
      {
        id: 'media-1785373822730-1',
        url: 'https://lh3.googleusercontent.com/d/1ROqStckQLYfjklAtzQBHnu3adOkfsfZZ=s1600',
        type: 'image',
        title: 'Website Landing Page - Picture #2',
        caption: 'Uploaded image 2 for Website Landing Page'
      },
      {
        id: 'media-1785373822730-2',
        url: 'https://lh3.googleusercontent.com/d/1pr80kQlIYf3lYIJTNZDDM6hmfrTNqCEB=s1600',
        type: 'image',
        title: 'Website Landing Page - Picture #3',
        caption: 'Uploaded image 3 for Website Landing Page'
      },
      {
        id: 'media-1785373822730-3',
        url: 'https://lh3.googleusercontent.com/d/1HC2wcFEK2TjE4ctBrqz-uWqECHZvZ9Z-=s1600',
        type: 'image',
        title: 'Website Landing Page - Picture #4',
        caption: 'Uploaded image 4 for Website Landing Page'
      },
      {
        id: 'media-1785373822730-4',
        url: 'https://lh3.googleusercontent.com/d/1_0_XHmLpVhYAEXaCE3D63gzD9K7Gf_IK=s1600',
        type: 'image',
        title: 'Website Landing Page - Picture #5',
        caption: 'Uploaded image 5 for Website Landing Page'
      }
    ]
  },
  {
    id: 'custom-folder-1785150626502',
    title: 'Sample Video Edit for International Competition',
    category: 'UI/UX Design',
    description: 'This video is simply edited for an international competition.\nThis video has been submitted in the 5th 3ZERO leadership challenge.\nIt achieved second place among 35 countries.\nThis video is simply edited as it is a pitch-type video.\nAll edits are directed by the user\'s proposal.',
    coverImage: 'https://drive.google.com/file/d/1i9-7vEojyObFe1NuS9ZtT8rsOysVkkbK/view?usp=sharing',
    layoutStyle: 'showcase',
    images: [
      {
        id: 'media-1785150626503-0',
        url: 'https://drive.google.com/file/d/1i9-7vEojyObFe1NuS9ZtT8rsOysVkkbK/view?usp=sharing',
        type: 'video',
        title: 'Sample Video Edit for International Competition - Video #1',
        caption: 'Uploaded video 1 for Sample Video Edit for International Competition'
      }
    ]
  }
];

export const PROJECTS_DATA: Project[] = [

  {
    id: 'lal-sweets',
    title: 'Lal Sweets Ecom Website',
    category: 'E-Commerce',
    description: 'Modern sweets store with responsive design for smooth shopping.',
    fullDescription: 'A high-conversion e-commerce platform built for Lal Sweets featuring custom product customization, lightning-fast search, dynamic checkout flows, and real-time inventory management.',
    image: 'https://lh3.googleusercontent.com/aida/AP1WRLveHEiyE1fmkPPJojyOSlzRXWL7ztdfj16nQ-wuCNDgSG2zT4kpt6Mxw55g096TTvG5MH4ioFu4si9IA3__Ja-cwKVSF5eZR0LZ7PJzOK2yGuVmNBfWtI3YCEGIjJ6hE-DiCXZjmIIfnPxQgqfiSfM_Pk4wF04BrarTDfhpSWqAIvtnjAXJRPun_m6Jknn01Q90GVWVeNvrQnjjWcI59XtoP9Q5ad1IRf7WVFxZhwfDUHlXH5v3Qz1QCslW',
    techStack: ['React', 'Next.js', 'Tailwind CSS', 'Shopify Engine', 'Node.js'],
    metrics: '+240% Checkout Conversion Rate',
    client: 'Lal Sweets India',
    link: '#'
  },
  {
    id: 'kirtilals',
    title: 'Kirtilals : Luxury Website',
    category: 'E-Commerce',
    description: 'Premium diamond-jewellery store with elegant UX for luxury buyers.',
    fullDescription: 'Custom high-end digital flagship for Kirtilals luxury diamond jewelry. Features 360-degree interactive product rendering, appointment scheduling with jewelry experts, and instant certificate validation.',
    image: 'https://lh3.googleusercontent.com/aida/AP1WRLt8bthlvY-Ae2L1S_ggVzoSEYPQp8sft54fqqLRH5-ACvqpJ4VKwun4Ac29_UBrx_oHKWseG53a46g6qBrK9SCXHQim3DqBi0iacpWdlosX4E9RN__GyfkMYa5R_EfzRXK62A-UOm8-9B5zgV44gXWWavKactgaGOwBcIFGDMRecXCWvnI1DKsY4hse3fJ2-_pRQX6zbaeLRHRDVAXlCF8mfNGX0V2ar3wuiN1FVn9LEKtH-N69atvVA_Re',
    techStack: ['TypeScript', 'Three.js', 'Tailwind CSS', 'GraphQL', 'Stripe VIP'],
    metrics: '$1.8M Online Sales Revenue',
    client: 'Kirtilals Luxury',
    link: '#'
  },
  {
    id: 'tradescribe',
    title: 'Tradescribe: Trading Platform',
    category: 'SaaS / Fintech',
    description: 'Built a sleek journaling platform for tracking trades with AI-backed analytics.',
    fullDescription: 'Comprehensive SaaS trading terminal and journaling engine equipped with automated broker sync, AI trade pattern recognition, risk management analytics, and community leaderboards.',
    image: 'https://lh3.googleusercontent.com/aida/AP1WRLsgUMT0WOMTQL7FPCSNa3de8EaRu6gHDELeNKwAiFlmjELTo5ceAExabG7k_Gq8hrZdyF6ge-UsOejN0vX5d0iYuNn-hSbodDgsxGTYI0d6VUECpXS7zK6iKs4byEjXpRxcsV5-hl2tkKn1E-PHzBixCSHuVEh_Ortox4l98LLzYq9QSNiuaPP3iGHp5xs3bKxh6AJ3PfSjQm_ZPM6t5_L6iQobDNVqWopNoqfN5NVX9Hu68PPC0XFewh4',
    techStack: ['React', 'Express', 'Gemini AI', 'Tailwind CSS', 'PostgreSQL'],
    metrics: '45,000+ Active Traders',
    client: 'Tradescribe Global',
    link: '#'
  }
];

export const TEAM_MEMBERS: TeamMember[] = [
  {
    id: 'tushar-rawat',
    name: 'Tushar Rawat',
    role: 'Founder',
    image: 'https://lh3.googleusercontent.com/aida/AP1WRLtcGobKyGO-AN5RHTwjlGu-ty1a_1LvInsY2LGPLhFd4XJr-oIeJL99jBfoIWOeZE2mZjtxWHqn2ZyQGYVoETfCNsHCyr-tJ0KbbP8TTHUsbH18ik8ZW1yLpuoSKe2U6o1IQAMTAyMJYIgfq8m8kjwTmXGT5WTt3f9jeSE98bdqoyVuSvrkAqkpEqsJDhyE68rKSLLWJ6WXUq7CPvocBQDnUiZJ1r38GEGf6o4vGo1WTu9xtaASgKvRpxJ1',
    bio: 'Visionary entrepreneur leading With Zero to craft productized digital ecosystems for ambitious startups worldwide.',
    expertise: ['Product Strategy', 'Growth Engineering', 'Venture Development'],
    linkedin: 'https://linkedin.com'
  },
  {
    id: 'aastha-negi',
    name: 'Aastha Negi',
    role: 'Co-founder',
    image: 'https://lh3.googleusercontent.com/aida/AP1WRLtImiOrVI-l8AvVI5qKE2YarcynIlliVSqLfgFrzxiYIlorEovN36u2VoMEj-1Kg_tsBFhxTHEgmZOe4vXjDtIxQh1AaMSuzSffsZpttQd85LwgkQctOUZxkEKOsTRa5zn0Uo9iYH6YmF5JfKdR5ER16PRGeD_K1YX7U0cFpU0DHXYR7oe90op1Yw0k7QuAoW6mGABSBYhyRfGci9QMgeujmiHybS82wlm8Lr2CT8IN8lqEnOaWc6aQ8cuM',
    bio: 'Pioneering design direction and business operations, turning complex ideas into sleek user experiences.',
    expertise: ['UX Architecture', 'Brand Identity', 'Operational Scale'],
    linkedin: 'https://linkedin.com'
  },
  {
    id: 'aditya-agarwal',
    name: 'Aditya Agarwal',
    role: 'Chief Operations Head',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAySEZDwqo3k5AViVZ1TO860JKNIAZMxMM_KkoGCwbxAeMSFUTL7Sf0Bu7DbiB3wWSxHJZ_ixrq2IbekaaptrzCL2CYpn10Tuk8gqQjfVGtB0i9UODlgqiCq-VgdRhTEndo7ykNOrYF6khrux_y8CXqcICc4Pt1CV-9s5zrSW34bWosk3aVhJ5kGT7LlVkP37J0hLell5EsPl_c4mpgkHHLw9wSvSmGfcZZSmNtooLgu4GZYfQUSCPGQ4LCwmd_nZVF_nQ2UD2OX9op',
    bio: 'Operations orchestrator ensuring every project meets strict quality benchmarks and 7-14 day rapid delivery deadlines.',
    expertise: ['Agile Project Delivery', 'Client Relations', 'Quality Assurance'],
    linkedin: 'https://linkedin.com'
  },
  {
    id: 'utkarsh-rajoriya',
    name: 'Utkarsh Rajoriya',
    role: 'Full Stack Developer',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD4gflMtMRQvVLovYeskqLlnr-IF0QJkPMbpWI4vsWDZkCiEiE2WkDEVsI7ryzTHlmxl7S_93Hos-5lsT-lSHiDlqOYxPum_cFnf1a95PU73wkJsyOhBAb14ixchAz6FAF6_qZmgLejkdU5t1PgXx1dVlKPN3tukntteB2lXyKG2uhMT8Rd5rSTehLgS9Xc10BSBPc52v3xhBEvK5rNRnoUfV2-FXdron97HhLEEyIQaB10qbSgisp2370IL7-ut1yJjYgIc27gFKI1',
    bio: 'Architecting high-performance web backends, React applications, and serverless infrastructure for SaaS platforms.',
    expertise: ['React', 'Node.js/Express', 'PostgreSQL', 'Cloud Infrastructure'],
    linkedin: 'https://linkedin.com'
  },
  {
    id: 'yatendra-sharma',
    name: 'Yatendra Sharma',
    role: 'Flutter Developer',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAGSYVcc6N5Z5OXU4xp987WHW6nOiNZw6mOBUsTX_HiPCntRmgO7cacND974MdJKdtc9guEzosxpMXyafoL_d6uEyiPAB3oYROrmmspcxr6cJnSsWsWBjG_0_WUP1d8yfMz3xZKGZmkhAhejIDuYDis0KAcov42ms-dfUNzsmE_i-AT4LTCHixGHjLJluUxjKfu1L9JQG6hTpYxET28_Ihz5TuHEumCh8EEUbgK9PtyNQqvSYmwAoJwE4wlCO6ZTjogUkyMGMAQ1xPb',
    bio: 'Crafting fluid cross-platform mobile apps with native speed, custom animations, and offline synchronization.',
    expertise: ['Flutter', 'Dart', 'Firebase Mobile', 'State Management'],
    linkedin: 'https://linkedin.com'
  },
  {
    id: 'manish-das-sharma',
    name: 'Manish Das Sharma',
    role: 'Chief Technical Officer',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAucT_Uis7nzWxEBeY1PJkxOXqfF2zMjY6YafIqnJFmTtdyUap6jHHjE2IrYZBDeq9ZMXMwtyS1CIeWp5oXtfsR5mGbQj2OZhpjPuvCqCenW8NSiJLDB7bU0Sfe0TNSFCRVgS6z-4__u2OtwdhHcQkMF9Zb-j1IrJ0nZI1u9N9Pz5PKiMtqt5PcNNogdIMKn47YjxRUojJMr72_d9BGTUoT59nlufLTewFbd4EDd6OFZgaNsoqcwFMBiTbkdtW-5bD79lPykMmw7RUK',
    bio: 'Leading With Zero tech stack evolution, AI integration pipelines, and server architecture standards.',
    expertise: ['AI System Architecture', 'Scalable Backends', 'DevOps & Security'],
    linkedin: 'https://linkedin.com'
  }
];

export const TESTIMONIALS_DATA: Testimonial[] = [
  {
    id: 'tamim-iqbal',
    name: 'Tamim Iqbal',
    company: 'Mishawash X',
    role: 'CTO & CFO',
    image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=800&q=80',
    quote: '',
    stats: 'Client Testimonial'
  }
];

export const SOCIAL_REELS: SocialReel[] = [
  {
    id: 'reel-1',
    title: 'EP-5: Learning to Earning',
    thumbnailUrl: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=800&q=80',
    image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=800&q=80',
    views: '48.2K',
    reelUrl: 'https://www.instagram.com/oyonecom/',
    instagramUrl: 'https://www.instagram.com/oyonecom/'
  },
  {
    id: 'reel-2',
    title: 'EP-6: UI/UX Redesign Secrets',
    thumbnailUrl: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80',
    views: '92.5K',
    reelUrl: 'https://www.instagram.com/oyonecom/',
    instagramUrl: 'https://www.instagram.com/oyonecom/'
  },
  {
    id: 'reel-3',
    title: 'EP-7: How We Build SaaS Fast',
    thumbnailUrl: 'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=800&q=80',
    image: 'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=800&q=80',
    views: '130.8K',
    isFeatured: true,
    reelUrl: 'https://www.instagram.com/oyonecom/',
    instagramUrl: 'https://www.instagram.com/oyonecom/'
  },
  {
    id: 'reel-4',
    title: 'EP-8: Mobile App Animation Reveal',
    thumbnailUrl: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&w=800&q=80',
    image: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&w=800&q=80',
    views: '64.1K',
    reelUrl: 'https://www.instagram.com/oyonecom/',
    instagramUrl: 'https://www.instagram.com/oyonecom/'
  },
  {
    id: 'reel-5',
    title: 'EP-9: Design System Breakdown',
    thumbnailUrl: 'https://images.unsplash.com/photo-1581291518633-83b4ebd1d83e?auto=format&fit=crop&w=800&q=80',
    image: 'https://images.unsplash.com/photo-1581291518633-83b4ebd1d83e?auto=format&fit=crop&w=800&q=80',
    views: '88.3K',
    reelUrl: 'https://www.instagram.com/oyonecom/',
    instagramUrl: 'https://www.instagram.com/oyonecom/'
  },
  {
    id: 'reel-6',
    title: 'EP-10: Brand Identity & Motion',
    thumbnailUrl: 'https://images.unsplash.com/photo-1542744094-3a3121699026?auto=format&fit=crop&w=800&q=80',
    image: 'https://images.unsplash.com/photo-1542744094-3a3121699026?auto=format&fit=crop&w=800&q=80',
    views: '112.0K',
    reelUrl: 'https://www.instagram.com/oyonecom/',
    instagramUrl: 'https://www.instagram.com/oyonecom/'
  }
];

export const FAQ_DATA: FAQItem[] = [
  {
    id: 'faq-1',
    question: 'How much does a project cost?',
    answer: 'Every project is different. Pricing depends on the scope, complexity, and timeline. Contact us for a custom quote.',
    category: 'Pricing'
  },
  {
    id: 'faq-2',
    question: 'How long will my project take?',
    answer: "Most projects are completed within a few days to a few weeks, depending on the requirements. We'll provide a timeline before we begin.",
    category: 'Timeline'
  },
  {
    id: 'faq-3',
    question: 'Can you help if I only have an idea?',
    answer: "Absolutely. Whether you're starting from scratch or rebranding an existing business, we'll guide you through the entire process.",
    category: 'Process'
  },
  {
    id: 'faq-4',
    question: 'Do you work with international clients?',
    answer: 'Yes. We work with businesses and creators worldwide through online meetings and seamless communication.',
    category: 'Clients'
  },
  {
    id: 'faq-5',
    question: 'How many revisions are included?',
    answer: 'We include revision rounds to refine the design based on your feedback until it aligns with the agreed project scope.',
    category: 'Revisions'
  },
  {
    id: 'faq-6',
    question: 'Will I own the final design?',
    answer: "Yes. Once the project is completed and payment is finalized, you'll receive full rights to the approved final design.",
    category: 'Ownership'
  },
  {
    id: 'faq-7',
    question: 'What if I need more design work later?',
    answer: 'No problem. Many of our clients continue working with us for new projects, updates, and ongoing creative support.',
    category: 'Support'
  },
  {
    id: 'faq-8',
    question: 'Can you redesign my existing brand or website?',
    answer: 'Yes. We can modernize your current brand, website, or marketing materials while keeping what already works.',
    category: 'Redesign'
  },
  {
    id: 'faq-9',
    question: 'How do we communicate during the project?',
    answer: 'We keep communication clear through email, video meetings, or your preferred platform, with regular progress updates.',
    category: 'Communication'
  },
  {
    id: 'faq-10',
    question: 'How do I get started?',
    answer: "Simply reach out through our contact form, tell us about your project, and we'll take it from there.",
    category: 'Getting Started'
  }
];
