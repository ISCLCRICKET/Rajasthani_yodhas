
import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';
import SponsorLogo from '@/components/SponsorLogo.jsx';

function SponsorsPage() {
  const titleSponsor = {
    id: 1,
    name: 'Royal Bank of Rajasthan',
    initials: 'RBR',
    category: 'Title Sponsor'
  };

  const officialPartners = [
    { id: 2, name: 'Tech Solutions India', initials: 'TSI', category: 'Official Partner' },
    { id: 3, name: 'Sports Gear Pro', initials: 'SGP', category: 'Official Partner' },
    { id: 4, name: 'Energy Boost', initials: 'EB', category: 'Official Partner' },
    { id: 5, name: 'Fitness First', initials: 'FF', category: 'Official Partner' }
  ];

  const associatePartners = [
    { id: 6, name: 'Media Network', initials: 'MN', category: 'Associate Partner' },
    { id: 7, name: 'Travel Express', initials: 'TE', category: 'Associate Partner' },
    { id: 8, name: 'Hotel Comfort', initials: 'HC', category: 'Associate Partner' },
    { id: 9, name: 'Food Delight', initials: 'FD', category: 'Associate Partner' },
    { id: 10, name: 'Auto Motors', initials: 'AM', category: 'Associate Partner' },
    { id: 11, name: 'Fashion Hub', initials: 'FH', category: 'Associate Partner' }
  ];

  return (
    <>
      <Helmet>
        <title>Sponsors - Rajasthani Yodhas | Our Partners</title>
        <meta name="description" content="Meet our valued sponsors and partners who support Rajasthani Yodhas in our journey through the ISCL." />
      </Helmet>

      <Header />

      <section className="relative min-h-[50vh] flex items-center justify-center overflow-hidden mt-20">
        <div className="absolute inset-0 bg-gradient-to-br from-primary via-primary/90 to-secondary" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-6" style={{letterSpacing: '-0.02em'}}>
              Our Sponsors
            </h1>
            <p className="text-xl md:text-2xl text-white/90 max-w-3xl mx-auto leading-relaxed">
              Proud partners in our journey to excellence
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-balance" style={{letterSpacing: '-0.02em'}}>
              Title Sponsor
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Our principal partner
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="max-w-md mx-auto mb-24"
          >
            <SponsorLogo sponsor={titleSponsor} />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-balance" style={{letterSpacing: '-0.02em'}}>
              Official Partners
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Strategic partners supporting our success
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-24">
            {officialPartners.map((sponsor, index) => (
              <motion.div
                key={sponsor.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <SponsorLogo sponsor={sponsor} />
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-balance" style={{letterSpacing: '-0.02em'}}>
              Associate Partners
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Valued partners in our journey
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {associatePartners.map((sponsor, index) => (
              <motion.div
                key={sponsor.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <SponsorLogo sponsor={sponsor} />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-muted">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-balance" style={{letterSpacing: '-0.02em'}}>
              Become a Partner
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed mb-8">
              Join us in our journey to excellence. Partner with Rajasthani Yodhas and be part of the warrior spirit that represents Rajasthan in the ISCL. We offer various partnership opportunities tailored to your business objectives.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed">
              For partnership inquiries, please contact us at partnerships@rajasthaniyodhas.com
            </p>
          </motion.div>
        </div>
      </section>

      <Footer />
    </>
  );
}

export default SponsorsPage;
