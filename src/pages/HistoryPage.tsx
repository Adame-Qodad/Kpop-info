import SEO from '../components/SEO'
import SectionTitle from '../components/SectionTitle'
import Timeline from '../components/Timeline'
import { timelineEvents } from '../data/timeline'

export default function HistoryPage() {
  return (
    <>
      <SEO
        title="BTS — Histoire du groupe"
        description="Retracez l'histoire de BTS de 2010 à aujourd'hui : débuts, HYYH, Love Yourself, Dynamite, service militaire et retour."
      />

      <section className="py-16 md:py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <SectionTitle
          subtitle="Timeline"
          title="L'histoire de BTS"
          description="De la formation du groupe à la conquête mondiale, découvrez les moments clés qui ont façonné Bangtan Sonyeondan."
        />

        <Timeline events={timelineEvents} />
      </section>
    </>
  )
}
