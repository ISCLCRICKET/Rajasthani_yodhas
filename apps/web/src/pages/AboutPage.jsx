
import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Target, Users, Award, Heart } from 'lucide-react';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';
import { Card, CardContent } from '@/components/ui/card';

function AboutPage() {
  const coreValues = [
    {
      icon: Users,
      title: 'Teamwork',
      description: 'We believe in the power of unity and collaboration, working together towards common goals.'
    },
    {
      icon: Target,
      title: 'Discipline',
      description: 'Commitment to excellence through rigorous training and unwavering dedication to our craft.'
    },
    {
      icon: Award,
      title: 'Excellence',
      description: 'Striving for the highest standards in every aspect of our game and conduct.'
    },
    {
      icon: Heart,
      title: 'Passion',
      description: 'Deep love for the game that drives us to give our best in every match.'
    }
  ];

  const timeline = [
    { year: '2024', event: 'Team formation and entry into ISCL' },
    { year: '2025', event: 'First season - reached semi-finals' },
    { year: '2026', event: 'Current season - aiming for championship' }
  ];

  return (
    <>
      <Helmet>
        <title>About Us - Rajasthani Yodhas | Our Story & Values</title>
        <meta name="description" content="Learn about Rajasthani Yodhas - our history, mission, vision, and the warrior spirit that drives us to excellence in softball cricket." />
      </Helmet>

      <Header />

      <section className="relative min-h-[60vh] flex items-center justify-center overflow-hidden mt-20">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1696526113322-c4e07d8d3e22?w=1920"
            alt="Rajasthani Yodhas team"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-primary/90 via-primary/70 to-secondary/60" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-6" style={{letterSpacing: '-0.02em'}}>
              About Rajasthani Yodhas
            </h1>
            <p className="text-xl md:text-2xl text-white/90 max-w-3xl mx-auto leading-relaxed">
              The warrior spirit of Rajasthan meets the passion for softball cricket
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl md:text-5xl font-bold mb-6 text-balance" style={{letterSpacing: '-0.02em'}}>
                Our History
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                Rajasthani Yodhas was founded with a vision to represent the rich heritage and warrior spirit of Rajasthan in the Indian Softball Cricket League. Our name, meaning "Warriors of Rajasthan," reflects our commitment to courage, honor, and excellence.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                Since our inception, we have assembled a team of talented players who share our values and passion for the game. Each member brings unique skills and dedication, creating a formidable force on the field.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Our journey has been marked by memorable victories, valuable lessons from defeats, and an unwavering commitment to representing Rajasthan with pride and dignity.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <img
                src="https://images.unsplash.com/photo-1531415074968-036ba1b575da?w=800"
                alt="Team celebration"
                className="rounded-2xl shadow-2xl"
              />
            </motion.div>
          </div>
        </div>
      </section>

      <section className="py-24 bg-muted">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl md:text-5xl font-bold mb-6 text-balance" style={{letterSpacing: '-0.02em'}}>
                Our Mission
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                To excel in softball cricket while embodying the warrior spirit of Rajasthan, inspiring the next generation of athletes, and bringing pride to our state through exceptional performance, sportsmanship, and dedication to the game.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl md:text-5xl font-bold mb-6 text-balance" style={{letterSpacing: '-0.02em'}}>
                Our Vision
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                To become the most respected and successful team in the ISCL, known for our competitive spirit, ethical conduct, and contribution to the growth of softball cricket in India, while serving as ambassadors for Rajasthan's rich cultural heritage.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-balance" style={{letterSpacing: '-0.02em'}}>
              Core Values
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              The principles that guide everything we do
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {coreValues.map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Card className="h-full transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
                  <CardContent className="p-8 text-center">
                    <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-6">
                      <value.icon className="h-8 w-8 text-primary" />
                    </div>
                    <h3 className="text-xl font-bold mb-3">{value.title}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {value.description}
                    </p>
                  </CardContent>
                </Card>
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
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-balance" style={{letterSpacing: '-0.02em'}}>
              Why Rajasthani Yodhas
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              What makes us unique
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <Card>
                <CardContent className="p-8">
                  <h3 className="text-2xl font-bold mb-4">Heritage & Pride</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    We carry forward the legacy of Rajasthan's warrior tradition, combining historical valor with modern sporting excellence.
                  </p>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              viewport={{ once: true }}
            >
              <Card>
                <CardContent className="p-8">
                  <h3 className="text-2xl font-bold mb-4">Talent Development</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    We invest in nurturing local talent, providing opportunities for aspiring cricketers to showcase their skills on a national platform.
                  </p>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
            >
              <Card>
                <CardContent className="p-8">
                  <h3 className="text-2xl font-bold mb-4">Community Connection</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    We maintain strong ties with our supporters, engaging with communities across Rajasthan and inspiring the next generation.
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="py-24 bg-background">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-balance" style={{letterSpacing: '-0.02em'}}>
              Our Journey
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Key milestones in our story
            </p>
          </motion.div>

          <div className="space-y-8">
            {timeline.map((item, index) => (
              <motion.div
                key={item.year}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="flex items-start gap-6"
              >
                <div className="flex-shrink-0 w-24 h-24 bg-primary rounded-2xl flex items-center justify-center">
                  <span className="text-2xl font-bold text-primary-foreground">{item.year}</span>
                </div>
                <div className="flex-1 pt-4">
                  <p className="text-lg text-muted-foreground leading-relaxed">{item.event}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-primary text-primary-foreground">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-balance" style={{letterSpacing: '-0.02em'}}>
              Team Philosophy
            </h2>
            <p className="text-xl leading-relaxed opacity-90">
              "We play not just to win, but to honor the warrior spirit of Rajasthan. Every match is an opportunity to showcase our skills, uphold our values, and inspire others. We believe in the power of teamwork, the importance of discipline, and the pursuit of excellence in everything we do."
            </p>
          </motion.div>
        </div>
      </section>

      <Footer />
    </>
  );
}

export default AboutPage;
