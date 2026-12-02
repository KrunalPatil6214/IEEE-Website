// ─── Imports ──────────────────────────────────────────────────────────────────
import React, { useEffect, useRef, useMemo, memo } from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';

// shadcn/ui
import { Button } from '@/components/ui/button';
import { Card, CardFooter, CardHeader } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Alert, AlertTitle, AlertDescription } from '@/components/ui/alert';
import { Skeleton } from '@/components/ui/skeleton';


import { BlurFade } from '@/components/ui/blur-fade';

import { NumberTicker } from '@/components/ui/number-ticker';

// Lucide
import { 
  Calendar, 
  ArrowRight, 
  Globe, 
  Users, 
  Award, 
  MapPin, 
  Clock, 
  AlertCircle,
  BookOpen,
  Zap,
  Network
} from 'lucide-react';

// Types & hooks
import { usePayload } from '@/hooks/usePayload';
import type { 
  PayloadEvent, 
  PayloadBlogPost, 
  PayloadListResponse 
} from '@/types/payload';

// ─── Module-level constants ───────────────────────────────────────────────────
const EVENTS_ENDPOINT = '/api/events?where[_status][equals]=published&sort=-eventDate&limit=3&depth=1';
const BLOG_ENDPOINT = '/api/blog-posts?where[_status][equals]=published&sort=-publishedDate&limit=2&depth=1';

const SECTION_PADDING = 'py-20 md:py-32';
const CONTAINER_CLASS = 'max-w-7xl mx-auto px-4 sm:px-6 md:px-8 lg:px-16';
const CARD_IMAGE_CLASS = 'aspect-video w-full object-cover rounded-t-lg';

const STATS_DATA =[
  { id: 'members', label: 'ACTIVE MEMBERS', value: 420, suffix: '+', icon: Users },
  { id: 'events', label: 'EVENTS HOSTED', value: 40, suffix: '+', icon: Calendar },
  { id: 'years', label: 'YEARS ACTIVE', value: 12, suffix: '', icon: Award },
  { id: 'countries', label: 'GLOBAL REACH', value: 15, suffix: ' Countries', icon: Globe },
];

const FRAME_COUNT = 250;
const FRAME_PATH_TEMPLATE = (index: number) => `/assets/frames/frame_${index.toString().padStart(4, '0')}.webp`;

// ─── Utility Components for Parallax & Storytelling ───────────────────────────

/**
 * Reusable Parallax Wrapper
 * Shifts the children on the Y-axis relative to scroll position.
 */
const ParallaxWrapper = ({ 
  children, 
  offset = 50, 
  className = "" 
}: { 
  children: React.ReactNode; 
  offset?: number; 
  className?: string;
}) => {
  const prefersReducedMotion = useReducedMotion();
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  // If user prefers reduced motion, disable the parallax math
  const y = useTransform(scrollYProgress, [0, 1], prefersReducedMotion ?[0, 0] : [offset, -offset]);

  return (
    <motion.div ref={ref} style={{ y }} className={className}>
      {children}
    </motion.div>
  );
};

// ─── Sub-components ───────────────────────────────────────────────────────────

/**
 * Chapter 1: The Spark (3D Canvas Hero)
 * Story Rule: The Hook. Start with a single point of focus that expands.
 */
