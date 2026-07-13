import SectionHeading from '@/components/SectionHeading'
import TeamCard from '@/components/TeamCard'
import { getTeamMembers } from '@/lib/cosmic'

export const metadata = {
  title: 'Team — My Startup',
}

export default async function TeamPage() {
  const members = await getTeamMembers()

  return (
    <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      <SectionHeading
        eyebrow="Our People"
        title="Meet the Team"
        subtitle="The talented people behind My Startup."
      />
      {members.length > 0 ? (
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {members.map((member) => (
            <TeamCard key={member.id} member={member} />
          ))}
        </div>
      ) : (
        <p className="mt-12 text-center text-gray-500">No team members available yet.</p>
      )}
    </div>
  )
}