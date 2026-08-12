
import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Target, Heart, Zap, Trophy } from 'lucide-react';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';

function AboutPage() {
  const values = [
    {
      icon: Target,
      title: 'Excellence',
      description: 'We pursue the highest standards in every aspect of the game, from training to match day performance.',
    },
    {
      icon: Heart,
      title: 'Leadership',
      description: 'We lead by example, inspiring our community and setting the benchmark for professionalism.',
    },
    {
      icon: Zap,
      title: 'Resilience',
      description: 'We face every challenge with determination, bouncing back stronger from setbacks.',
    },
    {
      icon: Trophy,
      title: 'Championship spirit',
      description: 'We play to win, bringing our best to every match and never settling for less.',
    },
  ];

  return (
    <>
      <Helmet>
        <title>About Delhi Dare Strikers - Our Story and Philosophy</title>
        <meta
          name="description"
          content="Learn about Delhi Dare Strikers, our journey representing the capital city on the national softball cricket stage, and our commitment to excellence, leadership, and resilience."
        />
      </Helmet>

      <div className="min-h-screen bg-[hsl(220,60%,15%)]">
        <Header />

        <section className="pt-32 pb-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="text-center mb-16"
            >
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white mb-6 leading-tight" style={{ letterSpacing: '-0.02em', textWrap: 'balance' }}>
                Our story
              </h1>
              <p className="text-xl text-white/90 max-w-3xl mx-auto leading-relaxed">
                Representing the heart of India's capital on the national softball cricket stage
              </p>
            </motion.div>
          </div>
        </section>

        <section className="py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mb-20">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
              >
                <h2 className="text-3xl md:text-4xl font-bold text-white mb-6 leading-tight" style={{ letterSpacing: '-0.02em', textWrap: 'balance' }}>
                  Born from the capital's spirit
                </h2>
                <p className="text-lg text-white/80 leading-relaxed mb-4">
                  Delhi Dare Strikers emerged from a vision to create a franchise that truly embodies the dynamic energy and fearless ambition of India's capital city. We represent more than just a team — we are the voice of millions who dare to dream big.
                </p>
                <p className="text-lg text-white/80 leading-relaxed">
                  As one of the founding franchises in the Indian Softball Cricket League (ISCL), we carry the responsibility of setting new standards in the sport while staying true to our roots in Delhi's rich sporting heritage.
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="relative"
              >
                <div className="aspect-[4/3] rounded-2xl overflow-hidden border-2 border-[hsl(43,62%,53%)]">
                  <img
                    src="https://images.unsplash.com/photo-1687709645969-0fb890c168c7"
                    alt="Cricket action shot showcasing the intensity of the game"
                    className="w-full h-full object-cover"
                  />
                </div>
              </motion.div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="relative order-2 md:order-1"
              >
                <div className="aspect-[4/3] rounded-2xl overflow-hidden border-2 border-[hsl(190,100%,50%)]">
                  <img
                    src="https://images.unsplash.com/photo-1568364420689-925cd7919069"
                    alt="Team celebrating victory together on the cricket field"
                    className="w-full h-full object-cover"
                  />
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="order-1 md:order-2"
              >
                <h2 className="text-3xl md:text-4xl font-bold text-white mb-6 leading-tight" style={{ letterSpacing: '-0.02em', textWrap: 'balance' }}>
                  Our philosophy
                </h2>
                <p className="text-lg text-white/80 leading-relaxed mb-4">
                  At Delhi Dare Strikers, we believe in the power of fearless cricket. Our approach combines strategic brilliance with aggressive gameplay, always pushing boundaries while maintaining the highest standards of sportsmanship.
                </p>
                <p className="text-lg text-white/80 leading-relaxed">
                  We invest in developing talent, nurturing young cricketers, and building a team culture where every player feels valued and empowered to perform at their peak.
                </p>
              </motion.div>
            </div>
          </div>
        </section>

        <section className="py-20 bg-gradient-to-b from-transparent to-[hsl(220,60%,12%)]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="text-center mb-16"
            >
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-4 leading-tight" style={{ letterSpacing: '-0.02em', textWrap: 'balance' }}>
                Our core values
              </h2>
              <p className="text-lg text-white/80 max-w-3xl mx-auto leading-relaxed">
                These principles guide everything we do, from training sessions to championship matches
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {values.map((value, index) => {
                const Icon = value.icon;
                return (
                  <motion.div
                    key={value.title}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    className="backdrop-blur-md bg-white/10 border border-white/20 rounded-2xl p-6 hover:border-[hsl(190,100%,50%)] transition-all duration-300"
                  >
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[hsl(190,100%,50%)] to-[hsl(190,100%,40%)] flex items-center justify-center mb-4">
                      <Icon className="w-6 h-6 text-[hsl(220,60%,15%)]" />
                    </div>
                    <h3 className="text-xl font-bold text-white mb-3" style={{ textWrap: 'balance' }}>
                      {value.title}
                    </h3>
                    <p className="text-sm text-white/80 leading-relaxed">
                      {value.description}
                    </p>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>

        <section className="py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="backdrop-blur-md bg-white/10 border border-white/20 rounded-2xl p-8 md:p-12"
            >
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-6 leading-tight" style={{ letterSpacing: '-0.02em', textWrap: 'balance' }}>
                About ISCL
              </h2>
              <p className="text-lg text-white/80 leading-relaxed mb-4">
                The Indian Softball Cricket League (ISCL) represents a new era in Indian cricket, bringing together the best talent from across the nation in an exciting, fast-paced format that combines traditional cricket skills with innovative gameplay.
              </p>
              <p className="text-lg text-white/80 leading-relaxed">
                As a founding franchise, Delhi Dare Strikers are proud to be part of this revolutionary league that is reshaping the future of cricket in India and providing a platform for emerging talent to shine on the national stage.
              </p>
            </motion.div>
          </div>
        </section>

        <Footer />
      </div>
    </>
  );
}

export default AboutPage;
