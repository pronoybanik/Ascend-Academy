
import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ArrowRight, Star } from 'lucide-react';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export function Hero() {
  const heroImage = PlaceHolderImages.find(img => img.id === 'hero-bg');

  return (
    <section className="relative min-h-[90vh] flex items-center pt-20 overflow-hidden">
      <div className="container mx-auto px-4 grid lg:grid-cols-2 gap-12 items-center">
        <div className="z-10 flex flex-col gap-6 animate-fade-in-up">
          <div className="inline-flex items-center gap-2 bg-secondary/10 text-secondary px-4 py-2 rounded-full text-sm font-semibold w-fit">
            <Star size={16} fill="currentColor" />
            <span>Top-Rated Professional Training</span>
          </div>
          <h1 className="font-headline text-5xl md:text-6xl xl:text-7xl font-bold leading-tight text-primary">
            Master the Skills to <span className="text-secondary">Ascend</span> Your Career
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground max-w-xl font-body leading-relaxed">
            From fundamentals to advanced mastery, our curriculum is designed to transform potential into professional excellence.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 pt-4">
            <Button size="lg" className="h-14 px-8 text-lg group" asChild>
              <Link href="#courses">
                Explore Courses
                <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
              </Link>
            </Button>
            <Button size="lg" variant="outline" className="h-14 px-8 text-lg" asChild>
              <Link href="#pathfinder">Free Skills Analysis</Link>
            </Button>
          </div>
          <div className="flex items-center gap-6 mt-4">
            <div className="flex -space-x-3">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="w-10 h-10 rounded-full border-2 border-background overflow-hidden">
                  <Image 
                    src={`https://picsum.photos/seed/user${i}/100/100`} 
                    alt="Student" 
                    width={40} 
                    height={40} 
                  />
                </div>
              ))}
            </div>
            <p className="text-sm font-medium text-muted-foreground">
              Joined by <span className="text-primary font-bold">10,000+</span> alumni
            </p>
          </div>
        </div>

        <div className="relative h-[500px] lg:h-[600px] animate-fade-in-up delay-200">
          <div className="absolute inset-0 bg-primary/5 rounded-3xl -rotate-2 transform scale-105"></div>
          <div className="absolute inset-0 bg-secondary/10 rounded-3xl rotate-2 transform"></div>
          <div className="relative h-full w-full rounded-2xl overflow-hidden shadow-2xl border-4 border-white">
            <Image
              src={heroImage?.imageUrl || 'https://picsum.photos/seed/hero/1200/800'}
              alt={heroImage?.description || 'Education'}
              fill
              className="object-cover"
              priority
              data-ai-hint={heroImage?.imageHint}
            />
          </div>
          
          {/* Floating Card */}
          <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-xl shadow-xl flex items-center gap-4 animate-bounce duration-[3000ms] md:flex hidden">
            <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center text-green-600">
              <Star fill="currentColor" />
            </div>
            <div>
              <p className="font-bold text-primary">98% Success Rate</p>
              <p className="text-xs text-muted-foreground">Graduates hired in 3 months</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
