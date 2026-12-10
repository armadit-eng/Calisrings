import React, { useState } from 'react';
import { Download, Smartphone, WifiOff, X } from 'lucide-react';
import { useOnlineStatus, usePWAInstall } from '../hooks/usePWAInstall';

export const PWAInstallButton: React.FC = () => {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [showGuide, setShowGuide] = useState(false);

  if (isInstalled) {
    return null;
  }

  if (isInstallable) {
    return (
      <button
        type="button"
        onClick={install}
        className="px-5 py-3 bg-[#141413] text-[#C4F500] text-sm font-bold inline-flex items-center justify-center gap-2 hover:bg-[#2a2a28] transition-colors whitespace-nowrap cursor-pointer no-print"
      >
        <Download className="w-4 h-4" aria-hidden="true" />
        Install ke HP (PWA)
      </button>
    );
  }

  return (
    <>
      <button
        type="button"
        onClick={() => setShowGuide(true)}
        className="px-5 py-3 bg-white border border-[#E2E2DC] hover:border-[#141413] text-[#141413] text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors whitespace-nowrap cursor-pointer no-print"
      >
        <Smartphone className="w-4 h-4" aria-hidden="true" />
        Cara Install di Android
      </button>

      {showGuide && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 no-print"
          role="dialog"
          aria-modal="true"
          aria-labelledby="install-guide-title"
        >
          <div className="w-full max-w-md bg-white border border-[#141413] p-6 space-y-4">
            <div className="flex items-start justify-between gap-4">
              <h3
                id="install-guide-title"
                className="font-display text-xl font-extrabold text-[#141413]"
              >
                {isIOS
                  ? 'Install di iPhone / iPad'
                  : 'Install CALIS RINGS di Android 7+'}
              </h3>
              <button
                type="button"
                onClick={() => setShowGuide(false)}
                className="p-1 text-[#575753] hover:text-[#141413] cursor-pointer"
                aria-label="Tutup panduan"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {isIOS ? (
              <ol className="space-y-2 text-sm text-[#575753] list-decimal pl-5 leading-relaxed">
                <li>
                  Buka halaman ini di <strong>Safari</strong>, lalu ketuk tombol{' '}
                  <strong>Share</strong> di bar bawah.
                </li>
                <li>
                  Pilih <strong>Add to Home Screen</strong> agar berjalan
                  seperti aplikasi offline.
                </li>
              </ol>
            ) : (
              <div className="space-y-3 text-sm text-[#575753] leading-relaxed">
                <p>
                  <strong className="text-[#141413]">
                    1. Langsung lewat Chrome (PWA, Android 7+):
                  </strong>{' '}
                  Buka link aplikasi di Chrome Android → ketuk menu titik tiga
                  (⋮) → pilih <strong>Install app / Tambahkan ke layar utama</strong>.
                </p>
                <p>
                  <strong className="text-[#141413]">
                    2. Lewat File APK dari GitHub Release:
                  </strong>{' '}
                  Setelah commit terbaru di-push ke GitHub, buka tab{' '}
                  <strong>Actions / Releases</strong> di repo GitHub Anda untuk
                  mengunduh file <code className="font-mono text-xs">CALIS-RINGS-android7.apk</code>.
                </p>
              </div>
            )}

            <button
              type="button"
              onClick={() => setShowGuide(false)}
              className="w-full py-2.5 bg-[#C4F500] border border-[#141413] text-[#141413] text-xs font-bold cursor-pointer"
            >
              Mengerti
            </button>
          </div>
        </div>
      )}
    </>
  );
};

export const OfflineIndicator: React.FC = () => {
  const isOnline = useOnlineStatus();

  if (isOnline) return null;

  return (
    <div className="fixed bottom-4 left-4 z-50 flex items-center gap-2 bg-[#141413] text-[#C4F500] border border-[#C4F500] px-3.5 py-2 text-xs font-mono font-semibold no-print">
      <WifiOff className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
      Mode Offline — Menggunakan data tersimpan
    </div>
  );
};
