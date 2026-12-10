import { useEffect, useState } from 'react';
import { Share2, Smartphone, X, Download } from 'lucide-react';

type BeforeInstallPromptEvent = Event & {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>;
};

const KEY = 'tsr-install-dismissed';

export function InstallBanner() {
  const [deferred, setDeferred] = useState<BeforeInstallPromptEvent | null>(null);
  const [visible, setVisible] = useState(false);
  const [platform, setPlatform] = useState<'ios' | 'android' | 'other'>('other');

  useEffect(() => {
    if (localStorage.getItem(KEY)) return;
    const ua = window.navigator.userAgent.toLowerCase();
    if (/iphone|ipad|ipod/.test(ua)) setPlatform('ios');
    else if (/android/.test(ua)) setPlatform('android');

    const onPrompt = (e: Event) => {
      e.preventDefault();
      setDeferred(e as BeforeInstallPromptEvent);
      setVisible(true);
    };
    window.addEventListener('beforeinstallprompt', onPrompt);

    const standalone = window.matchMedia('(display-mode: standalone)').matches || (window.navigator as Navigator & { standalone?: boolean }).standalone === true;
    const timer = standalone ? null : setTimeout(() => setVisible((v) => v || !deferred), 2500);
    return () => {
      window.removeEventListener('beforeinstallprompt', onPrompt);
      if (timer) clearTimeout(timer);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const dismiss = () => {
    setVisible(false);
    localStorage.setItem(KEY, '1');
  };

  const install = async () => {
    if (deferred) {
      await deferred.prompt();
      dismiss();
    }
  };

  if (!visible) return null;

  return (
    <div className="px-4 pt-3">
      <div className="animate-banner-in rounded-xl bg-ink p-4 text-white shadow-card">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-start gap-3">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-jade-700">
              <Smartphone className="h-4 w-4" />
            </span>
            <div>
              <p className="text-sm font-semibold tracking-tight">Install App for Offline Trash-Truck Lookup</p>
              <p className="mt-1 text-xs leading-relaxed text-slate-300">
                {platform === 'ios' && (
                  <>In Safari: tap <Share2 className="inline h-3 w-3" /> Share → <strong>Add to Home Screen</strong>. Works offline on the street.</>
                )}
                {platform === 'android' && (
                  <>Tap <strong>Install App</strong> below (or Chrome menu → Install). Works offline on the street.</>
                )}
                {platform === 'other' && (
                  <>Add it to your home screen — it works fully offline, even at the trash truck.</>
                )}
              </p>
            </div>
          </div>
          <button onClick={dismiss} aria-label="Dismiss" className="shrink-0 rounded-full p-1.5 text-slate-400 hover:bg-white/10 hover:text-white transition-colors">
            <X className="h-4 w-4" />
          </button>
        </div>
        {platform === 'android' && deferred && (
          <button
            onClick={install}
            className="mt-3 flex w-full items-center justify-center gap-2 rounded-lg bg-jade-600 px-4 py-2 text-sm font-semibold text-white hover:bg-jade-700 transition-colors"
          >
            <Download className="h-4 w-4" /> Install App
          </button>
        )}
      </div>
    </div>
  );
}
