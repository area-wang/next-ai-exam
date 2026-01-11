'use client';

import { useEffect, useState } from 'react';
import { Button } from './ui/Button';
import { Download, Bell, X } from 'lucide-react';

export function PWAInstaller() {
  const [deferredPrompt, setDeferredPrompt] = useState<any>(null);
  const [showInstallPrompt, setShowInstallPrompt] = useState(false);
  const [showNotificationPrompt, setShowNotificationPrompt] = useState(false);

  useEffect(() => {
    // Register Service Worker
    if ('serviceWorker' in navigator) {
      navigator.serviceWorker
        .register('/sw.js')
        .then((registration) => {
          console.log('Service Worker registered:', registration);
        })
        .catch((error) => {
          console.error('Service Worker registration failed:', error);
        });
    }

    // Listen for install prompt
    const handleBeforeInstallPrompt = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e);
      setShowInstallPrompt(true);
    };

    window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt);

    // Check notification permission
    if ('Notification' in window && Notification.permission === 'default') {
      // Show notification prompt after a delay
      setTimeout(() => {
        setShowNotificationPrompt(true);
      }, 5000);
    }

    return () => {
      window.removeEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
    };
  }, []);

  const handleInstallClick = async () => {
    if (!deferredPrompt) return;

    deferredPrompt.prompt();
    const { outcome } = await deferredPrompt.userChoice;
    
    if (outcome === 'accepted') {
      console.log('User accepted the install prompt');
    }
    
    setDeferredPrompt(null);
    setShowInstallPrompt(false);
  };

  const handleEnableNotifications = async () => {
    if (!('Notification' in window)) {
      alert('您的浏览器不支持通知功能');
      return;
    }

    const permission = await Notification.requestPermission();
    
    if (permission === 'granted') {
      console.log('Notification permission granted');
      
      // Subscribe to push notifications
      if ('serviceWorker' in navigator && 'PushManager' in window) {
        try {
          const registration = await navigator.serviceWorker.ready;
          // TODO: Subscribe to push notifications with your server
          console.log('Ready for push notifications');
        } catch (error) {
          console.error('Push subscription failed:', error);
        }
      }
    }
    
    setShowNotificationPrompt(false);
  };

  return (
    <>
      {/* Install App Prompt */}
      {showInstallPrompt && (
        <div className="fixed bottom-4 left-4 right-4 sm:left-auto sm:right-4 sm:w-96 z-50">
          <div className="rounded-lg shadow-lg p-4" style={{ backgroundColor: 'var(--card-bg)', border: '1px solid var(--border)' }}>
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg flex items-center justify-center" style={{ backgroundColor: 'var(--primary)' }}>
                  <Download className="h-6 w-6 text-white" />
                </div>
                <div>
                  <h3 className="font-semibold">安装应用</h3>
                  <p className="text-sm" style={{ color: 'var(--text)' }}>
                    安装到主屏幕，随时随地学习
                  </p>
                </div>
              </div>
              <button
                onClick={() => setShowInstallPrompt(false)}
                className="p-1 rounded hover:bg-gray-100"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="flex gap-2">
              <Button
                variant="outline"
                size="sm"
                className="flex-1"
                onClick={() => setShowInstallPrompt(false)}
              >
                稍后
              </Button>
              <Button
                variant="primary"
                size="sm"
                className="flex-1"
                onClick={handleInstallClick}
              >
                安装
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* Enable Notifications Prompt */}
      {showNotificationPrompt && (
        <div className="fixed bottom-4 left-4 right-4 sm:left-auto sm:right-4 sm:w-96 z-50">
          <div className="rounded-lg shadow-lg p-4" style={{ backgroundColor: 'var(--card-bg)', border: '1px solid var(--border)' }}>
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg flex items-center justify-center" style={{ backgroundColor: 'var(--primary)' }}>
                  <Bell className="h-6 w-6 text-white" />
                </div>
                <div>
                  <h3 className="font-semibold">开启通知</h3>
                  <p className="text-sm" style={{ color: 'var(--text)' }}>
                    及时接收学习提醒和重要消息
                  </p>
                </div>
              </div>
              <button
                onClick={() => setShowNotificationPrompt(false)}
                className="p-1 rounded hover:bg-gray-100"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="flex gap-2">
              <Button
                variant="outline"
                size="sm"
                className="flex-1"
                onClick={() => setShowNotificationPrompt(false)}
              >
                稍后
              </Button>
              <Button
                variant="primary"
                size="sm"
                className="flex-1"
                onClick={handleEnableNotifications}
              >
                开启
              </Button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
