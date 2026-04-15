import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import { Activity, Cpu, Radio, ShieldCheck, Users, FileText, Award, Zap } from 'lucide-react';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';

const ACTIVITIES = [
  {
    title: 'Workshops & Hands-on Training',
    description: 'Practical sessions on IoT, Arduino, Raspberry Pi, and industrial sensors.',
    icon: Cpu,
  },
  {
    title: 'Technical Seminars',
    description: 'Guest lectures from industry professionals about the latest in sensor technologies.',
    icon: Activity,
  },
  {
    title: 'Project Competitions',
    description: 'Showcase your sensor-based hardware projects and compete at the regional level.',
    icon: Radio,
  },
  {
    title: 'Industry Certifications',
    description: 'Preparation and guidance for professional hardware and sensor networking certifications.',
    icon: ShieldCheck,
  },
];

export default function SensorCouncilPage() {
  return (
    <>
      <Helmet>
        <title>IEEE Sensors Council — IEEE Student Branch</title>
        <meta
          name="description"
          content="Learn about the IEEE Sensors Council Student Chapter, our activities, and how you can get involved."
        />
      </Helmet>

      {/* Hero Section */}
      <section className="bg-ieee-green-dark py-16 text-center text-white md:py-24 relative overflow-hidden">
        <div className="pointer-events-none absolute -left-24 -top-24 h-96 w-96 rotate-45 bg-white/5" aria-hidden="true" />
        <div className="pointer-events-none absolute -bottom-16 right-24 h-64 w-64 rotate-12 bg-black/10" aria-hidden="true" />

        <div className="relative mx-auto max-w-[1440px] px-4 md:px-8 lg:px-16">
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
          >
            <h1 className="mb-4 text-4xl font-black tracking-tight text-white md:text-5xl lg:text-6xl">
              IEEE Sensors Council
            </h1>
            <p className="mx-auto max-w-2xl text-lg text-white/90 font-medium">
              Bridging the physical and digital worlds through advanced sensor technologies.
            </p>
          </motion.div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-16 md:py-20" aria-labelledby="about-sensors">
        <div className="mx-auto max-w-[1440px] px-4 md:px-8 lg:px-16">
          <div className="flex flex-col md:flex-row gap-12 items-center">
            <div className="md:w-1/2">
              <h2 id="about-sensors" className="mb-6 text-3xl font-black text-ieee-navy md:text-4xl">
                About the Sensors Council
              </h2>
              <p className="mb-4 text-base leading-relaxed text-slate-600">
                The IEEE Sensors Council focuses on the theory, design, fabrication, manufacturing, and application of devices for sensing and transducing physical, chemical, and biological phenomena.
              </p>
              <p className="text-base leading-relaxed text-slate-600">
                Our student chapter brings together enthusiasts in IoT, embedded systems, instrumentation, and automation. We aim to equip students with hands-on skills to build smart systems that interact with the real world.
              </p>
            </div>
            <div className="md:w-1/2">
              <div className="rounded-2xl border bg-slate-50 p-8 shadow-inner">
                <h3 className="text-xl font-bold text-ieee-navy mb-4">Focus Areas</h3>
                <ul className="space-y-3 font-medium text-slate-700">
                  <li className="flex items-center gap-3">
                    <div className="h-2 w-2 rounded-full bg-ieee-green-dark" />
                    Internet of Things (IoT) & Smart Devices
                  </li>
                  <li className="flex items-center gap-3">
                    <div className="h-2 w-2 rounded-full bg-ieee-green-dark" />
                    Wearable Sensors & Bio-instrumentation
                  </li>
                  <li className="flex items-center gap-3">
                    <div className="h-2 w-2 rounded-full bg-ieee-green-dark" />
                    Industrial Automation & Robotics
                  </li>
                  <li className="flex items-center gap-3">
                    <div className="h-2 w-2 rounded-full bg-ieee-green-dark" />
                    Sensor Networks & Data Analytics
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Activities Section */}
      <section className="bg-slate-50 py-16 md:py-20">
        <div className="mx-auto max-w-[1440px] px-4 md:px-8 lg:px-16">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-black text-ieee-navy md:text-4xl mb-4">What We Do</h2>
            <p className="text-slate-600 max-w-2xl mx-auto">
              We provide opportunities for members to learn, innovate, and connect with experts in the field of sensor technologies.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {ACTIVITIES.map((activity, i) => {
              const Icon = activity.icon;
              return (
                <motion.div
                  key={activity.title}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.12 }}
                >
                  <Card className="h-full border-slate-200">
                    <CardHeader>
                      <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-ieee-green-dark/10 text-ieee-green-dark">
                        <Icon className="h-6 w-6" />
                      </div>
                      <h3 className="text-lg font-bold text-ieee-navy">{activity.title}</h3>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm text-slate-600 leading-relaxed">
                        {activity.description}
                      </p>
                    </CardContent>
                  </Card>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* "Why Join Us?" */}
      <section className="py-24 bg-ieee-green-dark text-white">
        <div className="max-w-[1440px] mx-auto px-4 md:px-8 lg:px-16">
          <div className="text-center mb-20">
            <span className="font-semibold text-xs tracking-[0.4em] uppercase text-white/60 mb-4 block">The IEEE Advantage</span>
            <h2 className="text-4xl md:text-5xl font-black tracking-tight">Why Join Our Chapter?</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
            <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 }} className="flex flex-col items-center">
              <div className="w-24 h-24 rounded-2xl bg-white/10 flex items-center justify-center mb-8 rotate-3 transition-transform hover:rotate-0">
                <Users className="w-12 h-12 text-white" />
              </div>
              <h3 className="text-2xl font-bold mb-4">Network Growth</h3>
              <p className="text-white/80 leading-relaxed">Connect with a global network of over 400,000 professionals and students worldwide.</p>
            </motion.div>
            <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.2 }} className="flex flex-col items-center">
              <div className="w-24 h-24 rounded-2xl bg-white/10 flex items-center justify-center mb-8 -rotate-3 transition-transform hover:rotate-0">
                <FileText className="w-12 h-12 text-white" />
              </div>
              <h3 className="text-2xl font-bold mb-4">IEEE Xplore Access</h3>
              <p className="text-white/80 leading-relaxed">Get unlimited access to the world's highest quality technical research and journals.</p>
            </motion.div>
            <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.3 }} className="flex flex-col items-center">
              <div className="w-24 h-24 rounded-2xl bg-white/10 flex items-center justify-center mb-8 rotate-6 transition-transform hover:rotate-0">
                <Award className="w-12 h-12 text-white" />
              </div>
              <h3 className="text-2xl font-bold mb-4">Certification</h3>
              <p className="text-white/80 leading-relaxed">Earn prestigious certificates and digital badges recognized by leading global tech firms.</p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-24 bg-white px-4 md:px-8 lg:px-16">
        <div className="max-w-[1440px] mx-auto">
          <div className="flex items-center justify-between mb-16">
            <div>
              <span className="font-semibold text-xs tracking-[0.3em] uppercase text-ieee-green-dark mb-2 block">Leadership</span>
              <h2 className="text-3xl md:text-4xl font-black text-ieee-navy">The Core Team</h2>
            </div>
            <Link to="/team" className="border-b-2 border-ieee-green-dark text-ieee-green-dark font-bold pb-1 text-sm tracking-widest uppercase hidden md:block">Full Directory</Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Team Card 1 */}
            <div className="group relative overflow-hidden bg-slate-100 rounded-2xl">
              <div className="aspect-[3/4] overflow-hidden">
                <img alt="Chapter Chair" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBLE7moh2FuwCuHad0BkLFoxwVGBnwrnXdrKpeSgjUYfgHI4QbC5U39-GhRpRvnWUxBa8wRS5Gq3T-OHOYHnmbDXoxUkTrF45Gvn9PDnfIOuHB1plCRZjx43tLE4YQ3vqATKsHjYsISkWz--OyhRSFETwQCHAjEhLzH7RzWZe6JUfEHZQZ674reOPjHKazXx6af-xStDYEWg_y2DT84qaAUFqLfV21TDGh7sw5N4dcNXUVfZBJoj8xTuQqs1lNBOUhjjIfgpFei5aQ" />
              </div>
              <div className="absolute inset-x-0 bottom-0 p-6 bg-gradient-to-t from-slate-900/90 to-transparent">
                <h4 className="text-xl font-bold text-white">Alex Chen</h4>
                <p className="text-ieee-cyan text-xs uppercase font-semibold tracking-wider">Chairperson</p>
              </div>
              <div className="absolute inset-0 bg-ieee-green-dark/95 p-8 flex flex-col justify-end opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <p className="text-white mb-6 text-sm italic">"Driven by a passion for robotics and automation systems."</p>
              </div>
            </div>
            {/* Team Card 2 */}
            <div className="group relative overflow-hidden bg-slate-100 rounded-2xl">
              <div className="aspect-[3/4] overflow-hidden">
                <img alt="Vice Chair" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCFABimbgRJNTwc8S_c2IAVijd0HT5kqkCWB70op1Ljd3fjbRMggxLEWRpWSXKIR2fX_0MiMcvLyPh2riSXyIY38bwqTbJKZ49mjxWdxCI81AhpgeyivcYEpPl9zniFDVJFDZMl0WX-XYatSo1uggu89Iaes2bn7ST-BB_-shlPvf06DpVA3eygfgy-3pXWex6w-dWrbLISK4B9HdWuUydKf1LwJY11FnSC_xmMCWqySd7xBKFUIwy2WjrKprg-v0tHZ4RZj7kqC6Q" />
              </div>
              <div className="absolute inset-x-0 bottom-0 p-6 bg-gradient-to-t from-slate-900/90 to-transparent">
                <h4 className="text-xl font-bold text-white">Sarah Mitchell</h4>
                <p className="text-ieee-cyan text-xs uppercase font-semibold tracking-wider">Vice Chair</p>
              </div>
              <div className="absolute inset-0 bg-ieee-green-dark/95 p-8 flex flex-col justify-end opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <p className="text-white mb-6 text-sm italic">"Focusing on the intersection of AI and sustainable energy."</p>
              </div>
            </div>
            {/* Team Card 3 */}
            <div className="group relative overflow-hidden bg-slate-100 rounded-2xl">
              <div className="aspect-[3/4] overflow-hidden">
                <img alt="Technical Lead" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDQMF1e5ZoYSTTKQ9vcLJg0nypZOr3e2q0AiQd9TY59jCLq8njEYXhwGBUn6KJHl7W5xQbLZDsmWj-hXLWeLSicak9WVoKgdTnq3rMCEAX2mi8521A-sdhZjwFK9I_KDO5zbTT072SqTR1sXFYjDgG3eUhk1CR_-_9uMQnYsI6TILu1X-QkHpKGsTz8_fGZNB63yCqrEkMzCwmb-QfFYoOyg6N1-phka1uBwqTqdn7Rv8KIR131fCrYONqXyn9o1_FKNiA32-vuE3A" />
              </div>
              <div className="absolute inset-x-0 bottom-0 p-6 bg-gradient-to-t from-slate-900/90 to-transparent">
                <h4 className="text-xl font-bold text-white">David Okafor</h4>
                <p className="text-ieee-cyan text-xs uppercase font-semibold tracking-wider">Technical Lead</p>
              </div>
              <div className="absolute inset-0 bg-ieee-green-dark/95 p-8 flex flex-col justify-end opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <p className="text-white mb-6 text-sm italic">"Building bridges through open-source hardware projects."</p>
              </div>
            </div>
            {/* Team Card 4 */}
            <div className="group relative overflow-hidden bg-slate-100 rounded-2xl">
              <div className="aspect-[3/4] overflow-hidden">
                <img alt="Secretary" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" src="https://lh3.googleusercontent.com/aida-public/AB6AXuC0rBVpuMp0bNcOTxPKYoXe4pN_q46tOw5kF86sa0pHbJl5s9s3WdQksXI96fiwB-whCIOHKt-9FTxZpdiDKhwQmeIayZnNk4JCpzncLQdhWSzgXgMQXP-70a0egHjIgIre8_i7P0Qaktplf6MB364NFXguhLEy0UFDIBsGO3sABbcikWPFMaIaWQIFBMmoAgE-Ag9ZU4AdYSsZIOvKKkAWS1HDM-0DSVHPlzjbXEbb4JOkXpZSplgVxerbsmTrmq9Ovyhi1tFY2SE" />
              </div>
              <div className="absolute inset-x-0 bottom-0 p-6 bg-gradient-to-t from-slate-900/90 to-transparent">
                <h4 className="text-xl font-bold text-white">Elena Rodriguez</h4>
                <p className="text-ieee-cyan text-xs uppercase font-semibold tracking-wider">Secretary</p>
              </div>
              <div className="absolute inset-0 bg-ieee-green-dark/95 p-8 flex flex-col justify-end opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <p className="text-white mb-6 text-sm italic">"Ensuring operational excellence and clear communication."</p>
              </div>
            </div>
          </div>
          <div className="mt-8 text-center md:hidden">
            <Link to="/team" className="text-ieee-green-dark font-bold tracking-widest uppercase text-sm hover:underline">Full Directory</Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 md:px-8 lg:px-16 bg-slate-50">
        <div className="max-w-5xl mx-auto bg-ieee-navy rounded-3xl p-10 md:p-16 text-center relative overflow-hidden shadow-xl">
          <div className="absolute top-0 right-0 p-4 opacity-5 pointer-events-none">
            <Zap className="w-64 h-64 text-white" />
          </div>
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <h2 className="text-3xl md:text-5xl font-black mb-6 text-white leading-tight">Ready to engineer your future?</h2>
            <p className="text-slate-300 max-w-2xl mx-auto mb-10 text-lg">Join a community of thousands of student members and start building your technical legacy today.</p>
            <div className="flex flex-col sm:flex-row justify-center gap-6">
              <Button asChild size="lg" className="bg-ieee-green-dark text-white hover:bg-ieee-green-dark/90 px-10 py-6 text-lg rounded-full">
                <Link to="/join">Join Us Now</Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="border-white/20 text-white hover:bg-white/10 px-10 py-6 text-lg rounded-full bg-transparent">
                <Link to="/contact">Member Portal</Link>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}
