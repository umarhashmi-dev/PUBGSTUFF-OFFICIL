
'use client';

import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Phone, AlertTriangle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Logo } from '@/components/logo';
import Link from 'next/link';

const WhatsAppIcon = () => (
    <svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 fill-current">
        <path d="M12.06 0C5.4 0 0 5.4 0 12.06c0 3.48 1.44 6.6 3.78 8.82L2.04 24l3.3-1.74c2.16 1.26 4.62 1.98 7.2 1.98h.06c6.66 0 12.06-5.4 12.06-12.06S18.72 0 12.06 0zm0 2.16c5.46 0 9.9 4.44 9.9 9.9 0 5.46-4.44 9.9-9.9 9.9h-.06c-2.34 0-4.56-.84-6.3-2.34l-.42-.36-4.62 2.46 2.52-4.5.3-.54c-1.68-1.8-2.64-4.14-2.64-6.66C2.16 6.6 6.6 2.16 12.06 2.16zm0 1.56c-4.5 0-8.16 3.66-8.16 8.16 0 2.22.9 4.26 2.4 5.76l.3.3.18.36.96 1.8-1.56 2.76 2.82-1.5.36.18c1.44.72 3.06 1.14 4.8 1.14h.06c4.5 0 8.16-3.66 8.16-8.16s-3.66-8.16-8.16-8.16zm4.38 10.86c-.24-.12-1.44-.72-1.68-.84-.24-.06-.42-.06-.6.06s-.66.84-.84 1.02c-.12.12-.3.18-.54.06s-1.02-.36-1.92-1.2c-.72-.66-1.2-1.44-1.32-1.68s0-.36.06-.48.24-.24.36-.36c.12-.12.18-.24.24-.42s.06-.3-.06-.42c-.06-.12-.6-1.44-.84-1.98-.18-.54-.42-.42-.6-.42h-.54c-.24 0-.6.06-.9.3s-1.2 1.14-1.2 2.76 1.2 3.18 1.38 3.42c.12.18 2.46 3.78 6 5.28s3.06 1.2 4.08 1.14c1.02-.06 3.18-.36 3.6-1.62.42-1.26.42-2.34.3-2.52s-.42-.24-.66-.36z" />
    </svg>
);

export default function NotificationPopup() {
  const [isOpen, setIsOpen] = React.useState(false);

  React.useEffect(() => {
    const hasBeenDismissed = sessionStorage.getItem('notificationDismissed');
    if (!hasBeenDismissed) {
      const timer = setTimeout(() => {
        setIsOpen(true);
      }, 1500); // 1.5-second delay
      return () => clearTimeout(timer);
    }
  }, []);

  const handleClose = () => {
    setIsOpen(false);
    sessionStorage.setItem('notificationDismissed', 'true');
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: 100 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 100 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="fixed bottom-4 left-4 right-4 sm:left-auto sm:right-6 sm:w-full sm:max-w-md z-50"
        >
          <div className="relative w-full bg-white rounded-2xl shadow-2xl border border-gray-200 overflow-hidden">
            <div className="p-5">
              <div className="flex justify-between items-start mb-3">
                <Logo />
                <Button variant="ghost" size="icon" onClick={handleClose} className="-mr-2 -mt-2 h-8 w-8 rounded-full">
                    <X className="h-4 w-4 text-gray-400" />
                </Button>
              </div>

              <div className="flex">
                  <div className="flex-shrink-0 pt-1">
                      <AlertTriangle className="h-5 w-5 text-yellow-500" aria-hidden="true" />
                  </div>
                  <div className="ml-3">
                      <h3 className="font-headline font-semibold text-gray-900">Important Notice</h3>
                      <p className="text-sm text-gray-600 mt-1">
                      These are our only official numbers. We are not responsible for any communication or payments made to other numbers.
                      </p>
                  </div>
              </div>

              <div className="mt-4 space-y-2">
                  <Button asChild className="w-full justify-start" variant="outline">
                      <Link href="http://wa.me/+923021550385" target="_blank" rel="noopener noreferrer">
                          <WhatsAppIcon />
                          <span className="flex-1 text-center">Chat with Developer</span>
                      </Link>
                  </Button>
                  <Button asChild className="w-full justify-start" variant="outline">
                      <Link href="http://wa.me/+923355448505" target="_blank" rel="noopener noreferrer">
                          <WhatsAppIcon />
                          <span className="flex-1 text-center">Chat with Support</span>
                      </Link>
                  </Button>
              </div>

            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
