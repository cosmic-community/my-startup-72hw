import { TeamMember } from '@/types'
import { getMetafieldValue } from '@/lib/cosmic'

export default function TeamCard({ member }: { member: TeamMember }) {
  const name = getMetafieldValue(member.metadata?.name) || member.title
  const role = getMetafieldValue(member.metadata?.role)
  const bio = getMetafieldValue(member.metadata?.bio)
  const photo = member.metadata?.photo
  const linkedin = getMetafieldValue(member.metadata?.linkedin_url)
  const twitter = getMetafieldValue(member.metadata?.twitter_url)

  return (
    <div className="rounded-2xl border border-gray-100 bg-white p-6 text-center shadow-sm">
      {photo && (
        <img
          src={`${photo.imgix_url}?w=320&h=320&fit=crop&auto=format,compress`}
          alt={name}
          width={160}
          height={160}
          className="mx-auto h-32 w-32 rounded-full object-cover"
        />
      )}
      <h3 className="mt-4 text-lg font-semibold text-gray-900">{name}</h3>
      {role && <p className="text-sm font-medium text-brand-600">{role}</p>}
      {bio && <p className="mt-3 text-sm text-gray-600">{bio}</p>}
      <div className="mt-4 flex justify-center gap-4">
        {linkedin && (
          <a
            href={linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm font-medium text-gray-500 hover:text-brand-600"
          >
            LinkedIn
          </a>
        )}
        {twitter && (
          <a
            href={twitter}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm font-medium text-gray-500 hover:text-brand-600"
          >
            Twitter
          </a>
        )}
      </div>
    </div>
  )
}