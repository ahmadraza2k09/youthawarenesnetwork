import { Mail, MessageCircle, MapPin, Send, Check } from 'lucide-react';
import { useState } from 'react';
import { SectionHeader } from './SectionHeader';

const CONTACT_EMAIL = 'youthawarenessnetwork@gmail.com';

const CONTACT_METHODS = [
  {
    icon: Mail,
    title: 'Email',
    content: CONTACT_EMAIL,
    href: `mailto:${CONTACT_EMAIL}`,
  },
  {
    icon: MessageCircle,
    title: 'WhatsApp',
    content: '+92 340 5463601',
    href: 'https://wa.me/923405463601',
  },
  {
    icon: MapPin,
    title: 'Location',
    content: 'Pakistan',
    href: null,
  },
];

export function ContactSection() {
  const [formState, setFormState] = useState({ name: '', email: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [emailCopied, setEmailCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
      setEmailCopied(true);
      setTimeout(() => setEmailCopied(false), 2000);
    } catch {
      // Clipboard API unavailable — the mailto: link is still the primary action.
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus('idle');

    try {
      const formData = new FormData();
      formData.append('name', formState.name);
      formData.append('email', formState.email);
      formData.append('message', formState.message);

      const response = await fetch('https://formspree.io/f/xrejbekg', {
        method: 'POST',
        body: formData,
        redirect: 'manual',
      });

      if (response.status === 303 || response.ok) {
        setSubmitStatus('success');
        setFormState({ name: '', email: '', message: '' });
        setTimeout(() => setSubmitStatus('idle'), 4000);
      } else {
        setSubmitStatus('error');
        setTimeout(() => setSubmitStatus('idle'), 4000);
      }
    } catch {
      setSubmitStatus('error');
      setTimeout(() => setSubmitStatus('idle'), 4000);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-16 md:py-28 px-4 sm:px-6 lg:px-8 paper-surface border-t border-[#D5CBB8]">
      <div className="max-w-7xl mx-auto">
        <SectionHeader
          eyebrow="Let's Talk"
          title="Contact Us"
          subtitle="Have questions or want to get involved? We're here to connect, collaborate, and create change together."
        />

        <div className="grid md:grid-cols-3 gap-6 md:gap-8 max-w-5xl mx-auto mb-12 md:mb-16">
          {CONTACT_METHODS.map((item) => {
            const Icon = item.icon;
            const content = item.href ? (
              <a
                href={item.href}
                target={item.href.startsWith('http') ? '_blank' : undefined}
                rel={item.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                className="text-[#575148] hover:text-[#1F1D1A] transition-colors text-sm whitespace-nowrap"
              >
                {item.content}
              </a>
            ) : (
              <p className="text-[#575148]">{item.content}</p>
            );

            return (
              <div
                key={item.title}
                className="paper-card-hover rounded-[3px] p-6 md:p-8 text-center"
              >
                <div className="flex justify-center mb-5">
                  <div className="bg-[#2B2824] p-4 rounded-none rounded-tl-lg rounded-br-lg shadow-[2px_2px_0_0_#D5CBB8]">
                    <Icon className="text-[#FBF9F4]" size={28} />
                  </div>
                </div>
                <h3 className="text-lg font-bold text-[#1F1D1A] mb-3">{item.title}</h3>
                <div className="text-base">{content}</div>
              </div>
            );
          })}
        </div>

        <div className="paper-card rounded-none rounded-tl-2xl rounded-br-2xl p-5 sm:p-8 md:p-10 max-w-3xl mx-auto mb-12">
          <h3 className="text-2xl font-bold text-[#1F1D1A] mb-6 text-center">Send us a Message</h3>
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-[#3B3630] mb-2">
                Name
              </label>
              <input
                type="text"
                id="name"
                name="name"
                value={formState.name}
                onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                className="w-full px-4 py-3 rounded-[3px] paper-input focus:outline-none focus:ring-2 focus:ring-[#2B2824]/20 focus:border-[#2B2824] transition-colors"
                required
              />
            </div>
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-[#3B3630] mb-2">
                Email
              </label>
              <input
                type="email"
                id="email"
                name="email"
                value={formState.email}
                onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                className="w-full px-4 py-3 rounded-[3px] paper-input focus:outline-none focus:ring-2 focus:ring-[#2B2824]/20 focus:border-[#2B2824] transition-colors"
                required
              />
            </div>
            <div>
              <label htmlFor="message" className="block text-sm font-medium text-[#3B3630] mb-2">
                Message
              </label>
              <textarea
                id="message"
                name="message"
                value={formState.message}
                onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                rows={4}
                className="w-full px-4 py-3 rounded-[3px] paper-input focus:outline-none focus:ring-2 focus:ring-[#2B2824]/20 focus:border-[#2B2824] transition-colors resize-none"
                required
              ></textarea>
            </div>
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-[#2B2824] text-[#FBF9F4] px-8 py-3.5 rounded-none rounded-tl-lg rounded-br-lg font-semibold hover:bg-[#1A1815] transition-colors disabled:opacity-50 disabled:cursor-not-allowed inline-flex items-center justify-center gap-2 shadow-[3px_3px_0_0_#D5CBB8]"
            >
              <Send size={20} />
              {isSubmitting ? 'Sending...' : 'Send Message'}
            </button>
            {submitStatus === 'success' && (
              <p className="text-center text-green-700 font-semibold">
                ✓ Message sent successfully! Thank you for reaching out.
              </p>
            )}
            {submitStatus === 'error' && (
              <p className="text-center text-red-700 font-semibold">
                ✗ Failed to send message. Please try again.
              </p>
            )}
          </form>
        </div>

        <div className="paper-dark-card rounded-none rounded-tl-2xl rounded-br-2xl p-8 md:p-10 text-[#FBF9F4] text-center max-w-3xl mx-auto">
          <h3 className="text-2xl font-bold mb-3">Ready to Make a Difference?</h3>
          <p className="text-lg mb-6 leading-relaxed text-[#D8CEBC]">
            Whether you want to join YAN, collaborate on projects, or simply learn more about our mission, we'd love to hear from you!
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              onClick={handleCopyEmail}
              className="inline-flex items-center justify-center gap-2 bg-[#FBF9F4] text-[#262420] px-6 py-3 rounded-none rounded-tl-lg rounded-br-lg font-semibold hover:bg-[#EFE9DB] transition-colors"
            >
              {emailCopied ? <Check size={18} /> : <Mail size={18} />}
              {emailCopied ? 'Email Copied!' : 'Send Email'}
            </a>
            <a
              href="https://wa.me/923405463601"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 bg-[#FBF9F4] text-[#262420] px-6 py-3 rounded-none rounded-tl-lg rounded-br-lg font-semibold hover:bg-[#EFE9DB] transition-colors"
            >
              <MessageCircle size={18} />
              WhatsApp Us
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}