import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Layers, Zap, Code, Shield, Activity, Users, FileText, Award } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';

const CHAPTERS = [
  {
    id: 'cs',
    name: 'Computer Society',
    acronym: 'CS',
    icon: Code,
    description: 'Empowering the builders of tomorrow with cutting-edge computing knowledge, from AI to software engineering.',
    color: 'text-ieee-blue',
  },
  {
    id: 'pes',
    name: 'Power & Energy Society',
    acronym: 'PES',
    icon: Zap,
    description: 'Advancing the reliable, resilient, and sustainable delivery of electrical energy worldwide.',
    color: 'text-ieee-green-dark',
  },
  {
    id: 'wie',
    name: 'Women in Engineering',
    acronym: 'WIE',
    icon: Shield,
    description: 'Promoting female engineers and scientists worldwide, and inspiring girls to follow academic interests in a career in engineering.',
    color: 'text-ieee-purple',
  },
  {
    id: 'ras',
    name: 'Robotics & Automation',
    acronym: 'RAS',
    icon: Layers,
    description: 'Fostering the development and facilitation of robotics and automation technologies.',
    color: 'text-ieee-orange',
  },
  {
    id: 'sensor',
    name: 'Sensor Council',
    acronym: 'Sensor',
    icon: Activity,
    description: 'Focusing on the theory, design, fabrication, manufacturing, and application of devices for sensing and transducing physical, chemical, and biological phenomena.',
    color: 'text-ieee-teal',
  }
];

export default function ChaptersPage() {
  return (
    <>
      <Helmet>
        <title>Our Chapters — IEEE Student Branch</title>
        <meta
          name="description"
          content="Explore the various chapters and affinity groups within our IEEE Student Branch."
        />
      </Helmet>

      {/* Hero Section */}
      <section className="bg-ieee-blue py-16 text-center text-white md:py-20 relative overflow-hidden">
        <div className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rotate-45 bg-white/5" aria-hidden="true" />
        <div className="pointer-events-none absolute -bottom-16 right-48 h-64 w-64 rotate-12 bg-ieee-navy/30" aria-hidden="true" />

        <div className="relative mx-auto max-w-[1440px] px-4 md:px-8 lg:px-16">
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
          >
            <h1 className="mb-4 text-4xl font-black tracking-tight text-white md:text-5xl lg:text-6xl">
              Our Technical Chapters
            </h1>
            <p className="mx-auto max-w-2xl text-lg text-white/80">
              Dive deep into specific domains of technology, connect with experts, and participate in specialized events through our technical chapters and affinity groups.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Chapters Grid */}
      <section className="py-16 md:py-20" aria-labelledby="chapters-heading">
        <div className="mx-auto max-w-[1440px] px-4 md:px-8 lg:px-16">
          <h2 id="chapters-heading" className="sr-only">
            Active Chapters
          </h2>
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-2">
            {CHAPTERS.map(({ id, name, acronym, icon: Icon, description, color }, i) => (
              <motion.div
                key={id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.12 }}
              >
                <Card className="h-full border border-slate-200 shadow-sm transition-shadow duration-200 hover:shadow-lg focus-within:ring-2 focus-within:ring-ieee-blue">
                  <CardHeader className="flex flex-row items-center gap-4">
                    <div className={`p-4 rounded-full bg-slate-100 ${color}`}>
                      <Icon className="h-8 w-8" aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold text-ieee-navy">IEEE {name}</h3>
                      <p className="text-sm font-semibold tracking-wide text-slate-500">{acronym} Chapter</p>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-base leading-relaxed text-slate-600 mb-6">{description}</p>
                    <Button asChild variant="outline" className="w-full sm:w-auto">
                      <Link to={id === 'sensor' ? '/chapters/sensor' : '/coming-soon'}>
                        Learn More about {acronym}
                      </Link>
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Join CTA */}
      <section className="bg-slate-50 py-16 text-center" aria-label="Start a new chapter">
        <div className="mx-auto max-w-3xl px-4 md:px-8">
          <h2 className="mb-4 text-3xl font-black text-ieee-navy">
            Looking for something else?
          </h2>
          <p className="mb-8 text-base leading-relaxed text-slate-600">
            Don't see a chapter for your technical interest? We are always looking to expand our scope. If you have a group of passionate students ready to start a new IEEE technical chapter, let us know!
          </p>
          <Button asChild className="rounded-full bg-ieee-blue px-8 py-3 text-white font-bold hover:bg-ieee-navy">
            <Link to="/contact">Pitch a New Chapter</Link>
          </Button>
        </div>
      </section>
    </>
  );
}
