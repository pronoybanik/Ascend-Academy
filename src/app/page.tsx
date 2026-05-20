
import { Navbar } from '@/components/layout/Navbar';
import { Hero } from '@/components/sections/Hero';
import { Courses } from '@/components/sections/Courses';
import { Pathfinder } from '@/components/sections/Pathfinder';
import { Footer } from '@/components/layout/Footer';

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col bg-background">
      <Navbar />
      <Hero />
      <Courses />
      <Pathfinder />
      
      {/* Testimonials Placeholder Section */}
      <section id="testimonials" className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="font-headline text-4xl font-bold text-primary mb-4">Student Success</h2>
            <p className="text-muted-foreground">Hear from graduates who transformed their careers at Ascend Academy.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[1, 2, 3].map((i) => (
              <div key={i} className="p-8 rounded-2xl bg-muted/20 border border-border">
                <div className="flex gap-1 text-secondary mb-4">
                  {[1, 2, 3, 4, 5].map(s => <span key={s}>★</span>)}
                </div>
                <p className="italic text-foreground/80 mb-6">
                  "The {i === 1 ? 'Beginner' : i === 2 ? 'Intermediate' : 'Advanced'} track completely changed my perspective on engineering. The mentors were world-class."
                </p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-primary/20" />
                  <div>
                    <p className="font-bold text-primary">Alex Johnson</p>
                    <p className="text-xs text-muted-foreground">Senior Analyst @ TechCorp</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
