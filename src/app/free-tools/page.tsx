'use client';
import Header from '@/components/landing/header';
import Footer from '@/components/landing/footer';
import { motion } from 'framer-motion';
import { Card, CardContent } from '@/components/ui/card';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Download, Star, Tag } from 'lucide-react';
import { CountdownTimer } from '@/components/countdown-timer';
import Link from 'next/link';

const freeTools = [
  {
    title: 'AI Content Idea Generator',
    category: 'AI Tool',
    imageUrl: 'https://picsum.photos/600/400',
    aiHint: 'abstract brain AI',
    href: '/ai-tools',
  },
  {
    title: 'SEO Keyword Rank Checker',
    category: 'SEO Tool',
    imageUrl: 'https://picsum.photos/600/400',
    aiHint: 'data analytics chart',
    href: '#',
  },
  {
    title: 'Image Background Remover',
    category: 'Image Editor',
    imageUrl: 'https://picsum.photos/600/400',
    aiHint: 'photo editing interface',
    href: '#',
  },
  {
    title: 'Text-to-Speech Converter',
    category: 'Audio Tool',
    imageUrl: 'https://picsum.photos/600/400',
    aiHint: 'sound waves audio',
    href: '#',
  },
];

export default function FreeToolsPage() {
  const nextWeek = new Date();
  nextWeek.setDate(nextWeek.getDate() + 7);

  return (
    <div className="flex min-h-screen flex-col bg-gray-50">
      <Header />
      <main className="flex-1">
        <section className="relative pt-28 md:pt-32 pb-12 md:pb-16 bg-primary text-primary-foreground">
          <div className="absolute inset-0 bg-[url('https://www.toptal.com/designers/subtlepatterns/uploads/dot-grid.png')] bg-repeat opacity-10"></div>
          <div className="container relative z-10 text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight font-headline">
                Free Tools of the Week
              </h1>
              <p className="mt-4 text-lg md:text-xl max-w-2xl mx-auto leading-8 text-primary-foreground/80">
                Download these exclusive tools before they are gone. New tools every week!
              </p>
              <div className="mt-8 flex justify-center">
                <CountdownTimer targetDate={nextWeek.toISOString()} />
              </div>
            </motion.div>
          </div>
        </section>

        <section className="py-16 md:py-24">
            <div className="container">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                    {freeTools.map((tool, index) => (
                         <Card key={index} className="group overflow-hidden rounded-xl border shadow-sm hover:shadow-lg transition-all duration-300 bg-white">
                            <Link href={tool.href}>
                                <div className="aspect-video relative">
                                    <Image
                                        src={tool.imageUrl}
                                        alt={tool.title}
                                        fill
                                        className="object-cover transition-transform duration-300 group-hover:scale-105"
                                        data-ai-hint={tool.aiHint}
                                    />
                                    <div className="absolute top-3 right-3 bg-green-500 text-white text-xs font-bold px-2.5 py-1 rounded-full">
                                        FREE
                                    </div>
                                </div>
                            </Link>
                            <CardContent className="p-4">
                                <h3 className="font-semibold font-headline text-gray-800 group-hover:text-primary transition-colors h-12">
                                    <Link href={tool.href}>{tool.title}</Link>
                                </h3>
                                <div className="mt-3 flex items-center justify-between text-sm text-muted-foreground">
                                    <div className="flex items-center gap-1.5">
                                        <Tag className="h-4 w-4" />
                                        <span>{tool.category}</span>
                                    </div>
                                     <div className="flex items-center gap-0.5 text-gray-400">
                                        <Star className="w-4 h-4" />
                                        <Star className="w-4 h-4" />
                                        <Star className="w-4 h-4" />
                                        <Star className="w-4 h-4" />
                                        <Star className="w-4 h-4" />
                                    </div>
                                </div>
                                <Button asChild className="w-full mt-4 hover-shimmer-button">
                                    <Link href={tool.href}>
                                        <Download className="mr-2 h-4 w-4" />
                                        Get Tool
                                    </Link>
                                </Button>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