const StorytellingHero = memo(function StorytellingHero() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLElement>(null);
  const imagesRef = useRef<HTMLImageElement[]>([]);
  const prefersReducedMotion = useReducedMotion();

  // Parallax for the Hero Text (Fades out and moves up as you scroll)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });
  const textOpacity = useTransform(scrollYProgress, [0, 0.4], [1, 0]);
  const textY = useTransform(scrollYProgress, [0, 0.4], [0, -100]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const context = canvas.getContext('2d');
    if (!context) return;

    canvas.width = 1920;
    canvas.height = 1080;

    const firstFrame = new Image();
    firstFrame.src = FRAME_PATH_TEMPLATE(1);
    firstFrame.onload = () => {
      context.clearRect(0, 0, canvas.width, canvas.height);
      context.drawImage(firstFrame, 0, 0, canvas.width, canvas.height);
    };

    if (prefersReducedMotion) return;

    imagesRef.current[0] = firstFrame;

    const preloadImages = () => {
      for (let i = 2; i <= FRAME_COUNT; i++) {
        const img = new Image();
        img.src = FRAME_PATH_TEMPLATE(i);
        imagesRef.current[i - 1] = img;
      }
    };

    if (document.readyState === 'complete') {
      preloadImages();
    } else {
      window.addEventListener('load', preloadImages);
    }

    const handleScroll = () => {
      const rect = container.getBoundingClientRect();
      const sectionTop = rect.top;
      const sectionHeight = rect.height - window.innerHeight;

      let scrollProgress = -sectionTop / sectionHeight;
      scrollProgress = Math.max(0, Math.min(1, scrollProgress));

      const frameIndex = Math.min(
        FRAME_COUNT - 1,
        Math.floor(scrollProgress * FRAME_COUNT)
      );

      requestAnimationFrame(() => {
        const imgToDraw = imagesRef.current[frameIndex];
        if (imgToDraw && imgToDraw.complete) {
          context.clearRect(0, 0, canvas.width, canvas.height);
          context.drawImage(imgToDraw, 0, 0, canvas.width, canvas.height);
        }
      });
    };

    window.addEventListener('scroll', handleScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('load', preloadImages);
    };
  }, [prefersReducedMotion]);

  return (
    <section id="story-hero" ref={containerRef} className="relative h-[300vh] bg-ieee-navy">
      <div className="sticky top-0 h-screen w-full overflow-hidden flex items-center justify-center bg-ieee-navy">
        
        <img 
          src={FRAME_PATH_TEMPLATE(1)} 
          alt="Abstract 3D network expanding into a global grid representing IEEE's mission."
          className="sr-only" 
        />

        <canvas 
          ref={canvasRef}
          id="hero-canvas" 
          role="img" 
          aria-label="3D animation of a technological spark expanding into a global network."
          className="absolute inset-0 w-full h-full object-cover opacity-70"
        />

        {/* Dynamic Vignette overlay to ensure text contrast */}
        <div className="absolute inset-0 bg-gradient-to-b from-ieee-navy/60 via-transparent to-ieee-navy/90" />

        <motion.div 
          style={{ opacity: textOpacity, y: textY }}
          className="relative z-10 flex flex-col items-center justify-center h-full w-full max-w-5xl mx-auto px-4 text-center"
        >
          <Badge variant="outline" className="mb-6 border-ieee-teal text-ieee-teal uppercase tracking-widest bg-ieee-navy/50 backdrop-blur-md py-1 px-4 text-xs font-bold">
            Ignite Your Potential
          </Badge>
          
          <BlurFade delay={0.1} inView>
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold text-white font-sans leading-[1.1] drop-shadow-2xl">
                Advancing Technology for Humanity
            </h1>
          </BlurFade>
          
          <p className="mt-8 text-xl md:text-2xl text-white/90 max-w-3xl leading-relaxed drop-shadow-md font-light">
            Every great innovation starts with a single spark. Empowering the next generation of engineers through hands-on research and global networking.
          </p>
          
          <div className="mt-12 flex flex-col sm:flex-row gap-4 justify-center w-full sm:w-auto">
            <Button asChild size="lg" className="bg-ieee-blue hover:bg-[#004b7a] text-white min-w-[180px] h-14 text-lg shadow-lg shadow-ieee-blue/20">
              <Link to="/events">
                Explore Events <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-ieee-navy min-w-[180px] h-14 text-lg bg-transparent backdrop-blur-sm">
              <Link to="/about">
                Learn Our Story
              </Link>
            </Button>
          </div>
        </motion.div>
        
        {/* Scroll indicator */}
        <motion.div 
          style={{ opacity: textOpacity }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center text-white/60 animate-bounce"
        >
          <span className="text-xs uppercase tracking-widest mb-2 font-semibold">Scroll to Discover</span>
          <ArrowRight className="h-4 w-4 rotate-90" />
        </motion.div>

      </div>
    </section>
  );
});

