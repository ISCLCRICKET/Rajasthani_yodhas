
import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';
import MatchCard from '@/components/MatchCard.jsx';

function FixturesPage() {
  const matches = [
    {
      opponent: 'Mumbai Mavericks',
      date: 'March 15, 2026',
      venue: 'Arun Jaitley Stadium, Delhi',
      status: 'completed',
      result: 'Won by 23 runs',
    },
    {
      opponent: 'Bangalore Blasters',
      date: 'March 22, 2026',
      venue: 'M. Chinnaswamy Stadium, Bangalore',
      status: 'completed',
      result: 'Lost by 5 wickets',
    },
    {
      opponent: 'Kolkata Knights',
      date: 'March 29, 2026',
      venue: 'Eden Gardens, Kolkata',
      status: 'completed',
      result: 'Won by 47 runs',
    },
    {
      opponent: 'Chennai Challengers',
      date: 'April 5, 2026',
      venue: 'MA Chidambaram Stadium, Chennai',
      status: 'upcoming',
      result: null,
    },
    {
      opponent: 'Hyderabad Hawks',
      date: 'April 12, 2026',
      venue: 'Arun Jaitley Stadium, Delhi',
      status: 'upcoming',
      result: null,
    },
    {
      opponent: 'Pune Panthers',
      date: 'April 19, 2026',
      venue: 'MCA Stadium, Pune',
      status: 'upcoming',
      result: null,
    },
    {
      opponent: 'Jaipur Royals',
      date: 'April 26, 2026',
      venue: 'Sawai Mansingh Stadium, Jaipur',
      status: 'upcoming',
      result: null,
    },
    {
      opponent: 'Lucknow Lions',
      date: 'May 3, 2026',
      venue: 'Arun Jaitley Stadium, Delhi',
      status: 'upcoming',
      result: null,
    },
  ];

  return (
    <>
      <Helmet>
        <title>Fixtures - Delhi Dare Strikers Match Schedule</title>
        <meta
          name="description"
          content="View the complete match schedule and fixtures for Delhi Dare Strikers in ISCL 2026, including past results and upcoming matches."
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
                Match fixtures
              </h1>
              <p className="text-xl text-white/90 max-w-3xl mx-auto leading-relaxed">
                Follow our journey through the ISCL 2026 season
              </p>
            </motion.div>

            <div className="max-w-4xl mx-auto space-y-8 relative">
              <div className="absolute left-2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-[hsl(190,100%,50%)] via-[hsl(190,100%,50%)]/50 to-transparent" />
              
              {matches.map((match, index) => (
                <MatchCard key={index} match={match} index={index} />
              ))}
            </div>
          </div>
        </section>

        <Footer />
      </div>
    </>
  );
}

export default FixturesPage;
