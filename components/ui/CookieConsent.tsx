import React, { useState, useEffect, useCallback } from 'react';
import { m as motion, AnimatePresence } from 'framer-motion';
import { X, Cookie } from 'lucide-react';
import { Button } from './Button';

interface CookiePreferences {
  essential: boolean;
  analytics: boolean;
  marketing: boolean;
}

interface CookieConsentProps {
  /** Страница записи: полоса стоит в потоке страницы и ничего собой не закрывает. */
  inFlow?: boolean;
}

const CookieConsent: React.FC<CookieConsentProps> = React.memo(({ inFlow = false }) => {
  // В потоке полоса видна с первого кадра, иначе она столкнёт уже показанную страницу.
  const [isVisible, setIsVisible] = useState(() => inFlow && !localStorage.getItem('cookie-consent'));
  const [showPreferences, setShowPreferences] = useState(false);
  const [preferences, setPreferences] = useState<CookiePreferences>({
    essential: true, // Always true, can't be disabled
    analytics: false,
    marketing: false,
  });

  useEffect(() => {
    // Check if user has already made a choice
    const consent = localStorage.getItem('cookie-consent');
    if (!consent) {
      setIsVisible(true);
    } else {
      try {
        const savedPreferences = JSON.parse(consent);
        if (savedPreferences && typeof savedPreferences === 'object' && 'essential' in savedPreferences) {
          setPreferences(savedPreferences);
          applyCookiePreferences(savedPreferences);
        }
      } catch {
        // Legacy plain-string value (e.g. "accepted") — treat as all accepted
        const allAccepted = { essential: true, analytics: true, marketing: true };
        localStorage.setItem('cookie-consent', JSON.stringify(allAccepted));
        setPreferences(allAccepted);
        applyCookiePreferences(allAccepted);
      }
    }
  }, []);

  const applyCookiePreferences = (prefs: CookiePreferences) => {
    // Enable/disable analytics based on preference
    if (prefs.analytics) {
      // Analytics already loaded in index.html, just ensure it's active
      // You can add logic here to enable/disable GA if needed
    } else {
      // Disable analytics (optional - requires additional implementation)
    }
  };

  const handleAcceptAll = useCallback(() => {
    const allAccepted = {
      essential: true,
      analytics: true,
      marketing: true,
    };
    setPreferences(allAccepted);
    localStorage.setItem('cookie-consent', JSON.stringify(allAccepted));
    applyCookiePreferences(allAccepted);
    setIsVisible(false);
  }, []);

  const handleAcceptSelected = useCallback(() => {
    localStorage.setItem('cookie-consent', JSON.stringify(preferences));
    applyCookiePreferences(preferences);
    setIsVisible(false);
    setShowPreferences(false);
  }, [preferences]);

  const handleRejectAll = useCallback(() => {
    const onlyEssential = {
      essential: true,
      analytics: false,
      marketing: false,
    };
    setPreferences(onlyEssential);
    localStorage.setItem('cookie-consent', JSON.stringify(onlyEssential));
    applyCookiePreferences(onlyEssential);
    setIsVisible(false);
  }, []);

  if (!isVisible) return null;

  if (inFlow && !showPreferences) {
    const choice = 'flex-1 lg:flex-none whitespace-nowrap min-h-11 rounded-lg border border-[#dadada] bg-white px-4 text-sm font-semibold text-[#1a1a1a] hover:border-[#1a1a1a]';
    return (
      <section aria-label="Cookies" className="mt-2 mb-4 rounded-card bg-white px-4 pt-3 pb-1 lg:mt-0 lg:mb-10 lg:flex lg:items-center lg:gap-6 lg:px-8 lg:py-3">
        <p className="text-[0.9375rem] leading-[1.45] text-[#1a1a1a] lg:flex-1">
          Cookies show us which pages work. Say no and everything still works.
        </p>
        <div className="mt-2 flex gap-2 lg:mt-0">
          <button type="button" onClick={handleRejectAll} className={choice}>Reject all</button>
          <button type="button" onClick={handleAcceptAll} className={choice}>Accept all</button>
        </div>
        <button
          type="button"
          onClick={() => setShowPreferences(true)}
          className="min-h-11 text-sm text-accent-text underline underline-offset-2"
        >
          Customize
        </button>
      </section>
    );
  }

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={inFlow ? false : { y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          transition={{ type: 'spring', damping: 25, stiffness: 200 }}
          className={inFlow ? 'mt-2 mb-4 lg:mt-0 lg:mb-10' : 'fixed bottom-0 left-0 right-0 z-9999 p-4 md:p-6'}
          role="dialog"
          aria-labelledby="cookie-consent-title"
          aria-describedby="cookie-consent-description"
        >
          <div className="max-w-4xl mx-auto bg-white dark:bg-surface rounded-card shadow-spatial-xl p-6 md:p-8">
            {!showPreferences ? (
              <>
                <div className="flex items-start gap-4 mb-6">
                  <div className="shrink-0 w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center">
                    <Cookie className="w-6 h-6 text-accent-text" />
                  </div>
                  <div className="flex-1">
                    <h3 id="cookie-consent-title" className="font-display text-xl font-semibold text-text-primary dark:text-white mb-2">
                      We use cookies
                    </h3>
                    <p id="cookie-consent-description" className="text-text-secondary dark:text-white/70 text-sm leading-relaxed">
                      We use cookies to enhance your browsing experience, analyze site traffic, and personalize content. 
                      By clicking "Accept All", you consent to our use of cookies.{' '}
                      <a
                        href="/cookie-policy"
                        className="text-accent-text hover:underline"
                        onClick={(e) => {
                          e.preventDefault();
                          setShowPreferences(true);
                        }}
                      >
                        Cookie settings and policy
                      </a>
                    </p>
                  </div>
                  <button
                    onClick={() => setIsVisible(false)}
                    className="shrink-0 w-11 h-11 rounded-full hover:bg-black/5 dark:hover:bg-white/10 flex items-center justify-center transition-colors"
                    aria-label="Close cookie consent"
                  >
                    <X className="w-5 h-5 text-text-secondary" />
                  </button>
                </div>
                <div className="flex flex-col sm:flex-row gap-3">
                  <Button
                    onClick={handleAcceptAll}
                    size="md"
                    className="flex-1"
                  >
                    Accept All
                  </Button>
                  <Button
                    onClick={() => setShowPreferences(true)}
                    variant="outline"
                    size="md"
                    className="flex-1"
                  >
                    Customize
                  </Button>
                  <Button
                    onClick={handleRejectAll}
                    variant="outline"
                    size="md"
                    className="flex-1"
                  >
                    Reject All
                  </Button>
                </div>
              </>
            ) : (
              <>
                <div className="mb-6">
                  <h3 className="font-display text-xl font-semibold text-text-primary dark:text-white mb-4">
                    Cookie Preferences
                  </h3>
                  <div className="space-y-4">
                    {/* Essential Cookies */}
                    <div className="flex items-start justify-between p-4 rounded-xl bg-black/5 dark:bg-white/5">
                      <div className="flex-1">
                        <h4 className="font-semibold text-text-primary dark:text-white mb-1">Essential Cookies</h4>
                        <p className="text-sm text-text-secondary dark:text-white/70">
                          Required for the website to function properly. Cannot be disabled.
                        </p>
                      </div>
                      <div className="ml-4">
                        <input
                          type="checkbox"
                          checked={preferences.essential}
                          disabled
                          className="w-5 h-5 rounded-sm accent-accent cursor-not-allowed"
                          aria-label="Essential cookies (required)"
                        />
                      </div>
                    </div>

                    {/* Analytics Cookies */}
                    <div className="flex items-start justify-between p-4 rounded-xl bg-black/5 dark:bg-white/5">
                      <div className="flex-1">
                        <h4 className="font-semibold text-text-primary dark:text-white mb-1">Analytics Cookies</h4>
                        <p className="text-sm text-text-secondary dark:text-white/70">
                          Help us understand how visitors interact with our website.
                        </p>
                      </div>
                      <div className="ml-4">
                        <input
                          type="checkbox"
                          checked={preferences.analytics}
                          onChange={(e) => setPreferences({ ...preferences, analytics: e.target.checked })}
                          className="w-5 h-5 rounded-sm accent-accent cursor-pointer"
                          aria-label="Analytics cookies"
                        />
                      </div>
                    </div>

                    {/* Marketing Cookies */}
                    <div className="flex items-start justify-between p-4 rounded-xl bg-black/5 dark:bg-white/5">
                      <div className="flex-1">
                        <h4 className="font-semibold text-text-primary dark:text-white mb-1">Marketing Cookies</h4>
                        <p className="text-sm text-text-secondary dark:text-white/70">
                          Used to deliver personalized ads and track campaign performance.
                        </p>
                      </div>
                      <div className="ml-4">
                        <input
                          type="checkbox"
                          checked={preferences.marketing}
                          onChange={(e) => setPreferences({ ...preferences, marketing: e.target.checked })}
                          className="w-5 h-5 rounded-sm accent-accent cursor-pointer"
                          aria-label="Marketing cookies"
                        />
                      </div>
                    </div>
                  </div>
                </div>
                <div className="flex flex-col sm:flex-row gap-3">
                  <Button
                    onClick={handleAcceptSelected}
                    size="md"
                    className="flex-1"
                  >
                    Save Preferences
                  </Button>
                  <Button
                    onClick={() => setShowPreferences(false)}
                    variant="outline"
                    size="md"
                    className="flex-1"
                  >
                    Back
                  </Button>
                </div>
              </>
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
});

CookieConsent.displayName = 'CookieConsent';

export default CookieConsent;

