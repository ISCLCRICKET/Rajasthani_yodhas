import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Building, Shield, Award, Users, Star } from 'lucide-react';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';
import { Card, CardContent } from '@/components/ui/card';

function OwnersPage() {
  const owners = [
    {
      name: 'Rakesh Kumar Sharma',
      role: 'Co-Owner & Chief Patron',
      image: '/images/hero/rakesh.png',
      positions: [
        'Director of GS International, Sikar',
        'Owner at Shivam Computers, Jaipur',
        'Partner at Golden Green Recyclers',
        'Proprietor at Aarav Infotech, Jaipur'
      ],
      bio: 'Mr. Rakesh Kumar Sharma is a visionary entrepreneur and leader whose strategic guidance has been key to the success and growth of Rajasthani Yodhas. Under his exceptional leadership and clear vision, Rajasthani Yodhas has risen to become a dominant force in the Indian Softball Cricket League (ISCL). With a strong commitment to bringing grassroots talent to the national stage, he has played a pivotal role in expanding the reach and stature of the league, elevating softball cricket to new heights.',
      icon: Award
    },
    {
      name: 'Co-Owner',
      role: 'Associate Owner & Partner',
      image: null, // Placeholder avatar will be rendered
      positions: [
        'Strategic Expansion Partner',
        'Talent & Operations Advisor'
      ],
      bio: 'Our co-ownership team brings together top-tier business visionaries committed to the long-term success of the Rajasthani Yodhas. Through strategic partnerships, global branding efforts, and dedication to sports development, our leadership team ensures the franchise remains at the forefront of the Indian Softball Cricket League.',
      icon: Shield
    }
  ];

  return (
    <>
      <Helmet>
        <title>Team Owners - Rajasthani Yodhas | Franchise Leadership</title>
        <meta name="description" content="Meet the visionary leadership and co-owners of Rajasthani Yodhas, steering the franchise to excellence in the Indian Softball Cricket League." />
      </Helmet>

      <Header />

      {/* Hero Banner */}
      <section className="relative min-h-[50vh] flex items-center justify-center overflow-hidden mt-20">
        <div className="absolute inset-0 bg-gradient-to-br from-primary via-primary/90 to-secondary" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-6" style={{letterSpacing: '-0.02em', fontFamily: 'Cinzel'}}>
              Our Leadership
            </h1>
            <p className="text-xl md:text-2xl text-white/90 max-w-3xl mx-auto leading-relaxed">
              The vision and leadership driving Rajasthani Yodhas to new heights
            </p>
          </motion.div>
        </div>
      </section>

      {/* Leadership Profile Cards */}
      <section className="py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-12 max-w-5xl mx-auto">
            {owners.map((owner, index) => (
              <motion.div
                key={owner.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="relative group w-full"
              >
                {/* Premium Glow Highlight */}
                <div className="absolute -inset-2 rounded-3xl bg-gradient-to-r from-primary to-secondary opacity-0 group-hover:opacity-20 blur-xl transition-opacity duration-500" />
                
                <Card className="relative overflow-hidden border border-gray-200/10 shadow-xl bg-card hover:shadow-2xl transition-all duration-300 rounded-3xl flex flex-col md:flex-row">
                  {/* Card Image / Avatar Section */}
                  <div className="relative w-full md:w-[320px] h-[320px] md:h-auto bg-slate-950 flex items-center justify-center overflow-hidden shrink-0">
                    {owner.image ? (
                      <img
                        src={owner.image}
                        alt={owner.name}
                        className="w-full h-full object-cover object-[center_20%] group-hover:scale-105 transition-transform duration-700"
                      />
                    ) : (
                      <div className="w-full h-full bg-gradient-to-b from-[#0A2540] to-primary flex flex-col items-center justify-center p-8 text-center min-h-[300px]">
                        <div className="w-20 h-20 rounded-full bg-white/10 flex items-center justify-center mb-4 border border-white/20">
                          <Users className="w-10 h-10 text-secondary" />
                        </div>
                        <h4 className="text-lg font-bold text-white mb-2">Franchise Co-Owner</h4>
                        <p className="text-xs text-white/70 max-w-[200px]">
                          Co-Owner & Partner driving the franchise's strategic vision
                        </p>
                      </div>
                    )}
                    {/* Badge */}
                    <div className="absolute top-6 right-6 bg-secondary text-secondary-foreground px-4 py-1.5 rounded-full text-xs font-semibold tracking-wider uppercase shadow-md flex items-center gap-1.5">
                      <owner.icon className="w-3.5 h-3.5" />
                      {owner.role}
                    </div>
                  </div>

                  {/* Card Content Section */}
                  <CardContent className="p-8 flex-1 flex flex-col justify-between">
                    <div>
                      <h3 className="text-3xl font-bold mb-4" style={{fontFamily: 'Cinzel'}}>
                        {owner.name}
                      </h3>
                      
                      {/* Positions List */}
                      <div className="mb-6 space-y-2">
                        <div className="text-xs font-bold text-primary tracking-wider uppercase mb-3 flex items-center gap-1">
                          <Building className="w-3.5 h-3.5 text-secondary" />
                          Franchise Portfolios
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-2">
                          {owner.positions.map((pos, pIdx) => (
                            <div key={pIdx} className="flex items-start gap-2.5 text-sm text-muted-foreground leading-relaxed">
                              <span className="text-[#E8A300] mt-1.5">▪</span>
                              <span>{pos}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="border-t border-gray-100 pt-6 mt-6">
                      <p className="text-sm leading-relaxed text-muted-foreground italic">
                        "{owner.bio}"
                      </p>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Vision Statement Section */}
      <section className="py-24 bg-muted">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
              <Star className="w-8 h-8 text-secondary" />
            </div>
            <h2 className="text-4xl md:text-5xl font-bold mb-6" style={{fontFamily: 'Cinzel'}}>
              Our Franchise Vision
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed mb-6">
              "We represent the courage, honor, and raw talent of Rajasthan. Our leadership's mission is to establish a world-class platform where cricket enthusiasts and players can thrive, fostering a legacy of sportsmanship and national success in the Indian Softball Cricket League."
            </p>
          </motion.div>
        </div>
      </section>

      <Footer />
    </>
  );
}

export default OwnersPage;
