
import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ArrowRight, BriefcaseBusiness, Clock3, Star, Users } from 'lucide-react';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export function Hero() {
  const heroImage = PlaceHolderImages.find(img => img.id === 'hero-bg');

  return (
    <section className="relative overflow-hidden pt-24 pb-14 sm:pt-28 sm:pb-16 lg:pt-32 lg:pb-20">
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-1/2 top-0 h-64 w-[36rem] -translate-x-1/2 rounded-full bg-primary/10 blur-3xl" />
        <div className="absolute -right-24 top-24 h-72 w-72 rounded-full bg-secondary/10 blur-3xl" />
      </div>

      <div className="container mx-auto grid items-center gap-10 px-4 lg:grid-cols-2 lg:gap-14">
        <div className="z-10 flex flex-col gap-6">
          <div className="inline-flex w-fit items-center gap-2 rounded-full bg-secondary/10 px-4 py-2 text-sm font-semibold text-secondary">
            <Star size={16} fill="currentColor" />
            <span>Career-Ready Professional Training</span>
          </div>

          <h1 className="font-headline text-4xl font-bold leading-tight text-primary sm:text-5xl lg:text-6xl xl:text-7xl">
            Build In-Demand Skills and <span className="text-secondary">Accelerate</span> Your Career
          </h1>

          <p className="max-w-xl font-body text-base leading-relaxed text-muted-foreground sm:text-lg lg:text-xl">
            Structured learning paths, mentor-led support, and practical projects that help you move from training to measurable career outcomes.
          </p>

          <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:gap-4">
            <Button size="lg" className="group h-12 px-6 text-base sm:h-14 sm:px-8 sm:text-lg" asChild>
              <Link href="#courses">
                Explore Courses
                <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
              </Link>
            </Button>

            <Button size="lg" variant="outline" className="h-12 px-6 text-base sm:h-14 sm:px-8 sm:text-lg" asChild>
              <Link href="#pathfinder">Free Skills Analysis</Link>
            </Button>
          </div>

          <div className="mt-2 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4">
            <div className="rounded-xl border border-border/80 bg-card/90 p-3 backdrop-blur-sm sm:p-4">
              <p className="text-2xl font-bold text-primary sm:text-3xl">10k+</p>
              <p className="text-xs font-medium text-muted-foreground sm:text-sm">Active Alumni</p>
            </div>
            <div className="rounded-xl border border-border/80 bg-card/90 p-3 backdrop-blur-sm sm:p-4">
              <p className="text-2xl font-bold text-primary sm:text-3xl">98%</p>
              <p className="text-xs font-medium text-muted-foreground sm:text-sm">Placement Rate</p>
            </div>
            <div className="col-span-2 rounded-xl border border-border/80 bg-card/90 p-3 backdrop-blur-sm sm:col-span-1 sm:p-4">
              <p className="text-2xl font-bold text-primary sm:text-3xl">45+</p>
              <p className="text-xs font-medium text-muted-foreground sm:text-sm">Industry Experts</p>
            </div>
          </div>

          <div className="mt-1 flex items-center gap-4 sm:gap-6">
            <div className="flex -space-x-3">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="h-9 w-9 overflow-hidden rounded-full border-2 border-background sm:h-10 sm:w-10">
                  <Image
                    src={`https://picsum.photos/seed/user${i}/100/100`}
                    alt="Student"
                    width={40}
                    height={40}
                  />
                </div>
              ))}
            </div>

            <p className="text-sm font-medium text-muted-foreground sm:text-base">
              Trusted by <span className="font-bold text-primary">10,000+</span> learners across industries
            </p>
          </div>
        </div>

        <div className="relative h-[360px] sm:h-[460px] lg:h-[600px]">
          <div className="absolute inset-0 -rotate-2 scale-105 rounded-3xl bg-primary/5" />
          <div className="absolute inset-0 rotate-2 rounded-3xl bg-secondary/10" />

          <div className="relative h-full w-full overflow-hidden rounded-2xl border-4 border-white shadow-2xl">
            <Image
              src={heroImage?.imageUrl || 'https://picsum.photos/seed/hero/1200/800'}
              alt={heroImage?.description || 'Education'}
              fill
              className="object-cover"
              priority
              data-ai-hint={heroImage?.imageHint}
            />
          </div>

          <div className="absolute -bottom-5 left-3 right-3 rounded-xl border border-border/80 bg-card/95 p-3 shadow-xl backdrop-blur-sm sm:left-6 sm:right-auto sm:w-[20rem] sm:p-4">
            <div className="flex items-start gap-3 sm:gap-4">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-secondary/10 text-secondary sm:h-12 sm:w-12">
                <BriefcaseBusiness size={20} />
              </div>
              <div>
                <p className="font-bold text-primary">Career Outcome Focused</p>
                <p className="text-xs text-muted-foreground sm:text-sm">Project portfolio, mock interviews, and hiring support</p>
              </div>
            </div>
          </div>

          <div className="absolute right-3 top-3 hidden rounded-xl border border-border/80 bg-card/95 p-3 shadow-lg backdrop-blur-sm sm:block">
            <div className="flex items-center gap-3 text-sm">
              <Users className="text-secondary" size={16} />
              <span className="font-semibold text-primary">Live mentor sessions</span>
            </div>
            <div className="mt-2 flex items-center gap-3 text-sm">
              <Clock3 className="text-secondary" size={16} />
              <span className="font-semibold text-primary">Flexible weekly schedule</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
