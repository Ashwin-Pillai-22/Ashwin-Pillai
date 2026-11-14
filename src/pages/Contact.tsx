import React, { useState } from 'react';
import { PageTransition } from '@/components/PageTransition';
import { HudCard } from '@/components/ui/HudCard';
import { HudButton } from '@/components/ui/HudButton';
import { Mail, Phone, MapPin, Clock, Github, Linkedin, Twitter, Instagram, Send } from 'lucide-react';
import emailjs from "@emailjs/browser";
import { HudAlert } from '@/components/ui/HudAlert';

export function Contact({ id }: { id?: string }) {
  const [isAlertOpen, setIsAlertOpen] = useState(false);
  const [alertTitle, setAlertTitle] = useState("");
  const [alertMessage, setAlertMessage] = useState("");
  const [alertType, setAlertType] = useState<"success" | "danger">("success");

  const socials = [
    { icon: Github, label: 'GitHub', link: 'https://github.com/Ashwin-Pillai-22' },
    { icon: Linkedin, label: 'LinkedIn', link: 'https://www.linkedin.com/in/ashwin-pillai-hello-world/' },
    { icon: Instagram, label: 'Instagram', link: 'https://www.instagram.com/ashwinx_0/' },
  ]

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });


  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsAlertOpen(true);
    try {
      await emailjs.send(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        {
          name: formData.name,
          email: formData.email,
          subject: formData.subject,
          message: formData.message,
        },
        import.meta.env.VITE_EMAILJS_PUBLIC_KEY
      );

      setAlertTitle("TRANSMISSION SENT");
      setAlertMessage(
        "Message encrypted and successfully transmitted to operator terminal. Awaiting response."
      );
      setAlertType("success");
      setIsAlertOpen(true);

      setFormData({
        name: "",
        email: "",
        subject: "",
        message: "",
      });


    } catch (error) {
      console.error(error);
      setAlertTitle("TRANSMISSION FAILED");
      setAlertMessage("Failed to send message. Retry after some time.");
      setAlertType("danger");
      setIsAlertOpen(true);

    } finally {

      // setIsAlertOpen(false);
    }
  };
  return (
    <PageTransition id={id} className="min-h-screen space-y-8 pb-12 pt-12 flex flex-col justify-center">
      <HudAlert
        isOpen={isAlertOpen}
        onClose={() => setIsAlertOpen(false)}
        title={alertTitle}
        message={alertMessage}
        type={alertType}
      />
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-danger/30 pb-4">
        <div>
          <h1 className="font-display font-bold text-4xl tracking-widest text-white uppercase flex items-center gap-3">
            // CONTACT
          </h1>
          <p className="text-text-muted font-mono text-sm mt-2">Let's build something great together.</p>
        </div>

        <div className="flex items-center gap-2 border border-success/30 bg-success/5 px-4 py-1.5 rounded-sm">
          <div className="w-2 h-2 rounded-full bg-success animate-pulse" />
          <span className="font-mono text-xs text-success tracking-widest uppercase">AVAILABLE FOR WORK</span>
        </div>
      </div>

      <div className="grid lg:grid-cols-12 gap-8 flex-grow">
        {/* Left Column: Info */}
        <div className="lg:col-span-5 space-y-8 flex flex-col">
          <div className="space-y-4">
            <h2 className="font-mono text-xs tracking-widest text-danger uppercase border-l-2 border-danger pl-3">| GET IN TOUCH</h2>
            <h3 className="font-display font-bold text-3xl text-white">Have a project in mind?</h3>
            <p className="text-text-muted">
              I'm always interested in hearing about new opportunities and exciting projects.
            </p>
          </div>

          <div className="space-y-6 flex-grow">
            {[
              { icon: Mail, label: 'EMAIL', value: 'ashwin.pillai.22@gmail.com' },
              { icon: Phone, label: 'PHONE', value: '+91 88896-46221' },
              { icon: MapPin, label: 'LOCATION', value: 'Bhopal, MP, India' },
              { icon: Clock, label: 'RESPONSE TIME', value: 'Usually within 24 hours' },
            ].map((item, i) => (
              <div key={i} className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-sm border border-white/10 flex items-center justify-center bg-surface shrink-0">
                  <item.icon className="w-5 h-5 text-danger" />
                </div>
                <div>
                  <div className="text-[10px] font-mono tracking-widest text-text-muted mb-1">{item.label}</div>
                  <div className="text-white font-mono text-sm">{item.value}</div>
                </div>
              </div>
            ))}
          </div>

          <div className="space-y-4">
            <h2 className="font-mono text-xs tracking-widest text-text-muted uppercase">LET'S CONNECT</h2>
            <div className="flex gap-4">
              {socials.map(({ icon: Icon, label, link }, i) => (
                <a
                  key={i}
                  href={link}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  title={label}
                  className="w-10 h-10 rounded-sm border border-white/10 flex items-center justify-center bg-surface hover:border-danger hover:text-danger transition-colors text-text-muted"
                >
                  <Icon className="w-4 h-4" aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column: Form */}
        <div className="lg:col-span-7">
          <HudCard variant="default" className="h-full group">
            <h2 className="font-mono text-xs tracking-widest text-danger uppercase border-l-2 border-danger pl-3 mb-8">| SEND A MESSAGE</h2>

            <form className="space-y-6" onSubmit={handleSubmit}>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label htmlFor="contact-name" className="font-mono text-xs tracking-widest text-text-muted">YOUR NAME</label>
                  <input
                    id="contact-name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    type="text"
                    autoComplete="name"
                    placeholder="Enter your name"
                    required
                    className="w-full bg-background border border-white/10 p-3 font-mono text-sm text-white focus:outline-none focus:border-danger transition-colors"
                  />
                </div>
                <div className="space-y-2">
                  <label htmlFor="contact-email" className="font-mono text-xs tracking-widest text-text-muted">YOUR EMAIL</label>
                  <input
                    id="contact-email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    type="email"
                    autoComplete="email"
                    placeholder="Enter your email"
                    required
                    className="w-full bg-background border border-white/10 p-3 font-mono text-sm text-white focus:outline-none focus:border-danger transition-colors"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label htmlFor="contact-subject" className="font-mono text-xs tracking-widest text-text-muted">SUBJECT</label>
                <input
                  id="contact-subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  type="text"
                  placeholder="What's this about?"
                  required
                  className="w-full bg-background border border-white/10 p-3 font-mono text-sm text-white focus:outline-none focus:border-danger transition-colors"
                />
              </div>

              <div className="space-y-2">
                <label htmlFor="contact-message" className="font-mono text-xs tracking-widest text-text-muted">MESSAGE</label>
                <textarea
                  id="contact-message"
                  rows={6}
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Tell me about your project..."
                  required
                  className="w-full bg-background border border-white/10 p-3 font-mono text-sm text-white focus:outline-none focus:border-danger transition-colors resize-none"
                />
              </div>
              
              <HudButton variant="outline" className="w-full sm:w-auto" type="submit">
                <Send className="w-4 h-4 mr-2" /> SEND MESSAGE
              </HudButton>
            </form>
          </HudCard>
        </div>
      </div>

      {/* Footer */}
      <div className="border-t border-white/10 pt-6 mt-12 flex flex-col md:flex-row justify-between items-center gap-4 text-xs font-mono text-text-muted">
        <div>© 2026 Ashwin Pillai. All rights reserved.</div>
        {/* <div className="flex gap-4">
          <a href="#" className="hover:text-danger transition-colors">PRIVACY POLICY</a>
          <span className="text-danger">•</span>
          <a href="#" className="hover:text-danger transition-colors">TERMS OF SERVICE</a>
        </div> */}
      </div>
    </PageTransition>
  );
}
