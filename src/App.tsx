import { useEffect } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { PricingPage } from './pages/PricingPage';
import { DownloadPage } from './pages/DownloadPage';
import { ReleasesPage } from './pages/ReleasesPage';
import { ChangelogPage } from './pages/ChangelogPage';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { GuidePage } from './pages/GuidePage';
import { BlogIndexPage, BlogPostPage } from './pages/BlogPage';
import { AccountPage } from './pages/AccountPage';
import { AdminPage } from './pages/AdminPage';
import { TermsPage, PrivacyPage, RefundPage, DeliveryPage } from './pages/LegalPages';
import {
  AiCharacterPage,
  AnimeAiPage,
  CompareDetailPage,
  ComparePage,
  FeaturePage,
  NotFoundPage,
  UrduHindiPage,
  UseCaseDetailPage,
  UseCasesPage,
} from './pages/SeoAndProductPages';

function RouteTracker() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const target = document.getElementById(hash.slice(1));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    }
    window.scrollTo(0, 0);
  }, [pathname, hash]);

  useEffect(() => {
    fetch('/api/analytics/visit', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ path: pathname, referrer: document.referrer || '' }),
    }).catch(() => {});
  }, [pathname]);

  return null;
}

function AppShell() {
  return (
    <>
      <RouteTracker />
      <div className="noise-bg" />
      <div className="min-h-screen bg-transparent text-white selection:bg-white selection:text-black flex flex-col">
        <Navbar />
        <div className="flex-1">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/developer" element={<Navigate to="/download" replace />} />
            <Route path="/consumer" element={<Navigate to="/download" replace />} />
            <Route path="/for-developers" element={<Navigate to="/download" replace />} />
            <Route path="/usage-policy" element={<Navigate to="/terms" replace />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/guide" element={<GuidePage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/changelog" element={<ChangelogPage />} />
            <Route path="/releases" element={<ReleasesPage />} />
            <Route path="/pricing" element={<PricingPage view="lifetime" />} />
            <Route path="/remote" element={<PricingPage view="remote" />} />
            <Route path="/cloud" element={<Navigate to="/remote" replace />} />
            <Route path="/arial-cloud" element={<Navigate to="/remote" replace />} />
            <Route path="/checkout" element={<Navigate to="/download" replace />} />
            <Route path="/checkout/success" element={<Navigate to="/download" replace />} />
            <Route path="/ai-character-for-pc" element={<AiCharacterPage />} />
            <Route path="/jarvis-ai-for-pc" element={<AiCharacterPage />} />
            <Route path="/anime-ai-desktop-assistant" element={<AnimeAiPage />} />
            <Route path="/ai-assistant-urdu-hindi" element={<UrduHindiPage />} />
            <Route path="/features" element={<Navigate to="/features/voice-control" replace />} />
            <Route path="/features/multi-agent" element={<Navigate to="/ai-character-for-pc" replace />} />
            <Route path="/features/:slug" element={<FeaturePage />} />
            <Route path="/use-cases" element={<UseCasesPage />} />
            <Route path="/use-cases/:slug" element={<UseCaseDetailPage />} />
            <Route path="/compare" element={<ComparePage />} />
            <Route path="/compare/:slug" element={<CompareDetailPage />} />
            <Route path="/blog" element={<BlogIndexPage />} />
            <Route path="/blog/:slug" element={<BlogPostPage />} />
            <Route path="/terms" element={<TermsPage />} />
            <Route path="/privacy" element={<PrivacyPage />} />
            <Route path="/refund" element={<RefundPage />} />
            <Route path="/delivery" element={<DeliveryPage />} />
            <Route path="/download" element={<DownloadPage />} />
            <Route path="/pc" element={<DownloadPage />} />
            <Route path="/account" element={<AccountPage />} />
            <Route path="/account/*" element={<AccountPage />} />
            <Route path="/admin" element={<AdminPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </div>
        <div className="relative bg-black z-20">
          <Footer />
        </div>
      </div>
    </>
  );
}

export function App() {
  return (
    <BrowserRouter>
      <AppShell />
    </BrowserRouter>
  );
}

export default App;
