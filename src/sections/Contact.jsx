import { useState } from 'react';
import { MapPin, Mail, Send } from 'lucide-react';
import { profile, socials } from '../data/portfolioData.js';
import SectionHeader from '../components/SectionHeader.jsx';
import Reveal from '../components/Reveal.jsx';
import ArrowLink from '../components/ArrowLink.jsx';
import { brandIcon } from '../components/BrandIcons.jsx';

/**
 * No backend is configured, so the form is honest about what it does:
 * it opens the visitor's own email app with the message pre-filled.
 * It only appears once `profile.email` is set in portfolioData.js.
 */
function ContactForm() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const update = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Portfolio enquiry from ${form.name}`);
    const body = encodeURIComponent(`${form.message}\n\n${form.name}\n${form.email}`);
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
  };

  return (
    <form className="form" onSubmit={submit}>
      <div className="form__row">
        <label className="field">
          <span>Your name</span>
          <input name="name" required autoComplete="name" value={form.name} onChange={update} />
        </label>
        <label className="field">
          <span>Your email</span>
          <input name="email" type="email" required autoComplete="email" value={form.email} onChange={update} />
        </label>
      </div>
      <label className="field">
        <span>Message</span>
        <textarea name="message" rows={5} required value={form.message} onChange={update} />
      </label>
      <div className="form__foot">
        <button type="submit" className="btn btn--primary btn--large">
          <Send size={16} /> Send message
        </button>
        <p className="form__note">Opens your email app with this message ready to send.</p>
      </div>
    </form>
  );
}

function LinkedInPanel() {
  return (
    <div className="contact__panel">
      <p className="contact__panel-lead">
        The quickest way to reach me is a message on LinkedIn. I read every one and reply as soon as I can.
      </p>
      <ArrowLink href={socials.linkedin.url} icon={brandIcon.linkedin} className="btn--large">
        Message me on LinkedIn
      </ArrowLink>
    </div>
  );
}

export default function Contact() {
  const channels = [
    ...(profile.email ? [{ key: 'email', label: 'Email', value: profile.email, url: `mailto:${profile.email}`, Icon: Mail, external: false }] : []),
    { key: 'linkedin', label: 'LinkedIn', value: socials.linkedin.handle, url: socials.linkedin.url, Icon: brandIcon.linkedin, external: true },
    { key: 'github', label: 'GitHub', value: socials.github.handle, url: socials.github.url, Icon: brandIcon.github, external: true },
    { key: 'leetcode', label: 'LeetCode', value: socials.leetcode.handle, url: socials.leetcode.url, Icon: brandIcon.leetcode, external: true },
  ];

  return (
    <section id="contact" className="section contact" aria-labelledby="contact-title">
      <div className="container">
        <SectionHeader label="Contact" id="contact-title" title="Get in touch.">
          Have an opportunity, a project or a question about web development? I&rsquo;d be glad to hear from you.
        </SectionHeader>

        <div className="contact__grid">
          <Reveal className="contact__channels">
            <ul>
              {channels.map(({ key, label, value, url, Icon, external }) => (
                <li key={key}>
                  <a href={url} {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
                    <span className="contact__icon"><Icon size={18} /></span>
                    <span className="contact__label mono">{label}</span>
                    <span className="contact__value">{value}</span>
                    {external && <span className="sr-only"> (opens in a new tab)</span>}
                  </a>
                </li>
              ))}
              <li>
                <div className="contact__static">
                  <span className="contact__icon"><MapPin size={18} /></span>
                  <span className="contact__label mono">Location</span>
                  <span className="contact__value">{profile.location}</span>
                </div>
              </li>
            </ul>
          </Reveal>

          <Reveal delay={0.08}>{profile.email ? <ContactForm /> : <LinkedInPanel />}</Reveal>
        </div>
      </div>
    </section>
  );
}
