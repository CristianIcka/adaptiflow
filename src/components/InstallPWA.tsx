import React, { useState, useEffect } from 'react';
import { Download, X } from 'lucide-react';

export const InstallPWA: React.FC = () => {
  const [deferredPrompt, setDeferredPrompt] = useState<any>(null);
  const [showInstallPrompt, setShowInstallPrompt] = useState(false);
  const [isIOS, setIsIOS] = useState(false);
  const [isStandalone, setIsStandalone] = useState(false);

  useEffect(() => {
    // Detectar si ya está instalado como PWA
    if (window.matchMedia('(display-mode: standalone)').matches) {
      setIsStandalone(true);
      return;
    }

    // Detectar iOS
    const isIOSDevice = /iPad|iPhone|iPod/.test(navigator.userAgent) && !(window as any).MSStream;
    setIsIOS(isIOSDevice);

    // Evento para instalar PWA en Android/Chrome
    const handleBeforeInstallPrompt = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e);
      
      // Mostrar prompt después de 5 segundos
      setTimeout(() => {
        setShowInstallPrompt(true);
      }, 5000);
    };

    window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt);

    return () => {
      window.removeEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
    };
  }, []);

  const handleInstallClick = async () => {
    if (!deferredPrompt) return;
    
    deferredPrompt.prompt();
    const { outcome } = await deferredPrompt.userChoice;
    
    if (outcome === 'accepted') {
      console.log('Usuario aceptó instalar la PWA');
      setShowInstallPrompt(false);
    } else {
      console.log('Usuario rechazó instalar la PWA');
    }
    
    setDeferredPrompt(null);
  };

  const handleClosePrompt = () => {
    setShowInstallPrompt(false);
  };

  // No mostrar si ya está instalado o en iOS Safari sin soporte
  if (isStandalone || (!deferredPrompt && !isIOS)) {
    return null;
  }

  // Instrucciones para iOS
  if (isIOS && !isStandalone) {
    return (
      <div className="fixed bottom-4 left-4 right-4 bg-blue-600 text-white p-4 rounded-xl shadow-lg z-50 animate-fade-in">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-3">
            <Download className="w-6 h-6" />
            <h3 className="font-bold">Instalar AdaptiFlow</h3>
          </div>
          <button onClick={handleClosePrompt} className="p-1">
            <X className="w-5 h-5" />
          </button>
        </div>
        <p className="text-sm opacity-90">
          Toca <span className="font-bold">Compartir</span> → <span className="font-bold">Añadir a pantalla de inicio</span>
        </p>
      </div>
    );
  }

  // Prompt para Android/Chrome
  if (showInstallPrompt && deferredPrompt) {
    return (
      <div className="fixed bottom-4 left-4 right-4 bg-gradient-to-r from-blue-600 to-blue-700 text-white p-4 rounded-xl shadow-lg z-50 animate-fade-in">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-white/20 rounded-lg">
              <Download className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold">Instalar AdaptiFlow</h3>
              <p className="text-sm opacity-90">Para mejor experiencia</p>
            </div>
          </div>
          <button onClick={handleClosePrompt} className="p-1 hover:bg-white/20 rounded-full">
            <X className="w-5 h-5" />
          </button>
        </div>
        
        <div className="flex gap-3">
          <button
            onClick={handleInstallClick}
            className="flex-1 bg-white text-blue-600 font-bold py-2 px-4 rounded-lg hover:bg-gray-100 transition-colors"
          >
            Instalar App
          </button>
          <button
            onClick={handleClosePrompt}
            className="px-4 py-2 rounded-lg border border-white/30 hover:bg-white/10 transition-colors"
          >
            Ahora no
          </button>
        </div>
        
        <div className="mt-3 text-xs opacity-80 text-center">
          ✓ Funciona offline ✓ Notificaciones ✓ Sin descarga de Play Store
        </div>
      </div>
    );
  }

  return null;
};