import { PartyPopper, ShoppingCart, Wrench, Drama, Car, Laptop, UtensilsCrossed, Leaf } from 'lucide-react';
import './venturesSection.css';

const ventures = [
  {
    id: 'Vntr_01',
    name: '1VisiionFamily',
    description: 'Premier event management for corporate shows and large-scale productions.',
    url: 'https://1visiionfamily.com/',
    icon: PartyPopper,
  },
  {
    id: 'Vntr_02',
    name: '1VisiionKart',
    description: 'Premium e-commerce platform for curated lifestyle and cinematic gear.',
    url: 'https://1visiionkart.com/',
    icon: ShoppingCart,
  },
  {
    id: 'Vntr_03',
    name: 'Durustiwala',
    description: 'Expert home maintenance and repair services delivering trust and quality.',
    url: 'https://durustiwala.com/',
    icon: Wrench,
  },
  {
    id: 'Vntr_04',
    name: 'Natakwala',
    description: 'Online booking hub for theatrical performances and live Marathi nataks.',
    url: 'https://natakwala.com/',
    icon: Drama,
  },
  {
    id: 'Vntr_05',
    name: 'A2VCabs',
    description: 'Reliable car rental and corporate travel solutions built on safety.',
    url: 'https://a2vcabs.com/',
    icon: Car,
  },
  {
    id: 'Vntr_06',
    name: 'Darshan Tech',
    description: 'Digital arm crafting modern websites and high-performance apps.',
    url: 'https://tech.darshanproductionspune.com/',
    icon: Laptop,
  },
  {
    id: 'Vntr_07',
    name: 'Saee Catering',
    description: 'Gourmet food experiences for weddings and corporate galas.',
    url: 'https://saeecateringservices.com/',
    icon: UtensilsCrossed,
  },
  {
    id: 'Vntr_08',
    name: 'Hueton Greens',
    description: 'Sustainable landscaping focused on a greener environmental footprint.',
    url: 'https://huetongreens.com/',
    icon: Leaf,
  },
];

export default function VenturesSection() {
  return (
    <section id="ventures" className="ventures">
      <div className="container ventures__inner">
        <span className="eyebrow">Our Ventures</span>
        <h2>Beyond Cinema &amp; Stage</h2>
        <p className="ventures__intro">
          Darshan Production's ecosystem extends across events, e-commerce, services and technology.
        </p>

        <div className="ventures__grid">
          {ventures.map((v) => {
            const Icon = v.icon;
            return (
              <a key={v.id} href={v.url} target="_blank" rel="noopener noreferrer" className="venture-card">
                <span className="venture-card__tag">{v.id}</span>
                <span className="venture-card__icon">
                  <Icon size={30} strokeWidth={1.6} />
                </span>
                <h3>{v.name}</h3>
                <p>{v.description}</p>
                <span className="venture-card__cta">Launch Project →</span>
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}