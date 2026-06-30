
import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';
import PlayerCard from '@/components/PlayerCard.jsx';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';

function PlayersPage() {
  const [selectedRole, setSelectedRole] = useState('All');
  const [selectedPlayer, setSelectedPlayer] = useState(null);

  const roles = ['All', 'Batters', 'Bowlers', 'All-Rounders', 'Wicket Keepers'];

  const players = [
    {
      id: 1,
      name: 'Arjun Sharma',
      role: 'All-Rounder',
      jerseyNumber: 7,
      isCaptain: true,
      nationality: 'India',
      battingStyle: 'Right-hand bat',
      bowlingStyle: 'Right-arm medium',
      photo: 'https://images.unsplash.com/photo-1566753323558-f4e0952af115?w=400',
      stats: { matches: 24, runs: 487, wickets: 18, average: 32.4 }
    },
    {
      id: 2,
      name: 'Vikram Singh',
      role: 'Batter',
      jerseyNumber: 10,
      isCaptain: false,
      nationality: 'India',
      battingStyle: 'Right-hand bat',
      bowlingStyle: null,
      photo: 'https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?w=400',
      stats: { matches: 22, runs: 612, wickets: 0, average: 38.2 }
    },
    {
      id: 3,
      name: 'Rajesh Kumar',
      role: 'Bowler',
      jerseyNumber: 99,
      isCaptain: false,
      nationality: 'India',
      battingStyle: 'Right-hand bat',
      bowlingStyle: 'Right-arm fast',
      photo: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400',
      stats: { matches: 20, runs: 89, wickets: 34, average: 18.5 }
    },
    {
      id: 4,
      name: 'Aditya Patel',
      role: 'Wicket Keeper',
      jerseyNumber: 1,
      isCaptain: false,
      nationality: 'India',
      battingStyle: 'Left-hand bat',
      bowlingStyle: null,
      photo: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400',
      stats: { matches: 24, runs: 398, wickets: 0, average: 28.4 }
    },
    {
      id: 5,
      name: 'Sanjay Verma',
      role: 'Batter',
      jerseyNumber: 18,
      isCaptain: false,
      nationality: 'India',
      battingStyle: 'Left-hand bat',
      bowlingStyle: null,
      photo: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400',
      stats: { matches: 21, runs: 534, wickets: 0, average: 35.6 }
    },
    {
      id: 6,
      name: 'Karan Mehta',
      role: 'All-Rounder',
      jerseyNumber: 25,
      isCaptain: false,
      nationality: 'India',
      battingStyle: 'Right-hand bat',
      bowlingStyle: 'Right-arm off-spin',
      photo: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=400',
      stats: { matches: 19, runs: 312, wickets: 22, average: 24.8 }
    },
    {
      id: 7,
      name: 'Rohit Joshi',
      role: 'Bowler',
      jerseyNumber: 33,
      isCaptain: false,
      nationality: 'India',
      battingStyle: 'Right-hand bat',
      bowlingStyle: 'Left-arm fast',
      photo: 'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?w=400',
      stats: { matches: 18, runs: 67, wickets: 28, average: 19.2 }
    },
    {
      id: 8,
      name: 'Amit Rao',
      role: 'Batter',
      jerseyNumber: 45,
      isCaptain: false,
      nationality: 'India',
      battingStyle: 'Right-hand bat',
      bowlingStyle: null,
      photo: 'https://images.unsplash.com/photo-1463453091185-61582044d556?w=400',
      stats: { matches: 23, runs: 456, wickets: 0, average: 30.4 }
    }
  ];

  const filteredPlayers = selectedRole === 'All' 
    ? players 
    : players.filter(player => {
        if (selectedRole === 'Batters') return player.role === 'Batter';
        if (selectedRole === 'Bowlers') return player.role === 'Bowler';
        if (selectedRole === 'All-Rounders') return player.role === 'All-Rounder';
        if (selectedRole === 'Wicket Keepers') return player.role === 'Wicket Keeper';
        return true;
      });

  return (
    <>
      <Helmet>
        <title>Players - Rajasthani Yodhas | Meet Our Squad</title>
        <meta name="description" content="Meet the talented players of Rajasthani Yodhas. View player profiles, statistics, and learn about our squad members." />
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
              Our Squad
            </h1>
            <p className="text-xl md:text-2xl text-white/90 max-w-3xl mx-auto leading-relaxed">
              Meet the warriors who represent Rajasthan on the field
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-center gap-3 mb-16">
            {roles.map((role) => (
              <Button
                key={role}
                onClick={() => setSelectedRole(role)}
                variant={selectedRole === role ? 'default' : 'outline'}
                size="lg"
                className="transition-all duration-200"
              >
                {role}
              </Button>
            ))}
          </div>

          <motion.div
            layout
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
          >
            {filteredPlayers.map((player, index) => (
              <motion.div
                key={player.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
              >
                <PlayerCard player={player} onClick={() => setSelectedPlayer(player)} />
              </motion.div>
            ))}
          </motion.div>

          {filteredPlayers.length === 0 && (
            <div className="text-center py-16">
              <p className="text-lg text-muted-foreground">No players found in this category</p>
            </div>
          )}
        </div>
      </section>

      <Dialog open={!!selectedPlayer} onOpenChange={() => setSelectedPlayer(null)}>
        <DialogContent className="max-w-2xl">
          {selectedPlayer && (
            <>
              <DialogHeader>
                <DialogTitle className="text-3xl font-bold">{selectedPlayer.name}</DialogTitle>
              </DialogHeader>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                  <img
                    src={selectedPlayer.photo}
                    alt={selectedPlayer.name}
                    className="w-full rounded-2xl"
                  />
                </div>
                <div className="space-y-6">
                  <div>
                    <h3 className="text-sm font-medium text-muted-foreground mb-2">Role</h3>
                    <p className="text-lg font-semibold">{selectedPlayer.role}</p>
                  </div>
                  <div>
                    <h3 className="text-sm font-medium text-muted-foreground mb-2">Jersey Number</h3>
                    <p className="text-lg font-semibold">#{selectedPlayer.jerseyNumber}</p>
                  </div>
                  <div>
                    <h3 className="text-sm font-medium text-muted-foreground mb-2">Nationality</h3>
                    <p className="text-lg font-semibold">{selectedPlayer.nationality}</p>
                  </div>
                  <div>
                    <h3 className="text-sm font-medium text-muted-foreground mb-2">Batting Style</h3>
                    <p className="text-lg font-semibold">{selectedPlayer.battingStyle}</p>
                  </div>
                  {selectedPlayer.bowlingStyle && (
                    <div>
                      <h3 className="text-sm font-medium text-muted-foreground mb-2">Bowling Style</h3>
                      <p className="text-lg font-semibold">{selectedPlayer.bowlingStyle}</p>
                    </div>
                  )}
                  <div className="pt-6 border-t border-border">
                    <h3 className="text-lg font-semibold mb-4">Career Statistics</h3>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <p className="text-sm text-muted-foreground">Matches</p>
                        <p className="text-2xl font-bold text-primary">{selectedPlayer.stats.matches}</p>
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">Runs</p>
                        <p className="text-2xl font-bold text-primary">{selectedPlayer.stats.runs}</p>
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">Wickets</p>
                        <p className="text-2xl font-bold text-primary">{selectedPlayer.stats.wickets}</p>
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">Average</p>
                        <p className="text-2xl font-bold text-primary">{selectedPlayer.stats.average}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>

      <Footer />
    </>
  );
}

export default PlayersPage;
