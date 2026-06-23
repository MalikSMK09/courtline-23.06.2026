import { useState, useEffect, useCallback } from 'react';
import { Routes, Route } from 'react-router-dom';
import LoadingScreen from './components/animations/LoadingScreen';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import HomePage from './pages/HomePage';
import { AppReadyProvider } from './context/AppReadyContext';
import { preloadAppAssets } from './utils/preloadAssets';
import { ensureHomeScroll, resetScrollOnReload } from './utils/scrollHome';

export default function App() {
  const [showLoading, setShowLoading] = useState(true);
  const [isAppReady, setIsAppReady] = useState(false);
  const [loadProgress, setLoadProgress] = useState(0);
  const [assetsReady, setAssetsReady] = useState(false);
  const [failedCount, setFailedCount] = useState(0);

  useEffect(() => {
    resetScrollOnReload();
  }, []);

  useEffect(() => {
    let cancelled = false;

    preloadAppAssets((progress) => {
      if (!cancelled) setLoadProgress(progress);
    }).then(({ failed }) => {
      if (cancelled) return;
      setFailedCount(failed.length);
      setAssetsReady(true);
    });

    return () => {
      cancelled = true;
    };
  }, []);

  const handleLoadingComplete = useCallback(() => {
    setShowLoading(false);

    requestAnimationFrame(() => {
      ensureHomeScroll();
      requestAnimationFrame(() => {
        ensureHomeScroll();
        window.setTimeout(ensureHomeScroll, 120);
      });
    });
  }, []);

  useEffect(() => {
    if (showLoading) {
      setIsAppReady(false);
      return undefined;
    }

    const frame = requestAnimationFrame(() => {
      setIsAppReady(true);
    });

    return () => {
      cancelAnimationFrame(frame);
      setIsAppReady(false);
    };
  }, [showLoading]);

  return (
    <AppReadyProvider ready={isAppReady}>
      {showLoading && (
        <LoadingScreen
          progress={loadProgress}
          ready={assetsReady}
          failedCount={failedCount}
          onComplete={handleLoadingComplete}
        />
      )}

      {!showLoading && (
        <div className="animate-fade-in">
          <Navbar />
          <Routes>
            <Route path="/" element={<HomePage />} />
          </Routes>
          <Footer />
        </div>
      )}
    </AppReadyProvider>
  );
}
