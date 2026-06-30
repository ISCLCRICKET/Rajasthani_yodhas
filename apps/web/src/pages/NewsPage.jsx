
import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Calendar } from 'lucide-react';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';
import NewsCard from '@/components/NewsCard.jsx';
import { Card, CardContent } from '@/components/ui/card';

function NewsPage() {
  const featuredArticle = {
    id: 'featured',
    title: 'Rajasthani Yodhas secure thrilling victory against Bangalore Blasters',
    description: 'In a nail-biting encounter at M. Chinnaswamy Stadium, Rajasthani Yodhas emerged victorious by 22 runs against Bangalore Blasters. Captain Arjun Sharma led from the front with an outstanding all-round performance.',
    image: 'https://images.unsplash.com/photo-1531415074968-036ba1b575da?w=1200',
    date: '2026-06-26',
    content: 'Captain Arjun Sharma scored a brilliant 78 runs off 52 balls and then took 2 crucial wickets to help Rajasthani Yodhas defend their total of 187/6. The match saw several momentum shifts, but the Yodhas held their nerve in the final overs to secure a memorable victory.'
  };

  const recentArticles = [
    {
      id: 1,
      title: 'New signing: Fast bowler joins Rajasthani Yodhas squad',
      description: 'The team announces the addition of experienced fast bowler to strengthen the bowling attack for the upcoming crucial fixtures.',
      image: 'https://images.unsplash.com/photo-1624526267942-ab0ff8a3e972?w=800',
      date: '2026-06-20'
    },
    {
      id: 2,
      title: 'Training camp begins ahead of crucial fixtures',
      description: 'Team gears up for upcoming matches with intensive training sessions at home ground in Jaipur.',
      image: 'https://images.unsplash.com/photo-1589487391730-58f20eb2c308?w=800',
      date: '2026-06-15'
    },
    {
      id: 3,
      title: 'Vikram Singh reaches 500-run milestone',
      description: 'Opening batter Vikram Singh becomes the first Rajasthani Yodhas player to score 500 runs in a single season.',
      image: 'https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?w=800',
      date: '2026-06-10'
    },
    {
      id: 4,
      title: 'Community outreach: Team visits local schools',
      description: 'Rajasthani Yodhas players inspire young cricketers during visit to schools in Jaipur.',
      image: 'https://images.unsplash.com/photo-1566753323558-f4e0952af115?w=800',
      date: '2026-06-05'
    },
    {
      id: 5,
      title: 'Rajesh Kumar takes hat-trick against Punjab Panthers',
      description: 'Fast bowler Rajesh Kumar achieves rare feat with three wickets in three consecutive balls.',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800',
      date: '2026-05-30'
    },
    {
      id: 6,
      title: 'Season review: Halfway through the campaign',
      description: 'Analyzing Rajasthani Yodhas performance at the midpoint of the ISCL season.',
      image: 'https://images.unsplash.com/photo-1538571939532-3362e71d81c7?w=800',
      date: '2026-05-25'
    }
  ];

  const latestUpdates = [
    { date: '2026-06-28', update: 'Training session scheduled for tomorrow at 9 AM' },
    { date: '2026-06-27', update: 'Ticket sales open for next home match' },
    { date: '2026-06-26', update: 'Post-match press conference highlights available' },
    { date: '2026-06-25', update: 'Match day: Rajasthani Yodhas vs Bangalore Blasters' },
    { date: '2026-06-24', update: 'Team departs for Bangalore' }
  ];

  return (
    <>
      <Helmet>
        <title>News - Rajasthani Yodhas | Latest Updates</title>
        <meta name="description" content="Stay updated with the latest news, match reports, and announcements from Rajasthani Yodhas softball cricket team." />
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
              Latest News
            </h1>
            <p className="text-xl md:text-2xl text-white/90 max-w-3xl mx-auto leading-relaxed">
              Stay updated with team news and announcements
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
            className="mb-24"
          >
            <Card className="overflow-hidden">
              <div className="relative aspect-[21/9] overflow-hidden">
                <img
                  src={featuredArticle.image}
                  alt={featuredArticle.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-8 md:p-12">
                  <div className="flex items-center gap-2 text-white/90 mb-4">
                    <Calendar className="h-5 w-5" />
                    <span className="text-sm">
                      {new Date(featuredArticle.date).toLocaleDateString('en-US', { 
                        year: 'numeric', 
                        month: 'long', 
                        day: 'numeric' 
                      })}
                    </span>
                  </div>
                  <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4 text-balance" style={{letterSpacing: '-0.02em'}}>
                    {featuredArticle.title}
                  </h2>
                  <p className="text-lg text-white/90 max-w-3xl leading-relaxed">
                    {featuredArticle.content}
                  </p>
                </div>
              </div>
            </Card>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
                className="mb-12"
              >
                <h2 className="text-3xl md:text-4xl font-bold mb-8 text-balance" style={{letterSpacing: '-0.02em'}}>
                  Recent Articles
                </h2>
              </motion.div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {recentArticles.map((article, index) => (
                  <motion.div
                    key={article.id}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                    viewport={{ once: true }}
                  >
                    <NewsCard article={article} />
                  </motion.div>
                ))}
              </div>
            </div>

            <div>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
              >
                <h3 className="text-2xl font-bold mb-6">Latest Updates</h3>
                <Card>
                  <CardContent className="p-6">
                    <div className="space-y-6">
                      {latestUpdates.map((update, index) => (
                        <div key={index} className="pb-6 border-b border-border last:border-0 last:pb-0">
                          <div className="text-sm text-muted-foreground mb-2">
                            {new Date(update.date).toLocaleDateString('en-US', { 
                              month: 'short', 
                              day: 'numeric' 
                            })}
                          </div>
                          <p className="text-sm leading-relaxed">{update.update}</p>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}

export default NewsPage;
