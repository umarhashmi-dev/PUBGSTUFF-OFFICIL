
'use client';
import Header from '@/components/landing/header';
import Footer from '@/components/landing/footer';
import { motion } from 'framer-motion';

export default function FreeToolsPage() {
  return (
    <div className="flex min-h-screen flex-col bg-gray-50">
      <Header />
      <main className="flex-1 pt-28 md:pt-32">
        <div className="container py-12">
            <div className="mx-auto max-w-3xl text-center">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
              >
                  <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl font-headline">
                      Free Tools
                  </h1>
                  <p className="mt-6 text-lg leading-8 text-muted-foreground">
                      Explore our collection of free tools to help you with your tasks. More tools coming soon!
                  </p>
              </motion.div>
            </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}

    