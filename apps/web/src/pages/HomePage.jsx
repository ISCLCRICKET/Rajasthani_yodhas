import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Trophy, Target, Users, Award, ArrowRight, Mail, Phone, MapPin, Calendar } from 'lucide-react';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';
import StatCard from '@/components/StatCard.jsx';
import PlayerCard from '@/components/PlayerCard.jsx';
import FixtureCard from '@/components/FixtureCard.jsx';

import ResultCard from '@/components/ResultCard.jsx';
import GalleryImage from '@/components/GalleryImage.jsx';
import SponsorLogo from '@/components/SponsorLogo.jsx';
import SectionDivider from '@/components/SectionDivider.jsx';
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

      <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-28">
         <div className="absolute inset-0">
  <img
    src="/images/team_pic2.png"
    alt="Rajasthani Yodhas Team Photo"
    className="w-full h-full object-cover object-[center_38%]"
  />

  {/* Blue & Gold Overlay */}
  <div className="absolute inset-0 bg-gradient-to-br from-[#0D47A1]/85 via-[#0A357A]/70 to-black/60" />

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
        <img
    src="/images/logos/ry-logo.png"
    alt="Rajasthani Yodhas"
    className="w-48 md:w-56 mx-auto mb-8 rounded-3xl animate-float shadow-2xl object-cover"
/>
<h1
  className="text-5xl md:text-6xl lg:text-7xl font-bold mb-6"
  style={{
    letterSpacing: "-0.02em",
    fontFamily: "Cinzel"
  }}
>
  <span className="text-white">RAJASTHANI</span>
  <span className="block text-[#E8A300]">YODHAS</span>
</h1>
            <p className="text-xl md:text-2xl text-white/90 mb-12 max-w-3xl mx-auto leading-relaxed">
              The Pride of Rajasthan. The Spirit of Warriors. The Future of Softball Cricket.
            </p>
            
          </motion.div>
        </div>
      </section>
      {/* ================= ISCL SECTION ================= */}

<section className="py-24 bg-gradient-to-b from-white to-gray-100">

  <div className="max-w-6xl mx-auto px-6">
<div className="text-center">

      {/* ISCL Logo */}

      <a
        href="https://isclcricket.in/"
        target="_blank"
        rel="noopener noreferrer"
        className="inline-block hover:scale-105 transition duration-300"
      >
        <img
          src="/images/logos/iscl-logo.png"
          alt="ISCL"
          className="h-28 mx-auto mb-8"
        />
      </a>

      {/* Title */}

      <p className="uppercase tracking-[0.45em] text-[#E8A300] text-sm font-semibold mb-3">

        OFFICIAL FRANCHISE

      </p>

      <h2
        className="text-5xl font-bold text-[#0D47A1] mb-8"
        style={{ fontFamily: "Cinzel" }}
      >
        INDIAN SOFTBALL
        <br />
        CRICKET LEAGUE
      </h2>

      {/* Divider */}

      <div className="w-32 h-1 bg-[#E8A300] mx-auto rounded-full mb-10"></div>

      {/* Description */}

      <p className="text-lg text-gray-700 leading-9 max-w-4xl mx-auto">

        Rajasthani Yodhas proudly represents the state of Rajasthan in the

        <span className="font-semibold text-[#0D47A1]">

          {" "}Indian Softball Cricket League (ISCL)

        </span>

        , promoting excellence, sportsmanship, and the fearless warrior spirit that defines Rajasthan.

        As an official ISCL franchise, our mission is to inspire young talent,

        strengthen the softball cricket community, and carry forward the league's

        vision of taking the sport from

        <span className="font-semibold text-[#E8A300]">

          {" "}Gully to Glory.

        </span>

      </p>

      {/* Tagline */}

      <div className="my-10">

        <p
          className="text-3xl text-[#E8A300] italic"
          style={{ fontFamily: "Cinzel" }}
        >
          "Gully to Glory"
        </p>

      </div>

      {/* Button */}

      <a
        href="https://isclcricket.in/"
        target="_blank"
        rel="noopener noreferrer"
      >

        <Button
          className="bg-[#0D47A1] hover:bg-[#08306B] text-white px-10 py-6 rounded-full text-lg shadow-xl"
        >
          Explore ISCL Website →
        </Button>

      </a>
</div>

  </div>

</section>

      <SectionDivider icon={Trophy} className="bg-gradient-to-b from-gray-100 to-muted py-6" />
      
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

      <SectionDivider icon={Calendar} className="bg-muted py-6" />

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

      <SectionDivider icon={Award} className="bg-gradient-to-b from-muted to-background py-6" />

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

      <SectionDivider icon={Users} className="bg-gradient-to-b from-background to-muted py-6" />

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


      {selectedImage && <div className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4" onClick={() => setSelectedImage(null)}>
          <div className="max-w-5xl w-full">
            <img src={selectedImage.url} alt={selectedImage.title} className="w-full h-auto rounded-2xl" />
          </div>
        </div>}

      <Footer />
    </>;
}
export default HomePage;