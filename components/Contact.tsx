import React, { useState } from 'react';
import { 
  Mail, Phone, Linkedin, Github, Send, Copy, Check, 
  MapPin, Sparkles, MessageSquare, AlertCircle, ArrowUpRight
} from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { ContactFormData } from '../types';

export const Contact: React.FC = () => {
  const [formData, setFormData] = useState<ContactFormData>({
    name: '',
    email: '',
    subject: 'Software Opportunity / Project Inquiry',
    message: ''
  });

  const [errors, setErrors] = useState<Partial<ContactFormData>>({});
  const [copiedField, setCopiedField] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleCopy = (text: string, fieldName: string) => {
    navigator.clipboard.writeText(text);
    setCopiedField(fieldName);
    setTimeout(() => setCopiedField(null), 2500);
  };

  const validate = (): boolean => {
    const newErrors: Partial<ContactFormData> = {};
    if (!formData.name.trim()) newErrors.name = 'Please enter your name.';
    if (!formData.email.trim()) {
      newErrors.email = 'Please enter your email.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address.';
    }
    if (!formData.message.trim()) newErrors.message = 'Please enter your message.';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    // Simulate submission flow
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      setFormData({
        name: '',
        email: '',
        subject: 'Software Opportunity / Project Inquiry',
        message: ''
      });
    }, 1200);
  };

  const presetMessages = [
    "Interested in discussing entry-level software developer roles.",
    "Reaching out regarding a potential technical collaboration or project.",
    "Would love to connect regarding your experience in Java & Cloud Computing."
  ];

  return (
    <section id="contact" className="py-24 relative z-10 border-t border-white/5">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="text-xs font-semibold text-blue-400 uppercase tracking-widest px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20">
            Get In Touch
          </span>
          <h2 className="text-4xl sm:text-6xl font-extrabold text-white tracking-tight mt-4 mb-4">
            Let's build something meaningful.
          </h2>
          <p className="max-w-xl mx-auto text-base text-zinc-400">
            Open for software development opportunities, technical inquiries, and project discussions.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Direct Contact Cards & Socials */}
          <div className="lg:col-span-5 space-y-4">
            {/* Email Card */}
            <div className="apple-card rounded-2xl p-6 group hover:border-blue-500/30 transition-all">
              <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-blue-500/10 border border-blue-500/20 text-blue-400 flex items-center justify-center shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[11px] font-medium text-zinc-500 uppercase tracking-wider block">Direct Email</span>
                    <a
                      href={`mailto:${PERSONAL_INFO.email}`}
                      className="text-sm font-semibold text-white hover:text-blue-400 transition-colors break-all"
                    >
                      {PERSONAL_INFO.email}
                    </a>
                  </div>
                </div>

                <button
                  onClick={() => handleCopy(PERSONAL_INFO.email, 'email')}
                  className="p-2.5 rounded-xl bg-zinc-900 border border-white/10 hover:bg-zinc-800 text-zinc-400 hover:text-white transition-colors"
                  title="Copy email address"
                >
                  {copiedField === 'email' ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {/* Mobile Phone Card */}
            <div className="apple-card rounded-2xl p-6 group hover:border-emerald-500/30 transition-all">
              <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[11px] font-medium text-zinc-500 uppercase tracking-wider block">Mobile Phone</span>
                    <a
                      href={`tel:${PERSONAL_INFO.phone}`}
                      className="text-sm font-semibold text-white hover:text-emerald-400 transition-colors"
                    >
                      {PERSONAL_INFO.phone}
                    </a>
                  </div>
                </div>

                <button
                  onClick={() => handleCopy(PERSONAL_INFO.phone, 'phone')}
                  className="p-2.5 rounded-xl bg-zinc-900 border border-white/10 hover:bg-zinc-800 text-zinc-400 hover:text-white transition-colors"
                  title="Copy phone number"
                >
                  {copiedField === 'phone' ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {/* Clickable Social Profiles Grid */}
            <div className="grid grid-cols-2 gap-4">
              {/* LinkedIn */}
              <a
                href={PERSONAL_INFO.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="apple-card rounded-2xl p-5 hover:border-blue-500/40 hover:scale-[1.02] transition-all flex flex-col justify-between group"
              >
                <div className="flex items-center justify-between mb-3">
                  <Linkedin className="w-6 h-6 text-blue-400" />
                  <ArrowUpRight className="w-4 h-4 text-zinc-500 group-hover:text-blue-400 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                </div>
                <div>
                  <div className="text-sm font-bold text-white">LinkedIn</div>
                  <div className="text-[11px] text-zinc-400 truncate">/in/kirubhakaran-p-b99521394</div>
                </div>
              </a>

              {/* GitHub */}
              <a
                href={PERSONAL_INFO.github}
                target="_blank"
                rel="noopener noreferrer"
                className="apple-card rounded-2xl p-5 hover:border-zinc-500/40 hover:scale-[1.02] transition-all flex flex-col justify-between group"
              >
                <div className="flex items-center justify-between mb-3">
                  <Github className="w-6 h-6 text-zinc-200" />
                  <ArrowUpRight className="w-4 h-4 text-zinc-500 group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                </div>
                <div>
                  <div className="text-sm font-bold text-white">GitHub</div>
                  <div className="text-[11px] text-zinc-400 truncate">github.com/kirubha-1825</div>
                </div>
              </a>
            </div>

            {/* Location Banner */}
            <div className="apple-glass rounded-2xl p-5 flex items-center gap-3 text-xs text-zinc-400">
              <MapPin className="w-4 h-4 text-blue-400 shrink-0" />
              <span>Based in <strong>Salem / Rasipuram, Tamil Nadu, India</strong>. Open for remote and on-site opportunities.</span>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-7 apple-card rounded-3xl p-8 sm:p-10 relative">
            <h3 className="text-2xl font-bold text-white mb-2 flex items-center gap-2">
              <MessageSquare className="w-5 h-5 text-blue-400" />
              <span>Send a Direct Message</span>
            </h3>
            <p className="text-xs text-zinc-400 mb-6">
              Fill out the form below to drop Kirubhakaran P a message directly.
            </p>

            {/* Quick Prompt Selector */}
            <div className="mb-6">
              <span className="text-[11px] text-zinc-500 uppercase font-semibold block mb-2">Quick Message Ideas:</span>
              <div className="flex flex-wrap gap-2">
                {presetMessages.map((msg, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setFormData(prev => ({ ...prev, message: msg }))}
                    className="text-[11px] px-3 py-1.5 rounded-xl bg-zinc-900 hover:bg-zinc-800 text-zinc-300 border border-white/5 hover:border-white/10 transition-colors text-left"
                  >
                    "{msg.substring(0, 38)}..."
                  </button>
                ))}
              </div>
            </div>

            {isSubmitted ? (
              <div className="p-8 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 text-center space-y-4 my-8 animate-in fade-in zoom-in-95 duration-300">
                <div className="w-12 h-12 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center mx-auto">
                  <Check className="w-6 h-6" />
                </div>
                <h4 className="text-xl font-bold text-white">Thank You for Reaching Out!</h4>
                <p className="text-xs text-zinc-300 max-w-md mx-auto leading-relaxed">
                  Your message has been logged. Kirubhakaran will review your inquiry and get back to you shortly at <strong className="text-white">{PERSONAL_INFO.email}</strong>.
                </p>
                <button
                  onClick={() => setIsSubmitted(false)}
                  className="px-6 py-2 bg-emerald-500 text-black font-semibold text-xs rounded-full hover:bg-emerald-400 transition-colors"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Name Input */}
                  <div>
                    <label className="block text-xs font-medium text-zinc-300 mb-1.5">
                      Your Name <span className="text-blue-400">*</span>
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. Alex Rivera"
                      value={formData.name}
                      onChange={(e) => {
                        setFormData({ ...formData, name: e.target.value });
                        if (errors.name) setErrors({ ...errors, name: undefined });
                      }}
                      className={`w-full bg-zinc-900/80 border rounded-xl px-4 py-3 text-xs text-white placeholder-zinc-500 focus:outline-none transition-colors ${
                        errors.name ? 'border-red-500' : 'border-white/10 focus:border-blue-500'
                      }`}
                    />
                    {errors.name && (
                      <span className="flex items-center gap-1 text-[11px] text-red-400 mt-1">
                        <AlertCircle className="w-3 h-3" /> {errors.name}
                      </span>
                    )}
                  </div>

                  {/* Email Input */}
                  <div>
                    <label className="block text-xs font-medium text-zinc-300 mb-1.5">
                      Your Email <span className="text-blue-400">*</span>
                    </label>
                    <input
                      type="email"
                      placeholder="name@example.com"
                      value={formData.email}
                      onChange={(e) => {
                        setFormData({ ...formData, email: e.target.value });
                        if (errors.email) setErrors({ ...errors, email: undefined });
                      }}
                      className={`w-full bg-zinc-900/80 border rounded-xl px-4 py-3 text-xs text-white placeholder-zinc-500 focus:outline-none transition-colors ${
                        errors.email ? 'border-red-500' : 'border-white/10 focus:border-blue-500'
                      }`}
                    />
                    {errors.email && (
                      <span className="flex items-center gap-1 text-[11px] text-red-400 mt-1">
                        <AlertCircle className="w-3 h-3" /> {errors.email}
                      </span>
                    )}
                  </div>
                </div>

                {/* Subject Input */}
                <div>
                  <label className="block text-xs font-medium text-zinc-300 mb-1.5">
                    Subject
                  </label>
                  <input
                    type="text"
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    className="w-full bg-zinc-900/80 border border-white/10 rounded-xl px-4 py-3 text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-blue-500 transition-colors"
                  />
                </div>

                {/* Message Input */}
                <div>
                  <label className="block text-xs font-medium text-zinc-300 mb-1.5">
                    Your Message <span className="text-blue-400">*</span>
                  </label>
                  <textarea
                    rows={4}
                    placeholder="Write your message here..."
                    value={formData.message}
                    onChange={(e) => {
                      setFormData({ ...formData, message: e.target.value });
                      if (errors.message) setErrors({ ...errors, message: undefined });
                    }}
                    className={`w-full bg-zinc-900/80 border rounded-xl px-4 py-3 text-xs text-white placeholder-zinc-500 focus:outline-none transition-colors resize-none ${
                      errors.message ? 'border-red-500' : 'border-white/10 focus:border-blue-500'
                    }`}
                  />
                  {errors.message && (
                    <span className="flex items-center gap-1 text-[11px] text-red-400 mt-1">
                      <AlertCircle className="w-3 h-3" /> {errors.message}
                    </span>
                  )}
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full inline-flex items-center justify-center gap-2 py-3.5 bg-white text-black font-semibold rounded-xl hover:bg-zinc-200 transition-all shadow-lg shadow-white/10 text-xs tracking-tight disabled:opacity-50 hover:scale-[1.01]"
                >
                  {isSubmitting ? (
                    <>
                      <div className="w-4 h-4 border-2 border-black border-t-transparent rounded-full animate-spin" />
                      <span>Sending Message...</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4 text-black" />
                      <span>Send Message</span>
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
