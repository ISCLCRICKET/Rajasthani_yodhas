import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Trophy, Target, Users, Award, ArrowRight, Mail, Phone, MapPin } from 'lucide-react';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';
import StatCard from '@/components/StatCard.jsx';
import PlayerCard from '@/components/PlayerCard.jsx';
import FixtureCard from '@/components/FixtureCard.jsx';
import ResultCard from '@/components/ResultCard.jsx';
import NewsCard from '@/components/NewsCard.jsx';
import GalleryImage from '@/components/GalleryImage.jsx';
import SponsorLogo from '@/components/SponsorLogo.jsx';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { toast } from 'sonner';
function HomePage() {
  const [contactForm, setContactForm] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [selectedImage, setSelectedImage] = useState(null);
  const teamStats = [{
    label: 'Matches Played',
    value: 24,
    icon: Trophy
  }, {
    label: 'Wins',
    value: 16,
    icon: Award
  }, {
    label: 'Losses',
    value: 8,
    icon: Target
  }, {
    label: 'Win Percentage',
    value: 66.7,
    suffix: '%',
    icon: Trophy
  }, {
    label: 'Total Runs',
    value: 1245,
    icon: Target
  }, {
    label: 'Total Wickets',
    value: 89,
    icon: Award
  }];
  const featuredPlayers = [{
    id: 1,
    name: 'Arjun Sharma',
    role: 'Captain & All-Rounder',
    jerseyNumber: 7,
    isCaptain: true,
    nationality: 'India',
    battingStyle: 'Right-hand bat',
    bowlingStyle: 'Right-arm medium',
    photo: 'https://images.unsplash.com/photo-1566753323558-f4e0952af115?w=400',
    stats: {
      matches: 24,
      runs: 487,
      wickets: 18
    }
  }, {
    id: 2,
    name: 'Vikram Singh',
    role: 'Opening Batter',
    jerseyNumber: 10,
    isCaptain: false,
    nationality: 'India',
    battingStyle: 'Right-hand bat',
    bowlingStyle: null,
    photo: 'https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?w=400',
    stats: {
      matches: 22,
      runs: 612,
      wickets: 0
    }
  }, {
    id: 3,
    name: 'Rajesh Kumar',
    role: 'Fast Bowler',
    jerseyNumber: 99,
    isCaptain: false,
    nationality: 'India',
    battingStyle: 'Right-hand bat',
    bowlingStyle: 'Right-arm fast',
    photo: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400',
    stats: {
      matches: 20,
      runs: 89,
      wickets: 34
    }
  }, {
    id: 4,
    name: 'Aditya Patel',
    role: 'Wicket Keeper',
    jerseyNumber: 1,
    isCaptain: false,
    nationality: 'India',
    battingStyle: 'Left-hand bat',
    bowlingStyle: null,
    photo: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400',
    stats: {
      matches: 24,
      runs: 398,
      wickets: 0
    }
  }];
  const upcomingFixtures = [{
    id: 1,
    opponent: 'Mumbai Warriors',
    date: '2026-07-15T18:00:00',
    venue: 'Sawai Mansingh Stadium, Jaipur',
    status: 'Upcoming'
  }, {
    id: 2,
    opponent: 'Delhi Dynamos',
    date: '2026-07-22T19:30:00',
    venue: 'Arun Jaitley Stadium, Delhi',
    status: 'Upcoming'
  }];
  const latestResults = [{
    id: 1,
    opponent: 'Bangalore Blasters',
    date: '2026-06-25',
    ryScore: '187/6',
    opponentScore: '165/9',
    winner: 'Rajasthani Yodhas',
    playerOfMatch: 'Arjun Sharma (78 runs, 2 wickets)',
    summary: 'Rajasthani Yodhas won by 22 runs in a thrilling encounter. Captain Arjun Sharma led from the front with a brilliant all-round performance.'
  }];
  const galleryImages = [{
    id: 1,
    url: 'https://images.unsplash.com/photo-1684910494051-01121f5b14dd?w=800',
    title: 'Victory Celebration',
    category: 'Match Day'
  }, {
    id: 2,
    url: 'https://images.unsplash.com/photo-1671437368609-127461644c28?w=800',
    title: 'Team Huddle',
    category: 'Practice'
  }, {
    id: 3,
    url: 'https://images.unsplash.com/photo-1538571939532-3362e71d81c7?w=800',
    title: 'Match Action',
    category: 'Match Day'
  }, {
    id: 4,
    url: 'https://images.unsplash.com/photo-1687709645969-0fb890c168c7?w=800',
    title: 'Training Session',
    category: 'Practice'
  }, {
    id: 5,
    url: 'https://images.unsplash.com/photo-1577950739102-e33ec9e15613?w=800',
    title: 'Trophy Moment',
    category: 'Celebrations'
  }, {
    id: 6,
    url: 'https://images.unsplash.com/photo-1699400348434-164b81021d9a?w=800',
    title: 'Fan Support',
    category: 'Fans'
  }];
  const latestNews = [{
    id: 1,
    title: 'Rajasthani Yodhas secure thrilling victory against Bangalore Blasters',
    description: 'Captain Arjun Sharma leads the team to a 22-run victory with an outstanding all-round performance.',
    image: 'https://images.unsplash.com/photo-1531415074968-036ba1b575da?w=800',
    date: '2026-06-26'
  }, {
    id: 2,
    title: 'New signing: Fast bowler joins Rajasthani Yodhas squad',
    description: 'The team announces the addition of experienced fast bowler to strengthen the bowling attack.',
    image: 'https://images.unsplash.com/photo-1624526267942-ab0ff8a3e972?w=800',
    date: '2026-06-20'
  }, {
    id: 3,
    title: 'Training camp begins ahead of crucial fixtures',
    description: 'Team gears up for upcoming matches with intensive training sessions at home ground.',
    image: 'https://images.unsplash.com/photo-1589487391730-58f20eb2c308?w=800',
    date: '2026-06-15'
  }];
  const sponsors = [{
    id: 1,
    name: 'Royal Bank',
    initials: 'RB',
    category: 'Title Sponsor'
  }, {
    id: 2,
    name: 'Tech Solutions',
    initials: 'TS',
    category: 'Official Partner'
  }, {
    id: 3,
    name: 'Sports Gear',
    initials: 'SG',
    category: 'Official Partner'
  }, {
    id: 4,
    name: 'Energy Drink',
    initials: 'ED',
    category: 'Associate Partner'
  }];
  const handleContactSubmit = e => {
    e.preventDefault();
    if (contactForm.name && contactForm.email && contactForm.subject && contactForm.message) {
      const submissions = JSON.parse(localStorage.getItem('contactSubmissions') || '[]');
      submissions.push({
        ...contactForm,
        date: new Date().toISOString()
      });
      localStorage.setItem('contactSubmissions', JSON.stringify(submissions));
      toast.success('Message sent successfully');
      setContactForm({
        name: '',
        email: '',
        subject: '',
        message: ''
      });
    } else {
      toast.error('Please fill in all fields');
    }
  };
  return <>
      <Helmet>
        <title>Rajasthani Yodhas - The Pride of Rajasthan | ISCL Team</title>
        <meta name="description" content="Official website of Rajasthani Yodhas softball cricket team. Follow our journey in the ISCL with latest news, fixtures, results, and player profiles." />
      </Helmet>

      <Header />

      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img src="https://horizons-cdn.hostinger.com/c08f80aa-5c30-4737-be1f-b17a082df271/final_rajasthan_logo-1Bq5e.png" alt="Stadium lights background" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-br from-primary/90 via-primary/70 to-secondary/60" />
          <div className="golden-particles" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div initial={{
          opacity: 0,
          y: 30
        }} animate={{
          opacity: 1,
          y: 0
        }} transition={{
          duration: 0.8
        }}>
            <div className="w-32 h-32 bg-white/10 backdrop-blur-sm rounded-3xl flex items-center justify-center mx-auto mb-8 animate-float">
              <span className="text-6xl font-bold text-white">RY</span>
            </div>
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-6" style={{
            letterSpacing: '-0.02em'
          }}>
              RAJASTHANI YODHAS
            </h1>
            <p className="text-xl md:text-2xl text-white/90 mb-12 max-w-3xl mx-auto leading-relaxed">
              The Pride of Rajasthan. The Spirit of Warriors. The Future of Softball Cricket.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button asChild size="lg" className="bg-secondary text-secondary-foreground hover:bg-secondary/90 text-lg px-8 py-6">
                <Link to="/players">
                  <Users className="mr-2 h-5 w-5" />
                  Meet the Team
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="bg-white/10 backdrop-blur-sm text-white border-white/30 hover:bg-white/20 text-lg px-8 py-6">
                <Link to="/news">
                  Latest News
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <motion.div initial={{
            opacity: 0,
            x: -30
          }} whileInView={{
            opacity: 1,
            x: 0
          }} transition={{
            duration: 0.6
          }} viewport={{
            once: true
          }}>
              <img src="https://images.unsplash.com/photo-1677868818231-b5e09bcfc5e3?w=800" alt="Rajasthani Yodhas team spirit" className="rounded-2xl shadow-2xl" />
            </motion.div>
            <motion.div initial={{
            opacity: 0,
            x: 30
          }} whileInView={{
            opacity: 1,
            x: 0
          }} transition={{
            duration: 0.6
          }} viewport={{
            once: true
          }}>
              <h2 className="text-4xl md:text-5xl font-bold mb-6 text-balance" style={{
              letterSpacing: '-0.02em'
            }}>
                About Rajasthani Yodhas
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                Representing the warrior spirit of Rajasthan, Rajasthani Yodhas embodies the values of courage, teamwork, and excellence in softball cricket. Our team brings together talented players who share a passion for the game and a commitment to bringing glory to Rajasthan.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed mb-8">
                Competing in the Indian Softball Cricket League (ISCL), we strive to showcase the best of Rajasthani talent while upholding the highest standards of sportsmanship and discipline. Every match is an opportunity to honor our heritage and inspire the next generation of cricketers.
              </p>
              <Button asChild size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90">
                <Link to="/about">
                  Learn More About Us
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="py-24 bg-muted">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial={{
          opacity: 0,
          y: 20
        }} whileInView={{
          opacity: 1,
          y: 0
        }} transition={{
          duration: 0.6
        }} viewport={{
          once: true
        }} className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-balance" style={{
            letterSpacing: '-0.02em'
          }}>
              Team Statistics
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Our performance in numbers
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {teamStats.map((stat, index) => <motion.div key={stat.label} initial={{
            opacity: 0,
            y: 20
          }} whileInView={{
            opacity: 1,
            y: 0
          }} transition={{
            duration: 0.6,
            delay: index * 0.1
          }} viewport={{
            once: true
          }}>
                <StatCard {...stat} />
              </motion.div>)}
          </div>
        </div>
      </section>

      <section className="py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial={{
          opacity: 0,
          y: 20
        }} whileInView={{
          opacity: 1,
          y: 0
        }} transition={{
          duration: 0.6
        }} viewport={{
          once: true
        }} className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-balance" style={{
            letterSpacing: '-0.02em'
          }}>
              Featured Players
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Meet the stars of our squad
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {featuredPlayers.map((player, index) => <motion.div key={player.id} initial={{
            opacity: 0,
            y: 20
          }} whileInView={{
            opacity: 1,
            y: 0
          }} transition={{
            duration: 0.6,
            delay: index * 0.1
          }} viewport={{
            once: true
          }}>
                <PlayerCard player={player} onClick={() => {}} />
              </motion.div>)}
          </div>

          <div className="text-center mt-12">
            <Button asChild size="lg" variant="outline">
              <Link to="/players">
                View Full Squad
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      <section className="py-24 bg-muted">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial={{
          opacity: 0,
          y: 20
        }} whileInView={{
          opacity: 1,
          y: 0
        }} transition={{
          duration: 0.6
        }} viewport={{
          once: true
        }} className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-balance" style={{
            letterSpacing: '-0.02em'
          }}>
              Upcoming Fixtures
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Don't miss our next matches
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {upcomingFixtures.map((fixture, index) => <motion.div key={fixture.id} initial={{
            opacity: 0,
            y: 20
          }} whileInView={{
            opacity: 1,
            y: 0
          }} transition={{
            duration: 0.6,
            delay: index * 0.1
          }} viewport={{
            once: true
          }}>
                <FixtureCard fixture={fixture} />
              </motion.div>)}
          </div>

          <div className="text-center mt-12">
            <Button asChild size="lg" variant="outline">
              <Link to="/fixtures">
                View Full Schedule
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      <section className="py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial={{
          opacity: 0,
          y: 20
        }} whileInView={{
          opacity: 1,
          y: 0
        }} transition={{
          duration: 0.6
        }} viewport={{
          once: true
        }} className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-balance" style={{
            letterSpacing: '-0.02em'
          }}>
              Latest Results
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Recent match outcomes
            </p>
          </motion.div>

          <div className="max-w-2xl mx-auto">
            {latestResults.map((result, index) => <motion.div key={result.id} initial={{
            opacity: 0,
            y: 20
          }} whileInView={{
            opacity: 1,
            y: 0
          }} transition={{
            duration: 0.6,
            delay: index * 0.1
          }} viewport={{
            once: true
          }}>
                <ResultCard result={result} />
              </motion.div>)}
          </div>

          <div className="text-center mt-12">
            <Button asChild size="lg" variant="outline">
              <Link to="/results">
                View All Results
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      <section className="py-24 bg-muted">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial={{
          opacity: 0,
          y: 20
        }} whileInView={{
          opacity: 1,
          y: 0
        }} transition={{
          duration: 0.6
        }} viewport={{
          once: true
        }} className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-balance" style={{
            letterSpacing: '-0.02em'
          }}>
              Team Gallery
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Moments that define us
            </p>
          </motion.div>

          <div className="columns-1 md:columns-2 lg:columns-3 gap-6">
            {galleryImages.map((image, index) => <motion.div key={image.id} initial={{
            opacity: 0,
            y: 20
          }} whileInView={{
            opacity: 1,
            y: 0
          }} transition={{
            duration: 0.6,
            delay: index * 0.1
          }} viewport={{
            once: true
          }} className="mb-6 break-inside-avoid">
                <GalleryImage image={image} onClick={() => setSelectedImage(image)} />
              </motion.div>)}
          </div>

          <div className="text-center mt-12">
            <Button asChild size="lg" variant="outline">
              <Link to="/gallery">
                View Full Gallery
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      <section className="py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial={{
          opacity: 0,
          y: 20
        }} whileInView={{
          opacity: 1,
          y: 0
        }} transition={{
          duration: 0.6
        }} viewport={{
          once: true
        }} className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-balance" style={{
            letterSpacing: '-0.02em'
          }}>
              Latest News
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Stay updated with team news
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {latestNews.map((article, index) => <motion.div key={article.id} initial={{
            opacity: 0,
            y: 20
          }} whileInView={{
            opacity: 1,
            y: 0
          }} transition={{
            duration: 0.6,
            delay: index * 0.1
          }} viewport={{
            once: true
          }}>
                <NewsCard article={article} />
              </motion.div>)}
          </div>

          <div className="text-center mt-12">
            <Button asChild size="lg" variant="outline">
              <Link to="/news">
                View All News
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      <section className="py-24 bg-muted">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial={{
          opacity: 0,
          y: 20
        }} whileInView={{
          opacity: 1,
          y: 0
        }} transition={{
          duration: 0.6
        }} viewport={{
          once: true
        }} className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-balance" style={{
            letterSpacing: '-0.02em'
          }}>
              Our Sponsors
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Proud partners in our journey
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {sponsors.map((sponsor, index) => <motion.div key={sponsor.id} initial={{
            opacity: 0,
            y: 20
          }} whileInView={{
            opacity: 1,
            y: 0
          }} transition={{
            duration: 0.6,
            delay: index * 0.1
          }} viewport={{
            once: true
          }}>
                <SponsorLogo sponsor={sponsor} />
              </motion.div>)}
          </div>

          <div className="text-center mt-12">
            <Button asChild size="lg" variant="outline">
              <Link to="/sponsors">
                View All Sponsors
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      <section className="py-24 bg-background">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial={{
          opacity: 0,
          y: 20
        }} whileInView={{
          opacity: 1,
          y: 0
        }} transition={{
          duration: 0.6
        }} viewport={{
          once: true
        }} className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-balance" style={{
            letterSpacing: '-0.02em'
          }}>
              Get in Touch
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Have questions? We'd love to hear from you
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            <div className="text-center p-6 bg-muted rounded-2xl">
              <Mail className="h-8 w-8 text-primary mx-auto mb-4" />
              <h3 className="font-semibold mb-2">Email</h3>
              <p className="text-sm text-muted-foreground">info@rajasthaniyodhas.com</p>
            </div>
            <div className="text-center p-6 bg-muted rounded-2xl">
              <Phone className="h-8 w-8 text-primary mx-auto mb-4" />
              <h3 className="font-semibold mb-2">Phone</h3>
              <p className="text-sm text-muted-foreground">+91 98765 43210</p>
            </div>
            <div className="text-center p-6 bg-muted rounded-2xl">
              <MapPin className="h-8 w-8 text-primary mx-auto mb-4" />
              <h3 className="font-semibold mb-2">Location</h3>
              <p className="text-sm text-muted-foreground">Jaipur, Rajasthan</p>
            </div>
          </div>

          <form onSubmit={handleContactSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label htmlFor="name" className="block text-sm font-medium mb-2">Name</label>
                <Input id="name" type="text" value={contactForm.name} onChange={e => setContactForm({
                ...contactForm,
                name: e.target.value
              })} placeholder="Your name" className="text-foreground" />
              </div>
              <div>
                <label htmlFor="email" className="block text-sm font-medium mb-2">Email</label>
                <Input id="email" type="email" value={contactForm.email} onChange={e => setContactForm({
                ...contactForm,
                email: e.target.value
              })} placeholder="your.email@example.com" className="text-foreground" />
              </div>
            </div>
            <div>
              <label htmlFor="subject" className="block text-sm font-medium mb-2">Subject</label>
              <Input id="subject" type="text" value={contactForm.subject} onChange={e => setContactForm({
              ...contactForm,
              subject: e.target.value
            })} placeholder="What is this about?" className="text-foreground" />
            </div>
            <div>
              <label htmlFor="message" className="block text-sm font-medium mb-2">Message</label>
              <Textarea id="message" value={contactForm.message} onChange={e => setContactForm({
              ...contactForm,
              message: e.target.value
            })} placeholder="Your message" rows={6} className="text-foreground" />
            </div>
            <Button type="submit" size="lg" className="w-full bg-primary text-primary-foreground hover:bg-primary/90">
              Send Message
            </Button>
          </form>
        </div>
      </section>

      {selectedImage && <div className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4" onClick={() => setSelectedImage(null)}>
          <div className="max-w-5xl w-full">
            <img src={selectedImage.url} alt={selectedImage.title} className="w-full h-auto rounded-2xl" />
          </div>
        </div>}

      <Footer />
    </>;
}
export default HomePage;