
import React from 'react';
import { Helmet } from 'react-helmet';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Trophy, Users, Calendar, MapPin, ArrowRight, Zap, Target, Award } from 'lucide-react';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';

function HomePage() {
  const highlights = [
    { icon: Trophy, label: 'League', value: 'ISCL 2026' },
    { icon: MapPin, label: 'State', value: 'Delhi' },
    { icon: Calendar, label: 'Season', value: 'Inaugural' },
    { icon: Award, label: 'Franchise', value: 'Dare Strikers' },
  ];

  const features = [
    {
      title: 'Meet the squad',
      description: 'Get to know the talented athletes representing Delhi on the national stage',
      icon: Users,
      link: '/squad',
      gradient: 'from-[hsl(190,100%,50%)] to-[hsl(190,100%,40%)]',
    },
    {
      title: 'Match fixtures',
      description: 'Stay updated with our complete schedule and upcoming matches',
      icon: Calendar,
      link: '/fixtures',
      gradient: 'from-[hsl(348,83%,47%)] to-[hsl(348,83%,37%)]',
    },
    {
      title: 'Photo gallery',
      description: 'Relive the action, celebrations, and memorable moments',
      icon: Zap,
      link: '/gallery',
      gradient: 'from-[hsl(43,62%,53%)] to-[hsl(43,62%,43%)]',
    },
    {
      title: 'Latest news',
      description: 'Read the latest updates, announcements, and team stories',
      icon: Target,
      link: '/news',
      gradient: 'from-[hsl(190,100%,50%)] to-[hsl(220,60%,15%)]',
    },
  ];

  return (
    <>
      <Helmet>
        <title>Delhi Dare Strikers - Heart of the Capital. Spirit of Champions.</title>
        <meta
          name="description"
          content="Delhi Dare Strikers represent the capital city on the national softball cricket stage with fearless ambition and championship spirit in ISCL 2026."
        />
      </Helmet>

      <div className="min-h-screen bg-[hsl(220,60%,15%)]">
        <Header />

        <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
          <div
            className="absolute inset-0 bg-cover bg-center bg-no-repeat"
            style={{
              backgroundImage: 'url(https://images.unsplash.com/photo-1695654812871-5890f332e60f)',
              backgroundAttachment: 'fixed',
            }}
          >
            <div className="absolute inset-0 bg-gradient-to-b from-[hsl(220,60%,15%)] via-[hsl(220,60%,15%)]/80 to-[hsl(220,60%,15%)]" />
          </div>

          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center py-32">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8 }}
              className="mb-8"
            >
              <img
                src="https://horizons-cdn.hostinger.com/aa8f24da-b3a1-4795-81a9-ee34f4959372/d574de3f96e2b35152a56727acbcc665.png"
                alt="Delhi Dare Strikers logo"
                className="h-32 md:h-40 w-auto mx-auto"
              />
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white mb-6 leading-tight"
              style={{ letterSpacing: '-0.02em', textWrap: 'balance' }}
            >
              Heart of the Capital. Spirit of Champions.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="text-lg md:text-xl text-white/90 mb-8 max-w-3xl mx-auto leading-relaxed"
            >
              Representing Delhi on the national softball cricket stage with fearless ambition, unwavering dedication, and the relentless pursuit of excellence in ISCL 2026.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
            >
              <Link
                to="/squad"
                className="inline-flex items-center space-x-2 px-8 py-4 bg-[hsl(190,100%,50%)] text-[hsl(220,60%,15%)] rounded-xl font-bold text-lg hover:bg-[hsl(190,100%,60%)] transition-all duration-200 active:scale-[0.98]"
              >
                <span>Meet the team</span>
                <ArrowRight className="w-5 h-5" />
              </Link>
            </motion.div>
          </div>

          <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[hsl(220,60%,15%)] to-transparent" />
        </section>

        <section className="py-20 bg-[hsl(220,60%,15%)]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="text-center mb-16"
            >
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-4 leading-tight" style={{ letterSpacing: '-0.02em', textWrap: 'balance' }}>
                About the franchise
              </h2>
              <p className="text-lg text-white/80 max-w-3xl mx-auto leading-relaxed">
                Delhi Dare Strikers embody the spirit of India's capital — bold, dynamic, and unstoppable. We bring together exceptional talent, strategic brilliance, and an unshakeable commitment to representing Delhi with pride on the national softball cricket stage.
              </p>
            </motion.div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
              {highlights.map((item, index) => {
                const Icon = item.icon;
                return (
                  <motion.div
                    key={item.label}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    className="backdrop-blur-md bg-white/10 border border-white/20 rounded-2xl p-6 text-center hover:border-[hsl(190,100%,50%)] transition-all duration-300"
                  >
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[hsl(190,100%,50%)] to-[hsl(190,100%,40%)] flex items-center justify-center mx-auto mb-4">
                      <Icon className="w-6 h-6 text-[hsl(220,60%,15%)]" />
                    </div>
                    <p className="text-sm font-medium text-[hsl(190,100%,50%)] uppercase tracking-wider mb-2">
                      {item.label}
                    </p>
                    <p className="text-lg font-bold text-white">{item.value}</p>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>

        <section className="py-20 bg-gradient-to-b from-[hsl(220,60%,15%)] to-[hsl(220,60%,12%)]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="text-center mb-16"
            >
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-4 leading-tight" style={{ letterSpacing: '-0.02em', textWrap: 'balance' }}>
                Explore the franchise
              </h2>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {features.map((feature, index) => {
                const Icon = feature.icon;
                return (
                  <motion.div
                    key={feature.title}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                  >
                    <Link
                      to={feature.link}
                      className="group block backdrop-blur-md bg-white/10 border border-white/20 rounded-2xl p-8 hover:border-[hsl(190,100%,50%)] hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
                    >
                      <div className={`w-16 h-16 rounded-xl bg-gradient-to-br ${feature.gradient} flex items-center justify-center mb-6`}>
                        <Icon className="w-8 h-8 text-white" />
                      </div>
                      <h3 className="text-2xl font-bold text-white mb-3 leading-snug" style={{ textWrap: 'balance' }}>
                        {feature.title}
                      </h3>
                      <p className="text-white/80 mb-4 leading-relaxed">
                        {feature.description}
                      </p>
                      <div className="inline-flex items-center space-x-2 text-[hsl(190,100%,50%)] font-medium group-hover:text-white transition-all duration-200">
                        <span>Explore</span>
                        <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-200" />
                      </div>
                    </Link>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>

        <Footer />
      </div>
    </>
  );
}

export default HomePage;
