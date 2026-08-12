
import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';
import PlayerCard from '@/components/PlayerCard.jsx';

function SquadPage() {
  const players = [
    { name: 'Arjun Mehta', role: 'Batsman', jerseyNumber: '10', photo: null },
    { name: 'Vikram Singh', role: 'Bowler', jerseyNumber: '7', photo: null },
    { name: 'Rohan Kapoor', role: 'All-rounder', jerseyNumber: '23', photo: null },
    { name: 'Aditya Sharma', role: 'Wicket-keeper', jerseyNumber: '1', photo: null },
    { name: 'Karan Patel', role: 'Batsman', jerseyNumber: '18', photo: null },
    { name: 'Siddharth Reddy', role: 'Bowler', jerseyNumber: '9', photo: null },
    { name: 'Aarav Gupta', role: 'All-rounder', jerseyNumber: '15', photo: null },
    { name: 'Ishaan Verma', role: 'Batsman', jerseyNumber: '12', photo: null },
    { name: 'Nikhil Joshi', role: 'Bowler', jerseyNumber: '21', photo: null },
    { name: 'Rahul Desai', role: 'All-rounder', jerseyNumber: '5', photo: null },
  ];

  return (
    <>
      <Helmet>
        <title>Squad - Delhi Dare Strikers Team Roster</title>
        <meta
          name="description"
          content="Meet the talented athletes of Delhi Dare Strikers representing the capital city on the national softball cricket stage in ISCL 2026."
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
                Meet the squad
              </h1>
              <p className="text-xl text-white/90 max-w-3xl mx-auto leading-relaxed">
                The talented athletes representing Delhi with pride and passion in ISCL 2026
              </p>
            </motion.div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
              {players.map((player, index) => (
                <PlayerCard key={player.jerseyNumber} player={player} index={index} />
              ))}
            </div>
          </div>
        </section>

        <Footer />
      </div>
    </>
  );
}

export default SquadPage;
