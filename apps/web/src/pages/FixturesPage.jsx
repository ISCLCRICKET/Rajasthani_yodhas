
import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';
import FixtureCard from '@/components/FixtureCard.jsx';
import { Card, CardContent } from '@/components/ui/card';

function FixturesPage() {
  const upcomingFixtures = [
    {
      id: 1,
      opponent: 'Mumbai Warriors',
      date: '2026-07-15T18:00:00',
      venue: 'Sawai Mansingh Stadium, Jaipur',
      status: 'Upcoming'
    },
    {
      id: 2,
      opponent: 'Delhi Dynamos',
      date: '2026-07-22T19:30:00',
      venue: 'Arun Jaitley Stadium, Delhi',
      status: 'Upcoming'
    },
    {
      id: 3,
      opponent: 'Chennai Challengers',
      date: '2026-07-29T18:00:00',
      venue: 'MA Chidambaram Stadium, Chennai',
      status: 'Upcoming'
    },
    {
      id: 4,
      opponent: 'Kolkata Knights',
      date: '2026-08-05T19:00:00',
      venue: 'Eden Gardens, Kolkata',
      status: 'Upcoming'
    }
  ];

  const completedFixtures = [
    {
      id: 5,
      opponent: 'Bangalore Blasters',
      date: '2026-06-25T18:00:00',
      venue: 'M. Chinnaswamy Stadium, Bangalore',
      status: 'Completed'
    },
    {
      id: 6,
      opponent: 'Hyderabad Heroes',
      date: '2026-06-18T19:30:00',
      venue: 'Rajiv Gandhi Stadium, Hyderabad',
      status: 'Completed'
    },
    {
      id: 7,
      opponent: 'Punjab Panthers',
      date: '2026-06-11T18:00:00',
      venue: 'PCA Stadium, Mohali',
      status: 'Completed'
    }
  ];

  const leagueTable = [
    { position: 1, team: 'Mumbai Warriors', played: 24, won: 18, lost: 6, points: 36 },
    { position: 2, team: 'Rajasthani Yodhas', played: 24, won: 16, lost: 8, points: 32 },
    { position: 3, team: 'Delhi Dynamos', played: 24, won: 15, lost: 9, points: 30 },
    { position: 4, team: 'Chennai Challengers', played: 24, won: 14, lost: 10, points: 28 },
    { position: 5, team: 'Bangalore Blasters', played: 24, won: 12, lost: 12, points: 24 },
    { position: 6, team: 'Kolkata Knights', played: 24, won: 10, lost: 14, points: 20 },
    { position: 7, team: 'Hyderabad Heroes', played: 24, won: 8, lost: 16, points: 16 },
    { position: 8, team: 'Punjab Panthers', played: 24, won: 7, lost: 17, points: 14 }
  ];

  return (
    <>
      <Helmet>
        <title>Fixtures - Rajasthani Yodhas | Match Schedule</title>
        <meta name="description" content="View the complete match schedule for Rajasthani Yodhas. Check upcoming fixtures, completed matches, and league standings." />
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
              Match Fixtures
            </h1>
            <p className="text-xl md:text-2xl text-white/90 max-w-3xl mx-auto leading-relaxed">
              Follow our journey through the season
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
            className="mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-balance" style={{letterSpacing: '-0.02em'}}>
              Upcoming Matches
            </h2>
            <p className="text-lg text-muted-foreground">
              Don't miss our next games
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-24">
            {upcomingFixtures.map((fixture, index) => (
              <motion.div
                key={fixture.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <FixtureCard fixture={fixture} />
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-balance" style={{letterSpacing: '-0.02em'}}>
              Completed Matches
            </h2>
            <p className="text-lg text-muted-foreground">
              Recent fixtures
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {completedFixtures.map((fixture, index) => (
              <motion.div
                key={fixture.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <FixtureCard fixture={fixture} />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-muted">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-balance" style={{letterSpacing: '-0.02em'}}>
              League Table
            </h2>
            <p className="text-lg text-muted-foreground">
              Current standings
            </p>
          </motion.div>

          <Card>
            <CardContent className="p-0">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-border">
                      <th className="text-left p-4 font-semibold">Position</th>
                      <th className="text-left p-4 font-semibold">Team</th>
                      <th className="text-center p-4 font-semibold">Played</th>
                      <th className="text-center p-4 font-semibold">Won</th>
                      <th className="text-center p-4 font-semibold">Lost</th>
                      <th className="text-center p-4 font-semibold">Points</th>
                    </tr>
                  </thead>
                  <tbody>
                    {leagueTable.map((row, index) => (
                      <motion.tr
                        key={row.position}
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.4, delay: index * 0.05 }}
                        viewport={{ once: true }}
                        className={`border-b border-border ${row.team === 'Rajasthani Yodhas' ? 'bg-primary/5' : ''}`}
                      >
                        <td className="p-4">
                          <span className={`inline-flex items-center justify-center w-8 h-8 rounded-lg font-bold ${row.team === 'Rajasthani Yodhas' ? 'bg-primary text-primary-foreground' : 'bg-muted'}`}>
                            {row.position}
                          </span>
                        </td>
                        <td className="p-4 font-medium">{row.team}</td>
                        <td className="p-4 text-center">{row.played}</td>
                        <td className="p-4 text-center">{row.won}</td>
                        <td className="p-4 text-center">{row.lost}</td>
                        <td className="p-4 text-center font-bold text-primary">{row.points}</td>
                      </motion.tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      <Footer />
    </>
  );
}

export default FixturesPage;
