export const content = {
  hero: {
    headline: 'Good coffee, good people.',
    subheadline:
      'Brew & Co. is your neighbourhood specialty coffee bar — sourcing single-origin beans and baking everything in-house from scratch.',
    ctaLabel: 'See our menu',
    ctaHref: '#services',
  },

  about: {
    heading: 'Our story',
    body: 'We started Brew & Co. with one simple belief: a great cup of coffee can turn an ordinary morning into something worth remembering. Every bean we use is carefully sourced from small farms, roasted to order, and brewed by baristas who genuinely love what they do. Pull up a stool — we saved you a seat.',
    imageAlt: 'Barista preparing a latte at Brew & Co.',
  },

  services: {
    heading: 'What we do best',
    subheading: 'From the first espresso to the last crumb of pastry.',
    items: [
      {
        icon: 'coffee' as const,
        title: 'Espresso drinks',
        description:
          'Flat whites, cortados, cappuccinos — made with our house blend or your choice of single-origin.',
      },
      {
        icon: 'beans' as const,
        title: 'Filter & pour-over',
        description:
          "Slow coffee done right. Ask our baristas what's on the bar today.",
      },
      {
        icon: 'croissant' as const,
        title: 'Freshly baked goods',
        description:
          'Croissants, banana bread, and seasonal pastries baked on-site every morning.',
      },
    ],
  },

  testimonials: {
    heading: 'What our regulars say',
    items: [
      {
        quote:
          "The best flat white I've had outside of Melbourne. I come in every single morning before work.",
        name: 'Sarah M.',
        role: 'Regular since 2021',
      },
      {
        quote:
          'Incredible pour-overs and the team always remembers my order. It feels like a proper neighbourhood café.',
        name: 'James T.',
        role: 'Coffee enthusiast',
      },
      {
        quote:
          'The almond croissants are absolutely unreal. Worth the detour every time.',
        name: 'Priya K.',
        role: 'Food writer',
      },
    ],
  },

  contact: {
    heading: 'Find us',
    subheading: "We're open every day — come say hello.",
    address: '42 Roaster Lane\nFitzroy VIC 3065\nAustralia',
    phone: '+61 3 9000 0000',
    email: 'hello@brewandco.com.au',
    hours: 'Mon–Fri 7 am – 5 pm\nSat–Sun 8 am – 4 pm',
    mapEmbedUrl:
      'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3151.835434509374!2d144.97776431531674!3d-37.81410797975171!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x6ad642b8af713c95%3A0x3396b45e0cbf5b94!2sFitzroy%20VIC%203065!5e0!3m2!1sen!2sau!4v1634567890123!5m2!1sen!2sau',
  },
};
