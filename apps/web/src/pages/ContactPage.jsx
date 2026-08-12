
import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Facebook, Twitter, Instagram, Send } from 'lucide-react';
import { toast } from 'sonner';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';

function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!formData.name || !formData.email || !formData.message) {
      toast.error('Please fill in all fields');
      return;
    }

    setIsSubmitting(true);

    setTimeout(() => {
      toast.success('Message sent successfully');
      setFormData({ name: '', email: '', message: '' });
      setIsSubmitting(false);
    }, 1500);
  };

  return (
    <>
      <Helmet>
        <title>Contact - Get in Touch with Delhi Dare Strikers</title>
        <meta
          name="description"
          content="Contact Delhi Dare Strikers for inquiries, partnerships, or fan engagement. Reach out to us via email, phone, or social media."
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
                Get in touch
              </h1>
              <p className="text-xl text-white/90 max-w-3xl mx-auto leading-relaxed">
                Have a question or want to connect? We'd love to hear from you
              </p>
            </motion.div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
              >
                <div className="backdrop-blur-md bg-white/10 border border-white/20 rounded-2xl p-8">
                  <h2 className="text-2xl font-bold text-white mb-6" style={{ textWrap: 'balance' }}>
                    Send us a message
                  </h2>

                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                      <Label htmlFor="name" className="text-white mb-2 block">
                        Name
                      </Label>
                      <Input
                        id="name"
                        name="name"
                        type="text"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        className="bg-white/10 border-white/20 text-white placeholder:text-white/50"
                        placeholder="Your name"
                      />
                    </div>

                    <div>
                      <Label htmlFor="email" className="text-white mb-2 block">
                        Email
                      </Label>
                      <Input
                        id="email"
                        name="email"
                        type="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        className="bg-white/10 border-white/20 text-white placeholder:text-white/50"
                        placeholder="your.email@example.com"
                      />
                    </div>

                    <div>
                      <Label htmlFor="message" className="text-white mb-2 block">
                        Message
                      </Label>
                      <Textarea
                        id="message"
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        required
                        rows={6}
                        className="bg-white/10 border-white/20 text-white placeholder:text-white/50 resize-none"
                        placeholder="Your message..."
                      />
                    </div>

                    <Button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full bg-[hsl(190,100%,50%)] text-[hsl(220,60%,15%)] hover:bg-[hsl(190,100%,60%)] font-bold transition-all duration-200 active:scale-[0.98]"
                    >
                      {isSubmitting ? (
                        'Sending...'
                      ) : (
                        <>
                          <Send className="w-4 h-4 mr-2" />
                          Send message
                        </>
                      )}
                    </Button>
                  </form>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 0.4 }}
                className="space-y-8"
              >
                <div className="backdrop-blur-md bg-white/10 border border-white/20 rounded-2xl p-8">
                  <h2 className="text-2xl font-bold text-white mb-6" style={{ textWrap: 'balance' }}>
                    Contact information
                  </h2>

                  <div className="space-y-6">
                    <div className="flex items-start space-x-4">
                      <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[hsl(190,100%,50%)] to-[hsl(190,100%,40%)] flex items-center justify-center flex-shrink-0">
                        <Mail className="w-6 h-6 text-[hsl(220,60%,15%)]" />
                      </div>
                      <div>
                        <p className="text-sm font-medium text-[hsl(190,100%,50%)] uppercase tracking-wider mb-1">
                          Email
                        </p>
                        <p className="text-white">info@delhidarestrikers.com</p>
                      </div>
                    </div>

                    <div className="flex items-start space-x-4">
                      <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[hsl(190,100%,50%)] to-[hsl(190,100%,40%)] flex items-center justify-center flex-shrink-0">
                        <Phone className="w-6 h-6 text-[hsl(220,60%,15%)]" />
                      </div>
                      <div>
                        <p className="text-sm font-medium text-[hsl(190,100%,50%)] uppercase tracking-wider mb-1">
                          Phone
                        </p>
                        <p className="text-white">+91 11 2345 6789</p>
                      </div>
                    </div>

                    <div className="flex items-start space-x-4">
                      <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[hsl(190,100%,50%)] to-[hsl(190,100%,40%)] flex items-center justify-center flex-shrink-0">
                        <MapPin className="w-6 h-6 text-[hsl(220,60%,15%)]" />
                      </div>
                      <div>
                        <p className="text-sm font-medium text-[hsl(190,100%,50%)] uppercase tracking-wider mb-1">
                          Address
                        </p>
                        <p className="text-white">Arun Jaitley Stadium, New Delhi, India</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="backdrop-blur-md bg-white/10 border border-white/20 rounded-2xl p-8">
                  <h2 className="text-2xl font-bold text-white mb-6" style={{ textWrap: 'balance' }}>
                    Follow us
                  </h2>

                  <div className="flex items-center space-x-4">
                    <a
                      href="https://facebook.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-12 h-12 rounded-xl bg-white/10 hover:bg-[hsl(190,100%,50%)] flex items-center justify-center transition-all duration-200"
                      aria-label="Facebook"
                    >
                      <Facebook className="w-6 h-6 text-white" />
                    </a>
                    <a
                      href="https://twitter.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-12 h-12 rounded-xl bg-white/10 hover:bg-[hsl(190,100%,50%)] flex items-center justify-center transition-all duration-200"
                      aria-label="Twitter"
                    >
                      <Twitter className="w-6 h-6 text-white" />
                    </a>
                    <a
                      href="https://instagram.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-12 h-12 rounded-xl bg-white/10 hover:bg-[hsl(190,100%,50%)] flex items-center justify-center transition-all duration-200"
                      aria-label="Instagram"
                    >
                      <Instagram className="w-6 h-6 text-white" />
                    </a>
                  </div>

                  <div className="mt-8 pt-8 border-t border-white/20">
                    <img
                      src="https://horizons-cdn.hostinger.com/aa8f24da-b3a1-4795-81a9-ee34f4959372/8b1144b98713a8edea17913756ce7c19.png"
                      alt="ISCL logo"
                      className="h-16 w-auto"
                    />
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        <Footer />
      </div>
    </>
  );
}

export default ContactPage;
