import SEO from '../components/SEO'
import SectionTitle from '../components/SectionTitle'
import GalleryGrid from '../components/GalleryGrid'
import { galleryImages, galleryCategories } from '../data/gallery'

export default function GalleryPage() {
  return (
    <>
      <SEO
        title="BTS — Galerie"
        description="Galerie photos de BTS : groupe, membres, concerts, albums et BT21. Filtres et lightbox interactifs."
      />

      <section className="py-16 md:py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <SectionTitle
          subtitle="Visuels"
          title="Galerie"
          description="Explorez les moments iconiques de BTS à travers une collection de photos soigneusement sélectionnées."
        />

        <GalleryGrid images={galleryImages} categories={galleryCategories} />
      </section>
    </>
  )
}