/**
 * Chapter 2: The Scale (Stats)
 */
const StatItem = memo(function StatItem({ 
  icon: Icon, value, label, suffix 
}: { 
  icon: React.ElementType; value: number; label: string; suffix: string; 
}) {
  return (
    <div className="flex flex-col items-center text-center text-white group">
      <div className="flex items-center justify-center h-16 w-16 rounded-full bg-white/10 mb-6 group-hover:bg-ieee-teal/20 transition-colors duration-300">
        <Icon className="h-8 w-8 text-ieee-teal" aria-hidden="true" />
      </div>
      <div className="text-5xl md:text-6xl font-bold flex items-center mb-2 drop-shadow-md">
        <NumberTicker value={value} className="text-white" />
        <span className="text-ieee-teal">{suffix}</span>
      </div>
      <span className="text-sm font-bold tracking-widest text-white/70 uppercase">{label}</span>
    </div>
  );
});

/**
 * Chapter 3: The Action (Events)
 */
const EventCard = memo(function EventCard({ event, index }: { event: PayloadEvent, index: number }) {
  const eventDateObj = new Date(event.eventDate);
  const day = eventDateObj.toLocaleDateString('en-US', { day: '2-digit' });
  const month = eventDateObj.toLocaleDateString('en-US', { month: 'short' }).toUpperCase();
  const year = eventDateObj.getFullYear();

  return (
    <ParallaxWrapper offset={index % 2 === 0 ? 20 : 40}>
      <Card className="flex flex-col h-full overflow-hidden border-ieee-light shadow-md hover:shadow-xl transition-all duration-300 group bg-white">
        <div className="relative overflow-hidden">
          <img 
            src={event.featuredImage?.sizes?.card?.url || event.featuredImage?.url || '/placeholder-event.jpg'} 
            alt={event.featuredImage?.altText || `Promotional image for ${event.title}`}
            className={`${CARD_IMAGE_CLASS} transform group-hover:scale-105 transition-transform duration-700 ease-out`}
            loading="lazy"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          <div className="absolute top-4 left-4">
            <Badge className="bg-ieee-teal hover:bg-ieee-teal text-white uppercase tracking-wider text-xs font-bold px-3 py-1 shadow-lg">
              {event.category}
            </Badge>
          </div>
        </div>
        <CardHeader className="flex-grow pt-6">
          <div className="flex items-center gap-3 text-sm text-ieee-gray mb-3 font-bold uppercase tracking-wider">
            <span className="text-ieee-blue flex items-center"><Calendar className="w-4 h-4 mr-1"/> {day} {month} {year}</span>
            <span className="w-1 h-1 rounded-full bg-ieee-gray/40" />
            <span className="truncate flex items-center"><MapPin className="w-4 h-4 mr-1"/> {event.location}</span>
          </div>
          <h3 className="text-2xl font-bold text-ieee-navy leading-tight group-hover:text-ieee-blue transition-colors">
            {event.title}
          </h3>
          <p className="text-ieee-gray text-base mt-4 line-clamp-3 leading-relaxed">
            {event.excerpt}
          </p>
        </CardHeader>
        <CardFooter className="pt-0 pb-6 px-6">
          <Button asChild className="w-full bg-ieee-light text-ieee-navy hover:bg-ieee-blue hover:text-white transition-colors duration-300 group-hover:shadow-md">
            <Link to={`/events/${event.slug}`}>
              View Details <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </CardFooter>
      </Card>
    </ParallaxWrapper>
  );
});

/**
 * Chapter 5: The Knowledge (Blog)
 */
