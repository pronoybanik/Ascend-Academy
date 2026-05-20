
import React from 'react';
import Link from 'next/link';
import { Rocket, Twitter, Linkedin, Github, Mail, MapPin, Phone } from 'lucide-react';

const footerLinks = {
  academy: [
    { name: 'About Us', href: '#about' },
    { name: 'Careers', href: '#' },
    { name: 'Success Stories', href: '#' },
    { name: 'Contact', href: '#' },
  ],
  learning: [
    { name: 'Beginner Track', href: '#courses' },
    { name: 'Intermediate Track', href: '#courses' },
    { name: 'Advanced Track', href: '#courses' },
    { name: 'AI Pathfinder', href: '#pathfinder' },
  ],
  support: [
    { name: 'Help Center', href: '#' },
    { name: 'Student Portal', href: '#' },
    { name: 'Refund Policy', href: '#' },
    { name: 'Privacy Policy', href: '#' },
  ],
};

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-primary text-primary-foreground pt-20 pb-10 border-t border-white/10">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="space-y-6">
            <div className="flex items-center gap-2">
              <div className="bg-white p-2 rounded-lg text-primary">
                <Rocket size={20} />
              </div>
              <span className="font-headline text-2xl font-bold tracking-tight text-white">
                Ascend<span className="text-secondary-foreground opacity-90">Academy</span>
              </span>
            </div>
            <p className="text-primary-foreground/70 leading-relaxed max-w-xs">
              Empowering the next generation of industry leaders through elite, track-based technical training and AI-driven career guidance.
            </p>
            <div className="flex items-center gap-4">
              <Link href="#" className="hover:text-secondary transition-colors"><Twitter size={20} /></Link>
              <Link href="#" className="hover:text-secondary transition-colors"><Linkedin size={20} /></Link>
              <Link href="#" className="hover:text-secondary transition-colors"><Github size={20} /></Link>
            </div>
          </div>

          <div>
            <h4 className="font-headline font-bold text-lg mb-6">Our Academy</h4>
            <ul className="space-y-4">
              {footerLinks.academy.map((link) => (
                <li key={link.name}>
                  <Link href={link.href} className="text-primary-foreground/70 hover:text-white transition-colors">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-headline font-bold text-lg mb-6">Learning</h4>
            <ul className="space-y-4">
              {footerLinks.learning.map((link) => (
                <li key={link.name}>
                  <Link href={link.href} className="text-primary-foreground/70 hover:text-white transition-colors">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-6">
            <h4 className="font-headline font-bold text-lg mb-6">Get in Touch</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-primary-foreground/70">
                <MapPin size={20} className="shrink-0 text-secondary" />
                <span>123 Excellence Blvd, Innovation Hub, CA 90210</span>
              </li>
              <li className="flex items-center gap-3 text-primary-foreground/70">
                <Phone size={20} className="shrink-0 text-secondary" />
                <span>+1 (800) ASCEND-NOW</span>
              </li>
              <li className="flex items-center gap-3 text-primary-foreground/70">
                <Mail size={20} className="shrink-0 text-secondary" />
                <span>admissions@ascendacademy.edu</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-10 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-primary-foreground/50">
          <p>© {currentYear} Ascend Academy. All rights reserved.</p>
          <div className="flex gap-6">
            <Link href="#" className="hover:text-white">Terms of Service</Link>
            <Link href="#" className="hover:text-white">Privacy Statement</Link>
            <Link href="#" className="hover:text-white">Accessibility</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
