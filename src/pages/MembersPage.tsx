import SEO from '../components/SEO'
import SectionTitle from '../components/SectionTitle'
import MemberCard from '../components/MemberCard'
import { members } from '../data/members'

export default function MembersPage() {
  return (
    <>
      <SEO
        title="BTS — Les membres"
        description="Découvrez les 7 membres de BTS : RM, Jin, SUGA, j-hope, Jimin, V et Jung Kook. Profils, parcours et BT21."
      />

      <section className="py-16 md:py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <SectionTitle
          subtitle="Bangtan Sonyeondan"
          title="Les 7 membres"
          description="Chaque membre apporte sa couleur unique au groupe. Cliquez sur une carte pour découvrir sa fiche complète."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {members.map((member, i) => (
            <MemberCard key={member.id} member={member} index={i} />
          ))}
        </div>
      </section>
    </>
  )
}