const BlogPostCard = memo(function BlogPostCard({ post }: { post: PayloadBlogPost }) {
  const dateStr = new Date(post.publishedDate).toLocaleDateString('en-US', {
    day: '2-digit', month: 'short', year: 'numeric'
  }).toUpperCase();

  return (
    <Card className="flex flex-col h-full overflow-hidden border-0 shadow-lg hover:shadow-2xl transition-all duration-300 group bg-white">
      <div className="relative overflow-hidden">
        <img 
          src={post.featuredImage?.sizes?.card?.url || post.featuredImage?.url || '/placeholder-blog.jpg'} 
          alt={post.featuredImage?.altText || `Featured image for ${post.title}`}
          className={`${CARD_IMAGE_CLASS} aspect-[16/10] transform group-hover:scale-105 transition-transform duration-700`}
          loading="lazy"
        />
        <div className="absolute top-4 left-4">
          <Badge className="bg-ieee-blue hover:bg-ieee-navy text-white uppercase tracking-wider text-xs font-bold px-3 py-1 shadow-lg">
            {post.category.replace('-', ' ')}
          </Badge>
        </div>
      </div>
      <CardHeader className="flex-grow p-6 md:p-8">
        <h3 className="text-2xl font-bold text-ieee-navy leading-tight group-hover:text-ieee-blue transition-colors mb-4">
          {post.title}
        </h3>
        <p className="text-ieee-gray text-base line-clamp-3 leading-relaxed mb-6">
          {post.excerpt}
        </p>
        <div className="flex items-center justify-between mt-auto pt-6 border-t border-ieee-light">
          <div className="flex items-center gap-4">
            <Avatar className="h-10 w-10 border-2 border-white shadow-sm ring-2 ring-ieee-light">
              <AvatarImage src={post.author?.photo?.sizes?.avatar?.url || post.author?.photo?.url} alt="" />
              <AvatarFallback className="bg-ieee-blue text-white text-sm font-bold">
                {post.author?.name?.charAt(0) || 'U'}
              </AvatarFallback>
            </Avatar>
            <div className="flex flex-col">
              <span className="text-sm font-bold text-ieee-navy uppercase tracking-wider">{post.author?.name}</span>
              <span className="text-xs text-ieee-gray font-semibold flex items-center mt-0.5">
                <Clock className="w-3 h-3 mr-1" /> {dateStr}
              </span>
            </div>
          </div>
          <Button asChild variant="ghost" size="icon" className="text-ieee-blue hover:bg-ieee-blue hover:text-white rounded-full h-10 w-10 transition-colors" aria-label={`Read full story about ${post.title}`}>
            <Link to={`/blog/${post.slug}`}>
              <ArrowRight className="h-5 w-5" />
            </Link>
          </Button>
        </div>
      </CardHeader>
    </Card>
  );
});

// ─── Main Page Component ──────────────────────────────────────────────────────

