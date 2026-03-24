'use client'
import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { supabase } from '@/lib/supabase'
import type { Match, Profile } from '@/lib/types'

export default function MatchesPage() {
  const router = useRouter()
  const [matches, setMatches] = useState<Match[]>([])
  const [loading, setLoading] = useState(true)
  const [userId, setUserId] = useState('')

  useEffect(() => { loadMatches() }, [])

  const loadMatches = async () => {
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) { router.push('/'); return }
    setUserId(user.id)

    const { data } = await supabase.from('matches').select('*')
      .or(`user1_id.eq.${user.id},user2_id.eq.${user.id}`)
      .order('created_at', { ascending: false })

    if (!data) { setLoading(false); return }

    // Load other person's profile for each match
    const enriched = await Promise.all(data.map(async (match: Match) => {
      const otherId = match.user1_id === user.id ? match.user2_id : match.user1_id
      const { data: profile } = await supabase.from('profiles').select('*').eq('id', otherId).single()
      return { ...match, other_profile: profile }
    }))

    setMatches(enriched)
    setLoading(false)
  }

  return (
    <div style={{ minHeight: '100vh', maxWidth: 480, margin: '0 auto', padding: '24px 16px' }}>
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 32, paddingTop: 8 }}>
        <button onClick={() => router.push('/discover')} style={{ background: 'none', border: 'none', color: '#8a8a9a', cursor: 'pointer', fontSize: 20 }}>←</button>
        <h1 style={{ fontSize: 26 }}>Your Matches</h1>
      </div>

      {loading ? (
        <div style={{ textAlign: 'center', paddingTop: 80 }}>
          <p style={{ color: '#8a8a9a' }}>Loading...</p>
        </div>
      ) : matches.length === 0 ? (
        <div style={{ textAlign: 'center', paddingTop: 80 }}>
          <div style={{ fontSize: 56, marginBottom: 20 }}>💫</div>
          <h2 style={{ fontSize: 22, marginBottom: 12 }}>No matches yet</h2>
          <p style={{ color: '#8a8a9a', marginBottom: 32 }}>Keep swiping! Your perfect match is out there.</p>
          <button className="btn-rose" onClick={() => router.push('/discover')}>Discover People</button>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {matches.map(match => {
            const p = match.other_profile
            if (!p) return null
            return (
              <div key={match.id} className="glass" style={{ borderRadius: 18, padding: '16px 20px', display: 'flex', alignItems: 'center', gap: 16, cursor: 'pointer', transition: 'border-color 0.2s' }}
                onClick={() => router.push(`/chat/${match.id}`)}>
                <img src={p.photo_url} alt={p.name} style={{ width: 60, height: 60, borderRadius: '50%', objectFit: 'cover', border: '2px solid rgba(255,107,138,0.4)' }} />
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
                    <span style={{ fontWeight: 600, fontSize: 16 }}>{p.name}</span>
                    <span style={{ color: '#8a8a9a', fontSize: 14 }}>{p.age}</span>
                  </div>
                  <p style={{ color: '#8a8a9a', fontSize: 13, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                    {p.bio || 'Tap to say hello 👋'}
                  </p>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 6 }}>
                  <div style={{ background: 'rgba(255,107,138,0.15)', borderRadius: 50, padding: '4px 10px', fontSize: 13, color: '#ff6b8a' }}>
                    ✦ {p.rating.toFixed(1)}
                  </div>
                  <span style={{ color: '#5a5a6a', fontSize: 11 }}>Chat →</span>
                </div>
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}
