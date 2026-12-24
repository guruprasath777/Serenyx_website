import { useEffect, useState } from 'react';
import { WhatsAppIcon } from './BrandIcons.jsx';
import { contact } from '../data/site.js';

export default function FloatingActions() {
  const [tucked, setTucked] = useState(true);

  useEffect(() => {
    const onScroll = () => setTucked(window.scrollY < window.innerHeight * 0.4);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <a
      href={contact.whatsapp}
      target="_blank"
      rel="noopener noreferrer"
      className={`whatsapp${tucked ? ' is-tucked' : ''}`}
      aria-label="Chat with Serenyx on WhatsApp"
    >
      <WhatsAppIcon />
    </a>
  );
}
