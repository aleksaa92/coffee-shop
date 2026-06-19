import { config, fields, collection, singleton } from '@keystatic/core';
import { brand } from './client-config/brand';
import { content } from './client-config/content';

/**
 * Keystatic CMS configuration.
 *
 * Storage is `local`, meaning the CMS reads/writes plain files inside this repo
 * (great for the local dev workflow and for Git-based deploys). To let a client
 * edit content through GitHub instead, switch `storage` to the `github` kind —
 * see the README ("Giving the client access to /keystatic").
 *
 * Default values come from client-config/content.ts so the editing UI opens
 * pre-filled with professional copy.
 */
export default config({
  storage: {
    kind: 'local',
  },

  ui: {
    brand: { name: brand.siteName },
    navigation: {
      'Site content': ['settings', 'hero', 'about', 'services', 'testimonials', 'contact'],
      Blog: ['posts'],
    },
  },

  singletons: {
    /* ---------------------------------------------------------------- */
    /* Site-wide settings                                                */
    /* ---------------------------------------------------------------- */
    settings: singleton({
      label: 'Site settings',
      path: 'src/content/settings',
      format: { data: 'json' },
      schema: {
        siteName: fields.text({
          label: 'Site name',
          defaultValue: brand.siteName,
        }),
        tagline: fields.text({
          label: 'Tagline',
          defaultValue: brand.tagline,
        }),
        logo: fields.image({
          label: 'Logo',
          description: 'SVG or PNG. Leave empty to use the default logo.',
          directory: 'public/images',
          publicPath: '/images/',
        }),
        primaryColor: fields.text({
          label: 'Primary color (hex)',
          description: 'e.g. #b45309 — drives every accent across the site.',
          defaultValue: brand.primaryColor,
          validation: { length: { min: 4, max: 7 } },
        }),
      },
    }),

    /* ---------------------------------------------------------------- */
    /* Hero                                                              */
    /* ---------------------------------------------------------------- */
    hero: singleton({
      label: 'Hero section',
      path: 'src/content/hero',
      format: { data: 'json' },
      schema: {
        headline: fields.text({
          label: 'Headline',
          defaultValue: content.hero.headline,
        }),
        subheadline: fields.text({
          label: 'Subheadline',
          multiline: true,
          defaultValue: content.hero.subheadline,
        }),
        ctaLabel: fields.text({
          label: 'Button label',
          defaultValue: content.hero.ctaLabel,
        }),
        ctaHref: fields.text({
          label: 'Button link',
          description: 'An in-page anchor (e.g. #menu) or a URL.',
          defaultValue: content.hero.ctaHref,
        }),
      },
    }),

    /* ---------------------------------------------------------------- */
    /* About                                                             */
    /* ---------------------------------------------------------------- */
    about: singleton({
      label: 'About section',
      path: 'src/content/about',
      format: { data: 'json' },
      schema: {
        heading: fields.text({
          label: 'Heading',
          defaultValue: content.about.heading,
        }),
        body: fields.text({
          label: 'Body text',
          multiline: true,
          defaultValue: content.about.body,
        }),
        image: fields.image({
          label: 'Image',
          directory: 'public/images',
          publicPath: '/images/',
        }),
        imageAlt: fields.text({
          label: 'Image alt text',
          defaultValue: content.about.imageAlt,
        }),
      },
    }),

    /* ---------------------------------------------------------------- */
    /* Services / Menu highlights                                        */
    /* ---------------------------------------------------------------- */
    services: singleton({
      label: 'Services / Menu highlights',
      path: 'src/content/services',
      format: { data: 'json' },
      schema: {
        heading: fields.text({
          label: 'Heading',
          defaultValue: content.services.heading,
        }),
        subheading: fields.text({
          label: 'Subheading',
          defaultValue: content.services.subheading,
        }),
        items: fields.array(
          fields.object({
            icon: fields.select({
              label: 'Icon',
              options: [
                { label: 'Coffee cup', value: 'coffee' },
                { label: 'Coffee beans', value: 'beans' },
                { label: 'Croissant', value: 'croissant' },
                { label: 'Leaf', value: 'leaf' },
                { label: 'Cake', value: 'cake' },
                { label: 'Clock', value: 'clock' },
                { label: 'Heart', value: 'heart' },
                { label: 'Wifi', value: 'wifi' },
              ],
              defaultValue: 'coffee',
            }),
            title: fields.text({ label: 'Title' }),
            description: fields.text({ label: 'Description', multiline: true }),
          }),
          {
            label: 'Cards',
            itemLabel: (props) => props.fields.title.value || 'Card',
            defaultValue: content.services.items.map((item) => ({
              icon: item.icon,
              title: item.title,
              description: item.description,
            })),
          }
        ),
      },
    }),

    /* ---------------------------------------------------------------- */
    /* Testimonials                                                      */
    /* ---------------------------------------------------------------- */
    testimonials: singleton({
      label: 'Testimonials',
      path: 'src/content/testimonials',
      format: { data: 'json' },
      schema: {
        heading: fields.text({
          label: 'Heading',
          defaultValue: content.testimonials.heading,
        }),
        items: fields.array(
          fields.object({
            quote: fields.text({ label: 'Quote', multiline: true }),
            name: fields.text({ label: 'Name' }),
            role: fields.text({ label: 'Role / context' }),
          }),
          {
            label: 'Testimonials',
            itemLabel: (props) => props.fields.name.value || 'Testimonial',
            defaultValue: content.testimonials.items.map((item) => ({
              quote: item.quote,
              name: item.name,
              role: item.role,
            })),
          }
        ),
      },
    }),

    /* ---------------------------------------------------------------- */
    /* Contact                                                           */
    /* ---------------------------------------------------------------- */
    contact: singleton({
      label: 'Contact section',
      path: 'src/content/contact',
      format: { data: 'json' },
      schema: {
        heading: fields.text({
          label: 'Heading',
          defaultValue: content.contact.heading,
        }),
        subheading: fields.text({
          label: 'Subheading',
          multiline: true,
          defaultValue: content.contact.subheading,
        }),
        address: fields.text({
          label: 'Address',
          multiline: true,
          defaultValue: content.contact.address,
        }),
        phone: fields.text({ label: 'Phone', defaultValue: content.contact.phone }),
        email: fields.text({ label: 'Email', defaultValue: content.contact.email }),
        hours: fields.text({
          label: 'Opening hours',
          defaultValue: content.contact.hours,
        }),
        mapEmbedUrl: fields.text({
          label: 'Google Maps embed URL',
          description:
            'In Google Maps: Share → Embed a map → copy the src="" value from the iframe.',
          defaultValue: content.contact.mapEmbedUrl,
        }),
      },
    }),
  },

  collections: {
    /* ---------------------------------------------------------------- */
    /* Blog posts                                                        */
    /* ---------------------------------------------------------------- */
    posts: collection({
      label: 'Blog posts',
      slugField: 'title',
      path: 'src/content/posts/*',
      format: { contentField: 'content' },
      entryLayout: 'content',
      columns: ['title', 'date'],
      schema: {
        title: fields.slug({
          name: { label: 'Title' },
          slug: {
            label: 'URL slug',
            description: 'The /blog/<slug> part of the address.',
          },
        }),
        date: fields.date({
          label: 'Publish date',
          defaultValue: { kind: 'today' },
        }),
        excerpt: fields.text({
          label: 'Excerpt',
          multiline: true,
          description: 'Short summary shown on the blog index cards.',
        }),
        coverImage: fields.image({
          label: 'Cover image',
          directory: 'public/images/posts',
          publicPath: '/images/posts/',
        }),
        content: fields.markdoc({
          label: 'Body',
        }),
      },
    }),
  },
});