function Landing() {
  const { data: eventsData, loading: eventsLoading, error: eventsError } = usePayload<PayloadListResponse<PayloadEvent>>(EVENTS_ENDPOINT);
  const { data: blogData, loading: blogLoading, error: blogError } = usePayload<PayloadListResponse<PayloadBlogPost>>(BLOG_ENDPOINT);

  const upcomingEvents = useMemo(() => eventsData?.docs ?? [], [eventsData]);
  const recentPosts = useMemo(() => blogData?.docs ?? [],[blogData]);

  // CTA Parallax refs
  const ctaRef = useRef(null);
  const { scrollYProgress: ctaScroll } = useScroll({ target: ctaRef, offset:["start end", "end start"] });
  const prefersReducedMotion = useReducedMotion();
  const ctaY = useTransform(ctaScroll,[0, 1], prefersReducedMotion ? ["0%", "0%"] : ["-20%", "20%"]);

  return (
    <>
      <Helmet>
        <title>IEEE Student Chapter — Advancing Technology for Humanity</title>
        <meta name="description" content="IEEE Student Chapter: advancing technology through events, workshops, and community for students. Join us to shape the future." />
        <link rel="canonical" href={`${import.meta.env.VITE_SITE_URL}/`} />
        <meta name="robots" content="index,follow" />
      </Helmet>

      <main id="main-content" className="bg-[#F8FAFC]">
        
        {/* 1. The Spark (Hero) */}
        <StorytellingHero />

        {/* 2. The Network (Stats) */}
        <section className="relative bg-ieee-navy overflow-hidden z-20 shadow-2xl">
          {/* Abstract background grid */}
          <div className="absolute inset-0 opacity-10 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>
          
          <div className={`${CONTAINER_CLASS} py-16 md:py-24 relative z-10`}>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-12 md:gap-8">
              {STATS_DATA.map((stat, idx) => (
                <BlurFade key={stat.id} delay={idx * 0.1} inView>
                  <StatItem {...stat} />
                </BlurFade>
              ))}
            </div>
          </div>
        </section>

        {/* 3. The Action (Events) */}
        <section className={`${SECTION_PADDING} relative z-20`}>
          <div className={CONTAINER_CLASS}>
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
              <div className="max-w-2xl">
                <div className="flex items-center gap-2 text-ieee-teal font-bold uppercase tracking-widest mb-4">
                  <Zap className="w-5 h-5" /> The Action
                </div>
                <h2 className="text-4xl md:text-5xl font-bold text-ieee-navy leading-tight">
                  Where ideas meet reality.
                </h2>
                <p className="text-ieee-gray mt-4 text-lg md:text-xl leading-relaxed">
                  Immersive workshops, technical seminars, and networking sessions designed to push the boundaries of what students can build.
                </p>
              </div>
              <Button asChild variant="ghost" className="text-ieee-blue font-bold hover:bg-transparent hover:text-ieee-navy p-0 h-auto uppercase tracking-wider">
                <Link to="/events" className="flex items-center text-base">
                  View All Events <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
            </div>

            {eventsLoading && (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {Array.from({ length: 3 }).map((_, i) => (
                  <Skeleton key={i} className="h-[450px] w-full rounded-lg bg-ieee-light/50" />
                ))}
              </div>
            )}

            {eventsError && (
              <Alert variant="destructive">
                <AlertCircle className="h-4 w-4" />
                <AlertTitle>Error</AlertTitle>
                <AlertDescription>Failed to load upcoming events. Please try again later.</AlertDescription>
              </Alert>
            )}

            {!eventsLoading && !eventsError && upcomingEvents.length > 0 && (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10">
                {upcomingEvents.map((event, idx) => (
                  <EventCard key={event.id} event={event} index={idx} />
                ))}
              </div>
            )}
          </div>
        </section>

        {/* 4. The People (About) */}
        <section className={`bg-white ${SECTION_PADDING} relative z-20 border-y border-ieee-light`}>
          <div className={CONTAINER_CLASS}>
            <div className="flex flex-col lg:flex-row gap-16 lg:gap-24 items-center">
              
              <div className="w-full lg:w-1/2 relative">
                <ParallaxWrapper offset={30} className="relative z-10">
                  <div className="rounded-2xl overflow-hidden shadow-2xl ring-1 ring-ieee-light/50 bg-white">
                    <img 
                      src="/assets/about-group-photo.jpg" 
                      alt="Members of the IEEE Student Chapter collaborating." 
                      className="w-full h-auto object-cover aspect-[4/3] hover:scale-105 transition-transform duration-1000"
                      loading="lazy"
                    />
                  </div>
                </ParallaxWrapper>
                
                {/* Decorative background shape */}
                <div className="absolute -top-8 -left-8 w-64 h-64 bg-ieee-light rounded-full mix-blend-multiply filter blur-3xl opacity-70 z-0 animate-blob" />
                <div className="absolute -bottom-8 -right-8 w-64 h-64 bg-ieee-teal/20 rounded-full mix-blend-multiply filter blur-3xl opacity-70 z-0 animate-blob animation-delay-2000" />
              </div>
              
              <div className="w-full lg:w-1/2">
                <div className="flex items-center gap-2 text-ieee-blue font-bold uppercase tracking-widest mb-4">
                  <Network className="w-5 h-5" /> The Community
                </div>
                <h2 className="text-4xl md:text-5xl font-bold text-ieee-navy mb-8 leading-tight">
                  We are more than a chapter; we are a network of creators.
                </h2>
                <div className="space-y-6 text-ieee-gray text-lg leading-relaxed">
                  <p>
                    IEEE is the world's largest technical professional organization dedicated to advancing technology for the benefit of humanity. Our student chapter serves as the vital link between academic theory and industrial practice.
                  </p>
                  <p>
                    We provide our members with exclusive access to technical resources, professional development workshops, and a global network of innovators who are shaping the future of engineering.
                  </p>
                </div>
                
                <div className="mt-10">
                  <Button asChild size="lg" className="bg-ieee-navy hover:bg-ieee-blue text-white h-14 px-8 text-lg shadow-lg">
                    <Link to="/team">
                      Meet Our Team
                    </Link>
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 5. The Knowledge (Blog) */}
        <section className={`${SECTION_PADDING} relative z-20`}>
          <div className={CONTAINER_CLASS}>
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
              <div className="max-w-2xl">
                <div className="flex items-center gap-2 text-ieee-orange font-bold uppercase tracking-widest mb-4">
                  <BookOpen className="w-5 h-5" /> The Knowledge
                </div>
                <h2 className="text-4xl md:text-5xl font-bold text-ieee-navy leading-tight">
                  Sharing wisdom to shape the future.
                </h2>
              </div>
              <Button asChild variant="ghost" className="text-ieee-blue font-bold hover:bg-transparent hover:text-ieee-navy p-0 h-auto uppercase tracking-wider">
                <Link to="/blog" className="flex items-center text-base">
                  View All Posts <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
            </div>

            {blogLoading && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {Array.from({ length: 2 }).map((_, i) => (
                  <Skeleton key={i} className="h-[500px] w-full rounded-2xl bg-ieee-light/50" />
                ))}
              </div>
            )}

            {!blogLoading && !blogError && recentPosts.length > 0 && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                {recentPosts.map((post, idx) => (
                  <BlurFade key={post.id} delay={idx * 0.15} inView>
                    <BlogPostCard post={post} />
                  </BlurFade>
                ))}
              </div>
            )}
          </div>
        </section>

        {/* 6. The Future (Parallax CTA) */}
        <section ref={ctaRef} className="relative py-32 md:py-48 overflow-hidden z-20 bg-ieee-navy">
          {/* Parallax Background Image */}
          <motion.div 
            style={{ y: ctaY }}
            className="absolute inset-0 -top-[20%] -bottom-[20%] w-full"
          >
            <img 
              src="/assets/cta-bg-globe.jpg" 
              alt="Abstract glowing network representing global IEEE connection"
              className="w-full h-full object-cover opacity-30 mix-blend-screen"
              loading="lazy"
            />
          </motion.div>
          
          <div className="absolute inset-0 bg-gradient-to-t from-ieee-navy via-ieee-navy/80 to-transparent" />

          <div className="relative z-10 max-w-4xl mx-auto px-4 text-center">
            <h2 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-8 leading-tight drop-shadow-lg">
              Ready to make a global impact?
            </h2>
            <p className="text-white/90 text-xl md:text-2xl mb-12 leading-relaxed font-light drop-shadow-md">
              Join IEEE and connect with a worldwide community of technologists advancing humanity through innovation.
            </p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <Button asChild size="lg" className="bg-white text-ieee-navy hover:bg-ieee-light h-16 px-10 text-lg font-bold shadow-2xl">
                <Link to="/contact">
                  Join Our Chapter
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="border-2 border-white text-white hover:bg-white hover:text-ieee-navy h-16 px-10 text-lg font-bold bg-transparent backdrop-blur-sm">
                <Link to="/contact">
                  Get In Touch
                </Link>
              </Button>
            </div>
          </div>
        </section>

      </main>
    </>
  );
}

export default Landing;