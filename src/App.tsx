import { useEffect, useState } from 'react';
import { INITIAL_SOCIAL_POSTS, type SocialPost } from './data/catalog';
import { ContactView, type SubmittedInquiry } from './components/ContactView';
import { Footer } from './components/Footer';
import { GalleryView } from './components/GalleryView';
import { Header, type AppView } from './components/Header';
import { HomeView } from './components/HomeView';
import {
  OrderFormView,
  type OrderPreset,
  type SubmittedOrder,
} from './components/OrderFormView';
import { SeasonalPricingView } from './components/SeasonalPricingView';
import { SocialFeedView } from './components/SocialFeedView';

const STORAGE_KEYS = {
  orders: 'tcc_saved_orders_v1',
  inquiries: 'tcc_inquiries_v1',
  socialPosts: 'tcc_social_posts_v1',
  likedPosts: 'tcc_liked_posts_v1',
  savedPosts: 'tcc_saved_posts_v1',
} as const;

function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function getInitialView(): AppView {
  const hash = window.location.hash.replace('#', '') as AppView;
  const valid: AppView[] = ['home', 'gallery', 'pricing', 'social', 'contact', 'order'];
  return valid.includes(hash) ? hash : 'home';
}

export default function App() {
  const [activeView, setActiveView] = useState<AppView>(getInitialView);
  const [orderPreset, setOrderPreset] = useState<OrderPreset | null>(null);

  const [savedOrders, setSavedOrders] = useState<SubmittedOrder[]>(() =>
    readStorage<SubmittedOrder[]>(STORAGE_KEYS.orders, [])
  );
  const [inquiries, setInquiries] = useState<SubmittedInquiry[]>(() =>
    readStorage<SubmittedInquiry[]>(STORAGE_KEYS.inquiries, [])
  );
  const [socialPosts, setSocialPosts] = useState<SocialPost[]>(() =>
    readStorage<SocialPost[]>(STORAGE_KEYS.socialPosts, INITIAL_SOCIAL_POSTS)
  );
  const [likedPostIds, setLikedPostIds] = useState<string[]>(() =>
    readStorage<string[]>(STORAGE_KEYS.likedPosts, [])
  );
  const [savedPostIds, setSavedPostIds] = useState<string[]>(() =>
    readStorage<string[]>(STORAGE_KEYS.savedPosts, [])
  );

  useEffect(() => {
    const onHashChange = () => setActiveView(getInitialView());
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const navigate = (view: AppView) => {
    setActiveView(view);
    if (window.location.hash !== `#${view}`) {
      window.history.pushState(null, '', `#${view}`);
    }
    window.scrollTo(0, 0);
  };

  const handleOrderPreset = (preset: OrderPreset) => {
    setOrderPreset({ ...preset });
    navigate('order');
  };

  const handleOrderCreated = (order: SubmittedOrder) => {
    setSavedOrders((prev) => {
      const next = [order, ...prev];
      try {
        window.localStorage.setItem(STORAGE_KEYS.orders, JSON.stringify(next));
      } catch {
        // Ignore storage quota errors
      }
      return next;
    });
  };

  const handleInquirySubmitted = (inquiry: SubmittedInquiry) => {
    setInquiries((prev) => {
      const next = [inquiry, ...prev];
      try {
        window.localStorage.setItem(STORAGE_KEYS.inquiries, JSON.stringify(next));
      } catch {
        // Ignore storage quota errors
      }
      return next;
    });
  };

  const handleToggleLike = (postId: string) => {
    setLikedPostIds((prev) => {
      const next = prev.includes(postId) ? prev.filter((id) => id !== postId) : [...prev, postId];
      try {
        window.localStorage.setItem(STORAGE_KEYS.likedPosts, JSON.stringify(next));
      } catch {
        // Ignore storage errors
      }
      return next;
    });
  };

  const handleToggleSave = (postId: string) => {
    setSavedPostIds((prev) => {
      const next = prev.includes(postId) ? prev.filter((id) => id !== postId) : [...prev, postId];
      try {
        window.localStorage.setItem(STORAGE_KEYS.savedPosts, JSON.stringify(next));
      } catch {
        // Ignore storage errors
      }
      return next;
    });
  };

  const handleAddComment = (postId: string, author: string, text: string) => {
    setSocialPosts((prev) => {
      const next = prev.map((post) =>
        post.id === postId
          ? {
              ...post,
              comments: [
                ...post.comments,
                {
                  id: `c-${Date.now()}`,
                  author,
                  text,
                  timeAgo: 'Just now',
                },
              ],
            }
          : post
      );
      try {
        window.localStorage.setItem(STORAGE_KEYS.socialPosts, JSON.stringify(next));
      } catch {
        // Ignore storage errors
      }
      return next;
    });
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAFAFA] text-[#1A1817]">
      <Header
        activeView={activeView}
        onNavigate={navigate}
        savedOrdersCount={savedOrders.length}
      />

      <main className="flex-1">
        {activeView === 'home' && (
          <HomeView onNavigate={navigate} onOrderPreset={handleOrderPreset} />
        )}
        {activeView === 'gallery' && <GalleryView onOrderPreset={handleOrderPreset} />}
        {activeView === 'pricing' && (
          <SeasonalPricingView onSelectTierForOrder={handleOrderPreset} />
        )}
        {activeView === 'order' && (
          <OrderFormView
            preset={orderPreset}
            savedOrders={savedOrders}
            onOrderCreated={handleOrderCreated}
          />
        )}
        {activeView === 'social' && (
          <SocialFeedView
            posts={socialPosts}
            likedPostIds={likedPostIds}
            savedPostIds={savedPostIds}
            onToggleLike={handleToggleLike}
            onToggleSave={handleToggleSave}
            onAddComment={handleAddComment}
            onOrderPreset={handleOrderPreset}
          />
        )}
        {activeView === 'contact' && (
          <ContactView inquiries={inquiries} onInquirySubmitted={handleInquirySubmitted} />
        )}
      </main>

      <Footer onNavigate={navigate} />
    </div>
  );
}
