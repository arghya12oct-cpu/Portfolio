import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, Phone, MapPin, Copy, Check, Send, Sparkles } from 'lucide-react';
import { FaGithub, FaLinkedinIn } from 'react-icons/fa';
import { personalInfo } from '../data';

export default function Contact() {
  const [copiedType, setCopiedType] = useState(null);
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [toastMessage, setToastMessage] = useState('');

  const triggerToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(''), 3000);
  };

  const handleCopy = (text, type) => {
    navigator.clipboard.writeText(text);
    setCopiedType(type);
    triggerToast(`${type} copied to clipboard!`);
    setTimeout(() => setCopiedType(null), 2000);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      triggerToast('Please fill out all required fields.');
      return;
    }

    // Compose mailto link
    const subjectEncoded = encodeURIComponent(formData.subject || `Portfolio Inquiry from ${formData.name}`);
    const bodyEncoded = encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`
    );
    window.location.href = `mailto:${personalInfo.email}?subject=${subjectEncoded}&body=${bodyEncoded}`;
    triggerToast('Opening your email client to send message...');
  };

  return (
    <section id="contact" className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 bg-page-alt relative">
      <div className="max-w-[1200px] mx-auto">
        {/* Section Header */}
        <div className="mb-8 sm:mb-10">
          <span className="text-xs font-mono text-accent-primary uppercase tracking-widest block mb-2">
            08 / Get In Touch
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold font-heading text-text-heading tracking-tight">
            Let's Connect & Collaborate
          </h2>
          <div className="mt-4 w-full h-[3px] rounded-full bg-gradient-to-r from-accent-primary via-accent-primary/30 to-transparent shadow-[0_0_10px_rgba(134,239,172,0.25)]" />
          <p className="text-sm sm:text-base text-text-muted mt-3 max-w-xl">
            Whether discussing opportunities at your organization, hackathon teams, AI/ML research, or technical collaborations, feel free to reach out.
          </p>
        </div>

        {/* Split Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Direct Contact Cards */}
          <div className="lg:col-span-5 space-y-4">
            {/* Email Card */}
            <div className="glass-panel rounded-2xl p-5 hover:border-accent-primary/40 transition-all duration-300">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-surface-elevated border border-subtle flex items-center justify-center text-accent-primary">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-xs font-mono text-text-muted block">Email Address</span>
                    <a
                      href={personalInfo.social.email}
                      target="_blank"
                      rel="noopener noreferrer"
                      title="Open Gmail to email arghya12oct@gmail.com"
                      className="text-sm font-semibold text-text-heading hover:text-accent-primary transition-colors font-mono"
                    >
                      {personalInfo.email}
                    </a>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => handleCopy(personalInfo.email, 'Email')}
                  className="p-2 rounded-lg bg-surface-elevated border border-subtle text-text-muted hover:text-accent-primary hover:border-accent-primary transition-colors focus:outline-none"
                  title="Copy email to clipboard"
                  aria-label="Copy email address"
                >
                  {copiedType === 'Email' ? (
                    <Check className="w-4 h-4 text-accent-primary" />
                  ) : (
                    <Copy className="w-4 h-4" />
                  )}
                </button>
              </div>
            </div>

            {/* Phone Card */}
            <div className="glass-panel rounded-2xl p-5 hover:border-accent-primary/40 transition-all duration-300">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-surface-elevated border border-subtle flex items-center justify-center text-accent-primary">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-xs font-mono text-text-muted block">Phone Number</span>
                    <a
                      href={personalInfo.social.phone}
                      className="text-sm font-semibold text-text-heading hover:text-accent-primary transition-colors font-mono"
                    >
                      {personalInfo.phone}
                    </a>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => handleCopy(personalInfo.phone, 'Phone number')}
                  className="p-2 rounded-lg bg-surface-elevated border border-subtle text-text-muted hover:text-accent-primary hover:border-accent-primary transition-colors focus:outline-none"
                  title="Copy phone to clipboard"
                  aria-label="Copy phone number"
                >
                  {copiedType === 'Phone number' ? (
                    <Check className="w-4 h-4 text-accent-primary" />
                  ) : (
                    <Copy className="w-4 h-4" />
                  )}
                </button>
              </div>
            </div>

            {/* Location Card */}
            <div className="glass-panel rounded-2xl p-5 hover:border-accent-primary/40 transition-all duration-300">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-surface-elevated border border-subtle flex items-center justify-center text-accent-primary">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-xs font-mono text-text-muted block">Current Residence</span>
                    <span className="text-sm font-semibold text-text-heading">
                      {personalInfo.location}
                    </span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => handleCopy(personalInfo.location, 'Location')}
                  className="p-2 rounded-lg bg-surface-elevated border border-subtle text-text-muted hover:text-accent-primary hover:border-accent-primary transition-colors focus:outline-none"
                  title="Copy location"
                  aria-label="Copy location"
                >
                  {copiedType === 'Location' ? (
                    <Check className="w-4 h-4 text-accent-primary" />
                  ) : (
                    <Copy className="w-4 h-4" />
                  )}
                </button>
              </div>
            </div>

            {/* Socials & Networking Box: LinkedIn first, Gmail second, GitHub last */}
            <div className="glass-panel rounded-2xl p-5">
              <span className="text-xs font-mono text-text-muted block mb-3">
                Online Profiles & Direct Connect:
              </span>
              <div className="grid grid-cols-3 gap-2.5">
                <a
                  href={personalInfo.social.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  title="LinkedIn: Arghya Mukherjee"
                  className="flex items-center justify-center gap-2 py-2.5 rounded-xl bg-surface-elevated/90 border border-accent-primary text-xs font-mono font-semibold text-accent-primary shadow-[0_0_15px_rgba(134,239,172,0.35),inset_0_0_8px_rgba(134,239,172,0.1)] hover:shadow-[0_0_24px_rgba(134,239,172,0.65),inset_0_0_12px_rgba(134,239,172,0.2)] hover:scale-105 active:scale-95 transition-all"
                >
                  <FaLinkedinIn className="w-3.5 h-3.5 drop-shadow-[0_0_6px_rgba(134,239,172,0.8)]" />
                  <span className="truncate">LinkedIn</span>
                </a>

                <a
                  href={personalInfo.social.email}
                  target="_blank"
                  rel="noopener noreferrer"
                  title="Directly send email via Gmail (arghya12oct@gmail.com)"
                  className="flex items-center justify-center gap-2 py-2.5 rounded-xl bg-surface-elevated/90 border border-accent-primary text-xs font-mono font-semibold text-accent-primary shadow-[0_0_15px_rgba(134,239,172,0.35),inset_0_0_8px_rgba(134,239,172,0.1)] hover:shadow-[0_0_24px_rgba(134,239,172,0.65),inset_0_0_12px_rgba(134,239,172,0.2)] hover:scale-105 active:scale-95 transition-all"
                >
                  <Mail className="w-3.5 h-3.5 drop-shadow-[0_0_6px_rgba(134,239,172,0.8)]" />
                  <span className="truncate">Gmail</span>
                </a>

                <a
                  href={personalInfo.social.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  title="GitHub: arghya12oct-cpu"
                  className="flex items-center justify-center gap-2 py-2.5 rounded-xl bg-surface-elevated/90 border border-accent-primary text-xs font-mono font-semibold text-accent-primary shadow-[0_0_15px_rgba(134,239,172,0.35),inset_0_0_8px_rgba(134,239,172,0.1)] hover:shadow-[0_0_24px_rgba(134,239,172,0.65),inset_0_0_12px_rgba(134,239,172,0.2)] hover:scale-105 active:scale-95 transition-all"
                >
                  <FaGithub className="w-3.5 h-3.5 drop-shadow-[0_0_6px_rgba(134,239,172,0.8)]" />
                  <span className="truncate">GitHub</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Contact Form */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="glass-panel rounded-3xl p-6 sm:p-8"
            >
              <h3 className="text-xl font-bold font-heading text-text-heading mb-1">
                Send a Direct Message
              </h3>
              <p className="text-xs text-text-muted mb-6">
                Fill in the details below to open a pre-filled direct email inquiry.
              </p>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="contact-name" className="block text-xs font-mono text-text-muted mb-1.5">
                      Your Name *
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      placeholder="e.g. Alex Sengupta"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl bg-surface border border-subtle text-sm text-text-heading placeholder-text-muted/50 focus:outline-none focus:border-accent-primary focus:ring-1 focus:ring-accent-primary transition-all"
                    />
                  </div>

                  <div>
                    <label htmlFor="contact-email" className="block text-xs font-mono text-text-muted mb-1.5">
                      Your Email *
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      placeholder="alex@example.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl bg-surface border border-subtle text-sm text-text-heading placeholder-text-muted/50 focus:outline-none focus:border-accent-primary focus:ring-1 focus:ring-accent-primary transition-all"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="contact-subject" className="block text-xs font-mono text-text-muted mb-1.5">
                    Subject
                  </label>
                  <input
                    id="contact-subject"
                    type="text"
                    placeholder="Your Organization Opportunity / Collaboration"
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl bg-surface border border-subtle text-sm text-text-heading placeholder-text-muted/50 focus:outline-none focus:border-accent-primary focus:ring-1 focus:ring-accent-primary transition-all"
                  />
                </div>

                <div>
                  <label htmlFor="contact-message" className="block text-xs font-mono text-text-muted mb-1.5">
                    Your Message *
                  </label>
                  <textarea
                    id="contact-message"
                    required
                    rows={4}
                    placeholder="Hi Arghya, let's connect regarding..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl bg-surface border border-subtle text-sm text-text-heading placeholder-text-muted/50 focus:outline-none focus:border-accent-primary focus:ring-1 focus:ring-accent-primary transition-all resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-3 rounded-xl font-heading font-semibold text-xs text-page bg-gradient-to-r from-accent-soft via-accent-primary to-accent-deep shadow-[0_0_20px_rgba(134,239,172,0.3)] hover:shadow-[0_0_30px_rgba(134,239,172,0.5)] transition-all hover:scale-[1.01] active:scale-[0.99] focus:outline-none focus:ring-2 focus:ring-accent-primary"
                >
                  <Send className="w-4 h-4" />
                  <span>Send Message</span>
                </button>
              </form>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Floating Toast Notification */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            className="fixed bottom-8 right-8 z-50 px-4 py-3 rounded-xl bg-surface-elevated border border-accent-primary shadow-[0_10px_30px_rgba(0,0,0,0.8),0_0_20px_rgba(134,239,172,0.3)] flex items-center gap-2.5 text-xs font-mono text-accent-soft"
          >
            <Sparkles className="w-4 h-4 text-accent-primary" />
            <span>{toastMessage}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
