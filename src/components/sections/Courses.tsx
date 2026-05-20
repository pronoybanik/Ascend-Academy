
'use client';

import React from 'react';
import Image from 'next/image';
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Clock, DollarSign, ArrowRight, CheckCircle, Award } from 'lucide-react';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const courseData = [
  {
    id: 'beginner',
    title: 'Foundations of Digital Creation',
    track: 'Beginner',
    duration: '8 Weeks',
    fee: '$299',
    description: 'Perfect for those starting from scratch. Learn core principles, basic tools, and industry workflows.',
    features: ['No prerequisites', 'Fundamental theory', 'Weekly assignments'],
    imageId: 'course-beginner',
    accent: 'bg-green-100 text-green-700',
  },
  {
    id: 'intermediate',
    title: 'Professional Mastery & Logic',
    track: 'Intermediate',
    duration: '12 Weeks',
    fee: '$599',
    description: 'Deepen your expertise with complex projects, data analysis, and advanced methodology.',
    features: ['Intermediate projects', 'Expert feedback', 'Portfolio building'],
    imageId: 'course-intermediate',
    accent: 'bg-blue-100 text-blue-700',
    popular: true,
  },
  {
    id: 'advanced',
    title: 'Executive Architecture & Strategy',
    track: 'Advanced',
    duration: '16 Weeks',
    fee: '$999',
    description: 'Designed for leaders. Master architectural patterns, strategic scaling, and high-performance systems.',
    features: ['Real-world scaling', 'Leadership focus', 'Certification prep'],
    imageId: 'course-advanced',
    accent: 'bg-purple-100 text-purple-700',
  },
];

export function Courses() {
  return (
    <section id="courses" className="py-24">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="font-headline text-4xl font-bold text-primary mb-6">Our Course Matrix</h2>
          <p className="text-lg text-muted-foreground font-body">
            Structured learning paths designed by industry veterans to take you from foundational knowledge to executive expertise.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {courseData.map((course) => {
            const placeholder = PlaceHolderImages.find(img => img.id === course.imageId);
            
            return (
              <Card 
                key={course.id} 
                className={`relative flex flex-col h-full border-2 transition-all duration-300 hover:shadow-2xl hover:-translate-y-2 overflow-hidden ${course.popular ? 'border-secondary' : 'border-border'}`}
              >
                {course.popular && (
                  <div className="absolute top-0 right-0 z-10">
                    <div className="bg-secondary text-white text-[10px] font-bold uppercase tracking-widest py-1 px-4 transform rotate-45 translate-x-[30%] translate-y-[50%] shadow-lg">
                      Most Popular
                    </div>
                  </div>
                )}
                
                <div className="relative h-56 w-full overflow-hidden">
                  <Image
                    src={placeholder?.imageUrl || 'https://picsum.photos/seed/course/600/400'}
                    alt={course.title}
                    fill
                    className="object-cover"
                    data-ai-hint={placeholder?.imageHint}
                  />
                  <div className="absolute bottom-4 left-4">
                    <Badge className={course.accent}>{course.track}</Badge>
                  </div>
                </div>

                <CardHeader className="pt-6">
                  <div className="flex justify-between items-start mb-2">
                    <div className="flex items-center gap-1 text-sm text-muted-foreground font-medium">
                      <Clock size={16} />
                      {course.duration}
                    </div>
                    <div className="flex items-center gap-1 text-lg font-bold text-secondary">
                      <DollarSign size={18} />
                      {course.fee}
                    </div>
                  </div>
                  <CardTitle className="font-headline text-xl leading-tight text-primary">
                    {course.title}
                  </CardTitle>
                </CardHeader>

                <CardContent className="flex-grow space-y-6">
                  <p className="text-muted-foreground line-clamp-3">
                    {course.description}
                  </p>
                  <ul className="space-y-2">
                    {course.features.map((feature, i) => (
                      <li key={i} className="flex items-center gap-2 text-sm text-foreground/80">
                        <CheckCircle size={14} className="text-secondary" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </CardContent>

                <CardFooter className="pt-0 pb-8 px-6">
                  <Button className="w-full group" variant={course.popular ? 'default' : 'outline'}>
                    Enroll Today
                    <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </CardFooter>
              </Card>
            );
          })}
        </div>

        <div className="mt-20 p-10 bg-primary rounded-3xl text-primary-foreground relative overflow-hidden group">
          <div className="absolute top-0 right-0 -mt-10 -mr-10 w-40 h-40 bg-white/10 rounded-full blur-3xl transition-transform group-hover:scale-150 duration-700"></div>
          <div className="relative flex flex-col md:flex-row items-center justify-between gap-8 text-center md:text-left">
            <div className="space-y-4">
              <h3 className="text-3xl font-headline font-bold">Ready to Start Your Journey?</h3>
              <p className="text-primary-foreground/80 max-w-lg">
                Gain access to live workshops, lifetime curriculum updates, and a vibrant community of fellow learners.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" variant="secondary" className="h-14 px-8 font-bold">
                Get Bulk Enrollment Discount
              </Button>
              <div className="flex items-center justify-center gap-2 bg-white/10 px-6 py-4 rounded-xl backdrop-blur-sm">
                <Award className="text-secondary" />
                <span className="font-medium">Industry Certified</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
