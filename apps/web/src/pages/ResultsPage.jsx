
import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';
import ResultCard from '@/components/ResultCard.jsx';

function ResultsPage() {
  const results = [
    {
      id: 1,
      opponent: 'Bangalore Blasters',
      date: '2026-06-25',
      ryScore: '187/6',
      opponentScore: '165/9',
      winner: 'Rajasthani Yodhas',
      playerOfMatch: 'Arjun Sharma (78 runs, 2 wickets)',
      summary: 'Rajasthani Yodhas won by 22 runs in a thrilling encounter. Captain Arjun Sharma led from the front with a brilliant all-round performance, scoring 78 runs and taking 2 crucial wickets.'
    },
    {
      id: 2,
      opponent: 'Hyderabad Heroes',
      date: '2026-06-18',
      ryScore: '156/8',
      opponentScore: '158/4',
      winner: 'Hyderabad Heroes',
      playerOfMatch: 'Ravi Kumar (Hyderabad Heroes - 67 runs)',
      summary: 'Hyderabad Heroes won by 6 wickets. Despite a fighting effort from Rajasthani Yodhas, Hyderabad chased down the target with 8 balls to spare.'
    },
    {
      id: 3,
      opponent: 'Punjab Panthers',
      date: '2026-06-11',
      ryScore: '198/5',
      opponentScore: '172/9',
      winner: 'Rajasthani Yodhas',
      playerOfMatch: 'Vikram Singh (92 runs)',
      summary: 'Rajasthani Yodhas won by 26 runs. Vikram Singh played a match-winning knock of 92 runs, setting up a commanding total that Punjab Panthers could not chase.'
    },
    {
      id: 4,
      opponent: 'Chennai Challengers',
      date: '2026-06-04',
      ryScore: '145/7',
      opponentScore: '148/3',
      winner: 'Chennai Challengers',
      playerOfMatch: 'Suresh Raina (Chennai Challengers - 65 runs)',
      summary: 'Chennai Challengers won by 7 wickets. Chennai comfortably chased down the target with 15 balls remaining.'
    },
    {
      id: 5,
      opponent: 'Delhi Dynamos',
      date: '2026-05-28',
      ryScore: '176/6',
      opponentScore: '174/8',
      winner: 'Rajasthani Yodhas',
      playerOfMatch: 'Rajesh Kumar (4 wickets)',
      summary: 'Rajasthani Yodhas won by 2 runs in a nail-biting finish. Rajesh Kumar defended 12 runs in the final over, taking 2 wickets to seal the victory.'
    },
    {
      id: 6,
      opponent: 'Mumbai Warriors',
      date: '2026-05-21',
      ryScore: '189/7',
      opponentScore: '192/5',
      winner: 'Mumbai Warriors',
      playerOfMatch: 'Rohit Sharma (Mumbai Warriors - 85 runs)',
      summary: 'Mumbai Warriors won by 5 wickets. Mumbai successfully chased down the target with 6 balls to spare in a high-scoring encounter.'
    }
  ];

  return (
    <>
      <Helmet>
        <title>Results - Rajasthani Yodhas | Match Outcomes</title>
        <meta name="description" content="View all match results for Rajasthani Yodhas. Check scores, player of the match awards, and match summaries." />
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
              Match Results
            </h1>
            <p className="text-xl md:text-2xl text-white/90 max-w-3xl mx-auto leading-relaxed">
              Our performance throughout the season
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {results.map((result, index) => (
              <motion.div
                key={result.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <ResultCard result={result} />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}

export default ResultsPage;
