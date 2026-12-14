import { Link } from 'react-router-dom'
import { ArrowUpRight, Instagram } from 'lucide-react'
import Seo from '../components/Seo'
import PageHero from '../components/PageHero'
import Gallery from '../components/Gallery'
import Reveal from '../components/Reveal'
import SectionHeading from '../components/SectionHeading'
import BeforeAfter from '../components/BeforeAfter'
import CTASection from '../components/CTASection'
import { images } from '../assets/images'
import { galleryCategories, galleryItems, transformations } from '../data/gallery'
import { site } from '../config/site'

export default function GalleryPage() {
  return (
    <>
      <Seo
        title="Gallery of Hair, Makeup & Bridal Work"
        description="Step inside the Zhagaram gallery — a curated look at hair styling, colour, facials, bridal makeup, nails and the quiet details of the salon."
        path="/gallery"
        image={images.pageGallery}
      />

      <PageHero
        image={images.pageGallery}
        alt="A beauty still life with makeup and brushes in warm light"
        eyebrow="The gallery"
        title={
          <>
            A gallery of <em>finishes.</em>
          </>
        }
        description="Hair with movement, skin with light, bridal details and the small touches that make a look feel complete."
        cta={
          <Link to="/appointment" className="btn-lux">
            <span>Create your look</span>
            <ArrowUpRight size={16} strokeWidth={1.7} />
          </Link>
        }
      />

      <section className="section gallery-page-section">
        <div className="shell">
          <SectionHeading
            eyebrow="Selected work"
            title={
              <>
                Details worth <em>lingering over.</em>
              </>
            }
            text="Browse by mood or category. Click any image to see it larger — then save the details that speak to you for your consultation."
            action={
              <a
                href={site.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="text-link"
              >
                <Instagram size={16} strokeWidth={1.5} />
                Follow {site.social.instagramHandle}
              </a>
            }
          />

          <Gallery
            items={galleryItems}
            categories={galleryCategories}
            ariaLabel="Zhagaram beauty portfolio"
          />

          <p className="gallery-page-note">
            Imagery is illustrative of the finishes we create. Real client transformations are shared
            only with consent.
          </p>
        </div>
      </section>

      <section className="section transformations-section">
        <div className="shell">
          <SectionHeading
            eyebrow="Before & after"
            title={
              <>
                The space between <em>before and after.</em>
              </>
            }
            text="Drag the slider to explore the finish. Great beauty work does not erase the person — it brings their features into the light."
            theme="dark"
          />

          <div className="transformations-grid">
            {transformations.map((transformation, index) => (
              <Reveal key={transformation.id} delay={index * 0.1} y={26}>
                <BeforeAfter transformation={transformation} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CTASection
        eyebrow="Your turn"
        title={
          <>
            Let&apos;s compose <em>your finish.</em>
          </>
        }
        text="Bring the images you love. We will translate them into a look that suits your features, your hair and the occasion."
        primaryTo="/appointment"
        primaryLabel="Book an appointment"
        secondaryTo="/services"
        secondaryLabel="Explore services"
        image={images.cta}
        imageAlt="The Zhagaram salon interior in warm light"
      />
    </>
  )
}
