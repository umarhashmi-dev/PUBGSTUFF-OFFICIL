
'use client';

import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { cn } from '@/lib/utils';

const WhatsAppIcon = () => (
    <svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 fill-current">
        <path d="M12.06 0C5.4 0 0 5.4 0 12.06c0 3.48 1.44 6.6 3.78 8.82L2.04 24l3.3-1.74c2.16 1.26 4.62 1.98 7.2 1.98h.06c6.66 0 12.06-5.4 12.06-12.06S18.72 0 12.06 0zm0 2.16c5.46 0 9.9 4.44 9.9 9.9 0 5.46-4.44 9.9-9.9 9.9h-.06c-2.34 0-4.56-.84-6.3-2.34l-.42-.36-4.62 2.46 2.52-4.5.3-.54c-1.68-1.8-2.64-4.14-2.64-6.66C2.16 6.6 6.6 2.16 12.06 2.16zm0 1.56c-4.5 0-8.16 3.66-8.16 8.16 0 2.22.9 4.26 2.4 5.76l.3.3.18.36.96 1.8-1.56 2.76 2.82-1.5.36.18c1.44.72 3.06 1.14 4.8 1.14h.06c4.5 0 8.16-3.66 8.16-8.16s-3.66-8.16-8.16-8.16zm4.38 10.86c-.24-.12-1.44-.72-1.68-.84-.24-.06-.42-.06-.6.06s-.66.84-.84 1.02c-.12.12-.3.18-.54.06s-1.02-.36-1.92-1.2c-.72-.66-1.2-1.44-1.32-1.68s0-.36.06-.48.24-.24.36-.36c.12-.12.18-.24.24-.42s.06-.3-.06-.42c-.06-.12-.6-1.44-.84-1.98-.18-.54-.42-.42-.6-.42h-.54c-.24 0-.6.06-.9.3s-1.2 1.14-1.2 2.76 1.2 3.18 1.38 3.42c.12.18 2.46 3.78 6 5.28s3.06 1.2 4.08 1.14c1.02-.06 3.18-.36 3.6-1.62.42-1.26.42-2.34.3-2.52s-.42-.24-.66-.36z" />
    </svg>
);

const DiscordIcon = () => (
    <svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 fill-current">
        <path d="M20.317 4.3698a19.7913 19.7913 0 0 0-4.8851-1.5152.0741.0741 0 0 0-.0785.0371c-.211.3753-.4464.8245-.6667 1.2675a18.1822 18.1822 0 0 0-5.2899 0c-.2203-.443-.4557-.8922-.6667-1.2675a.0741.0741 0 0 0-.0785-.0371 19.7913 19.7913 0 0 0-4.8851 1.5152.0629.0629 0 0 0-.0434.0628C.3274 11.4233 1.6387 15.637 4.1444 17.9252a.0741.0741 0 0 0 .0926.0076c.4221-.2587.8282-.5476 1.2081-.8651a.0741.0741 0 0 0-.0129-.1111c-.818-1.021-.9217-2.0366-.8675-3.0034a.0741.0741 0 0 1 .0228-.0628c.0228-.0126.0532-.0126.0759 0 .0228.0125.0456.0375.0684.0625.3283.4377.7275.8377 1.1963 1.2125a.0741.0741 0 0 0 .0926-.0075c.4221-.2587.8282-.5476 1.2081-.8651a.0741.0741 0 0 0 .0129-.1111c-.818-1.021-.9217-2.0366-.8675-3.0034a.0741.0741 0 0 1 .0228-.0628c.0228-.0126.0532-.0126.0759 0 .0228.0125.0456.0375.0684.0625.3283.4377.7275.8377 1.1963 1.2125a.0741.0741 0 0 0 .0926-.0075c.4221-.2587.8282-.5476 1.2081-.8651a.0741.0741 0 0 0 .0129-.1111c-.818-1.021-.9217-2.0366-.8675-3.0034a.0741.0741 0 0 1 .0228-.0628c.0228-.0126.0532-.0126.0759 0 .0228.0125.0456.0375.0684.0625.3283.4377.7275.8377 1.1963 1.2125a.0741.0741 0 0 0 .0926-.0075c.4221-.2587.8282-.5476 1.2081-.8651a.0741.0741 0 0 0 .0129-.1111c-.818-1.021-.9217-2.0366-.8675-3.0034a.0741.0741 0 0 1 .0228-.0628c.0228-.0125.0532-.0125.0759 0 .0228.0125.0456.0375.0684.0625a18.1822 18.1822 0 0 0 5.2899 0c-.2203.443-.4557.8922-.6667 1.2675a.0741.0741 0 0 0 .0785-.0371z"/>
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
          className="fixed bottom-4 left-1/2 -translate-x-1/2 z-50 w-[calc(100%-2rem)] max-w-4xl"
        >
          <div className="relative bg-white/80 backdrop-blur-sm rounded-2xl shadow-2xl border border-gray-200 overflow-hidden">
             <div className="absolute inset-0 bg-gradient-to-r from-purple-50/20 via-blue-50/20 to-indigo-50/20"></div>
             <div className="absolute inset-0 bg-[url('https://www.toptal.com/designers/subtlepatterns/uploads/dot-grid.png')] bg-repeat opacity-5"></div>
             
             <div className="relative p-4 sm:p-6">
                <Button variant="ghost" size="icon" onClick={handleClose} className="absolute top-2 right-2 h-8 w-8 rounded-full bg-black/5 hover:bg-black/10">
                    <X className="h-4 w-4 text-gray-500" />
                </Button>

                <div className="flex flex-col md:flex-row md:items-center md:gap-6">
                    <div className="flex-1 text-center md:text-left">
                        <h3 className="font-headline font-bold text-gray-900 text-lg sm:text-xl">Important Notice</h3>
                        <p className="text-sm text-gray-600 mt-1">
                            These are our only official contact channels. We are not responsible for any communication or payments made to other numbers or platforms.
                        </p>
                    </div>
                    <div className="mt-4 md:mt-0 flex-shrink-0 w-full md:w-auto">
                        <div className="flex flex-col sm:flex-row md:flex-col lg:flex-row gap-2">
                             <Button asChild variant="outline" className="w-full justify-center bg-transparent text-black border-gray-900 hover:bg-black hover:text-white hover-shimmer-button text-xs sm:text-sm">
                                <Link href="http://wa.me/+923021550385" target="_blank" rel="noopener noreferrer">
                                    <WhatsAppIcon />
                                    <span className="flex-1">Chat with Developer</span>
                                </Link>
                            </Button>
                            <Button asChild variant="outline" className="w-full justify-center bg-transparent text-black border-gray-900 hover:bg-black hover:text-white hover-shimmer-button text-xs sm:text-sm">
                                <Link href="http://wa.me/+923355448505" target="_blank" rel="noopener noreferrer">
                                    <WhatsAppIcon />
                                    <span className="flex-1">Chat with Support</span>
                                </Link>
                            </Button>
                            <Button asChild variant="outline" className="w-full justify-center bg-transparent text-black border-gray-900 hover:bg-black hover:text-white hover-shimmer-button text-xs sm:text-sm">
                                <Link href="https://discord.gg/PwbEZ7wa3v" target="_blank" rel="noopener noreferrer">
                                    <DiscordIcon />
                                    <span className="flex-1">Join our Discord</span>
                                </Link>
                            </Button>
                        </div>
                    </div>
                </div>
             </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
