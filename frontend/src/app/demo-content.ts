import { HomeResponse } from './models';

const atelierGroup = {
  id: 1,
  title: 'Atelier e prove',
  description: 'Vestibilita, misure e controllo delle proporzioni durante le prove private.',
  sortOrder: 1,
  active: true
};

const fabricGroup = {
  id: 2,
  title: 'Tessuti e dettagli',
  description: 'Palette, texture, bottoni e rifiniture scelte prima della cucitura finale.',
  sortOrder: 2,
  active: true
};

const finishedGroup = {
  id: 3,
  title: 'Capi finiti',
  description: 'Abiti, restauri e guardaroba consegnati con una linea pulita e durevole.',
  sortOrder: 3,
  active: true
};

export const demoHome: HomeResponse = {
  settings: {
    id: 1,
    atelierName: 'Atelier Aurea',
    tagline: 'Capi su misura, modifiche di precisione e restauri sartoriali per un guardaroba essenziale.',
    description: 'Un atelier contemporaneo fittizio creato come progetto dimostrativo. Misura, tessuto e proporzioni guidano ogni capo, dalla prima prova alla rifinitura.',
    address: 'Milano, Italia',
    email: 'contatto@atelier-aurea.example',
    phone: '+39 000 000 0000',
    instagramUrl: 'https://example.com/atelier-aurea',
    bookingUrl: '#contact'
  },
  slides: [
    {
      eyebrow: 'Atelier contemporaneo',
      title: 'Capi essenziali pensati per durare nel tempo.',
      body: 'Dalla consulenza alla prova finale, costruiamo abiti e modifiche con una linea pulita, precisa e personale.',
      imageUrl: 'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?auto=format&fit=crop&w=1600&q=80',
      ctaLabel: 'Prenota una consulenza',
      ctaUrl: '#contact',
      sortOrder: 1,
      active: true
    },
    {
      eyebrow: 'Guardaroba curato',
      title: 'Taglio, fit e dettagli pensati intorno alla persona.',
      body: 'Un processo sartoriale chiaro: misura, tessuto, silhouette e rifinitura, con interventi pensati per cadere bene sul corpo.',
      imageUrl: 'https://images.unsplash.com/photo-1516762689617-e1cffcef479d?auto=format&fit=crop&w=1600&q=80',
      ctaLabel: 'Scopri i servizi',
      ctaUrl: '#services',
      sortOrder: 2,
      active: true
    }
  ],
  services: [
    {
      name: 'Su misura uomo e donna',
      description: 'Abiti, blazer, pantaloni e camicie realizzati dopo consulenza, scelta tessuti e prove in atelier.',
      priceLabel: 'Da EUR 380',
      sortOrder: 1,
      active: true
    },
    {
      name: 'Modifiche di precisione',
      description: 'Interventi su fit, orli, maniche, vita, spalle e proporzioni per valorizzare capi gia esistenti.',
      priceLabel: 'Da EUR 35',
      sortOrder: 2,
      active: true
    },
    {
      name: 'Restauro capi speciali',
      description: 'Riparazioni, fodere, bottoni e recupero di capi vintage, cerimonia o guardaroba affettivo.',
      priceLabel: 'Su preventivo',
      sortOrder: 3,
      active: true
    }
  ],
  galleryGroups: [
    atelierGroup,
    fabricGroup,
    finishedGroup
  ],
  gallery: [
    {
      title: 'Prova in atelier',
      altText: 'Sarto che controlla la vestibilita di una giacca su misura.',
      imageUrl: 'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?auto=format&fit=crop&w=1200&q=80',
      sortOrder: 1,
      featured: true,
      active: true,
      group: atelierGroup
    },
    {
      title: 'Tessuti e palette',
      altText: 'Campioni di tessuto selezionati per un capo sartoriale.',
      imageUrl: 'https://images.unsplash.com/photo-1516762689617-e1cffcef479d?auto=format&fit=crop&w=1200&q=80',
      sortOrder: 2,
      featured: true,
      active: true,
      group: fabricGroup
    },
    {
      title: 'Linea formale',
      altText: 'Abito formale rifinito e pronto per la consegna.',
      imageUrl: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=1200&q=80',
      sortOrder: 3,
      featured: true,
      active: true,
      group: finishedGroup
    }
  ]
};
