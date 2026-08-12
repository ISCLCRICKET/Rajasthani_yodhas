
import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';
import NewsCard from '@/components/NewsCard.jsx';

function NewsPage() {
  const articles = [
    {
      title: 'Delhi Dare Strikers announce squad for ISCL 2026',
      date: 'June 15, 2026',
      excerpt: 'The franchise unveils a powerful lineup combining experienced veterans with promising young talent for the inaugural season.',
      image: 'https://images.unsplash.com/photo-1687709645969-0fb890c168c7',
    },
    {
      title: 'Training camp begins at Arun Jaitley Stadium',
      date: 'June 20, 2026',
      excerpt: 'Players gather for intensive pre-season training as the team prepares for their first match in the league.',
      image: 'https://images.unsplash.com/photo-1568364420689-925cd7919069',
    },
    {
      title: 'Captain Arjun Mehta speaks ahead of season opener',
      date: 'June 25, 2026',
      excerpt: 'The team captain shares his vision for the season and discusses the squad\'s preparation and strategy.',
      image: 'https://images.unsplash.com/photo-1565787113675-4ebc851bfb55',
    },
    {
      title: 'Delhi Dare Strikers partner with local cricket academies',
      date: 'June 28, 2026',
      excerpt: 'The franchise announces grassroots development initiatives to nurture young cricket talent across Delhi.',
      image: 'https://images.unsplash.com/photo-1698823104109-cb254da3a3cf',
    },
    {
      title: 'New coaching staff brings international experience',
      date: 'July 1, 2026',
      excerpt: 'The team welcomes renowned coaches with proven track records in developing championship-winning squads.',
      image: 'https://images.unsplash.com/photo-1687709645969-0fb890c168c7',
    },
    {
      title: 'Fan engagement programs launched across the capital',
      date: 'July 3, 2026',
      excerpt: 'Delhi Dare Strikers introduce innovative fan experiences and community outreach initiatives.',
      image: 'https://images.unsplash.com/photo-1565787113675-4ebc851bfb55',
    },
  ];

  return (
    <>
      <Helmet>
        <title>News - Delhi Dare Strikers Latest Updates</title>
        <meta
          name="description"
          content="Stay updated with the latest news, announcements, and stories from Delhi Dare Strikers in ISCL 2026."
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
                Latest news
              </h1>
              <p className="text-xl text-white/90 max-w-3xl mx-auto leading-relaxed">
                Stay updated with team announcements, match reports, and behind-the-scenes stories
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {articles.map((article, index) => (
                <NewsCard key={index} article={article} index={index} />
              ))}
            </div>
          </div>
        </section>

        <Footer />
      </div>
    </>
  );
}

export default NewsPage;
