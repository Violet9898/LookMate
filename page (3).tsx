'use client'
import { useEffect, useState, useRef } from 'react'
import { useRouter } from 'next/navigation'
import { supabase } from '@/lib/supabase'
import type { Profile } from '@/lib/types'

function NavBar({ onMatches }: { onMatches: () => void }) {
  const router = useRouter()
  return (
    <div style={{ position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100, padding: '16px 24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid rgba(255,255,255,0.06)' }}
      className="glass">
      <h1 style={{ fontSize: 22, letterSpacing: -0.5 }}>Look<span style={{ color: '#ff6b8a' }}>Mate</span></h1>
      <div style={{ display: 'flex', gap: 12 }}>
        <button onClick={onMatches} style={{ background: 'rgba(255,107,138,0.12)', border: '1px solid rgba(255,107,138,0.2)', color: '#ff6b8a', borderRadius: 50, padding: '8px 20px', cursor: 'pointer', fontSize: 14, fontFamily: 'DM Sans, sans-serif' }}>
          💌 Matches
        </button>
        <button onClick={async () => { await supabase.auth.signOut(); router.push('/') }}
          style={{ background: 'none', border: '1px solid rgba(255,255,255,0.1)', color: '#8a8a9a', borderRadius: 50, padding: '8px 16px', cursor: 'pointer', fontSize: 14, fontFamily: 'DM Sans, sans-serif' }}>
          Sign out
        </button>
      </div>
    </div>
  )
}

function SwipeCard({ profile, onLike, onPass, isTop }: { profile: Profile; onLike: () => void; onPass: () => void; isTop: boolean }) {
  const cardRef = useRef<HTMLDivElement>(null)
  const startX = useRef(0)
  const currentX = useRef(0)
  const isDragging = useRef(false)

  const handleMouseDown = (e: React.MouseEvent) => {
    if (!isTop) return
    isDragging.current = true
    startX.current = e.clientX
  }

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging.current || !cardRef.current) return
    currentX.current = e.clientX - startX.current
    const rotate = currentX.current * 0.08
    cardRef.current.style.transform = `translateX(${currentX.current}px) rotate(${rotate}deg)`
    // Show like/pass overlay
    const likeOverlay = cardRef.current.querySelector('.like-overlay') as HTMLElement
    const passOverlay = cardRef.current.querySelector('.pass-overlay') as HTMLElement
    if (likeOverlay) likeOverlay.style.opacity = currentX.current > 30 ? `${Math.min((currentX.current - 30) / 80, 1)}` : '0'
    if (passOverlay) passOverlay.style.opacity = currentX.current < -30 ? `${Math.min((-currentX.current - 30) / 80, 1)}` : '0'
  }

  const handleMouseUp = () => {
    if (!isDragging.current || !cardRef.current) return
    isDragging.current = false
    if (currentX.current > 100) {
      cardRef.current.style.transition = 'transform 0.4s ease'
      cardRef.current.style.transform = `translateX(200%) rotate(30deg)`
      setTimeout(onLike, 400)
    } else if (currentX.current < -100) {
      cardRef.current.style.transition = 'transform 0.4s ease'
      cardRef.current.style.transform = `translateX(-200%) rotate(-30deg)`
      setTimeout(onPass, 400)
    } else {
      cardRef.current.style.transition = 'transform 0.3s ease'
      cardRef.current.style.transform = 'translateX(0) rotate(0deg)'
      setTimeout(() => { if (cardRef.current) cardRef.current.style.transition = '' }, 300)
    }
    currentX.current = 0
  }

  return (
    <div ref={cardRef} className="swipe-card"
      style={{ zIndex: isTop ? 10 : 5, transform: isTop ? 'scale(1)' : 'scale(0.96) translateY(12px)', transition: isTop ? 'none' : 'transform 0.3s' }}
      onMouseDown={handleMouseDown} onMouseMove={handleMouseMove}
      onMouseUp={handleMouseUp} onMouseLeave={handleMouseUp}>
      {/* Photo */}
      <div style={{ position: 'relative', height: 480 }}>
        <img src={profile.photo_url || '/placeholder.jpg'} alt={profile.name}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
        {/* Gradient overlay */}
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(transparent 40%, rgba(10,10,15,0.95) 100%)' }} />
        {/* Like overlay */}
        <div className="like-overlay" style={{ position: 'absolute', top: 24, left: 24, opacity: 0, transition: 'opacity 0.1s', background: 'rgba(0,200,100,0.9)', borderRadius: 12, padding: '8px 18px', border: '3px solid #00c864', transform: 'rotate(-15deg)' }}>
          <span style={{ color: 'white', fontWeight: 700, fontSize: 18 }}>LIKE ❤️</span>
        </div>
        {/* Pass overlay */}
        <div className="pass-overlay" style={{ position: 'absolute', top: 24, right: 24, opacity: 0, transition: 'opacity 0.1s', background: 'rgba(255,50,50,0.9)', borderRadius: 12, padding: '8px 18px', border: '3px solid #ff3232', transform: 'rotate(15deg)' }}>
          <span style={{ color: 'white', fontWeight: 700, fontSize: 18 }}>PASS ✕</span>
        </div>
        {/* Profile info */}
        <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, padding: '24px 20px' }}>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: 10, marginBottom: 6 }}>
            <h3 style={{ fontSize: 26, color: '#f0eee8' }}>{profile.name}</h3>
            <span style={{ color: '#8a8a9a', fontSize: 16 }}>{profile.age}</span>
            <div style={{ marginLeft: 'auto', background: 'rgba(255,107,138,0.2)', border: '1px solid rgba(255,107,138,0.4)', borderRadius: 50, padding: '4px 12px', display: 'flex', alignItems: 'center', gap: 6 }}>
              <span style={{ fontSize: 12 }}>✦</span>
              <span style={{ color: '#ff6b8a', fontSize: 14, fontWeight: 600 }}>{profile.rating.toFixed(1)}</span>
            </div>
          </div>
          {profile.bio && <p style={{ color: '#c9c9d9', fontSize: 14, lineHeight: 1.5 }}>{profile.bio}</p>}
        </div>
      </div>
    </div>
  )
}

export default function DiscoverPage() {
  const router = useRouter()
  const [profiles, setProfiles] = useState<Profile[]>([])
  const [myProfile, setMyProfile] = useState<Profile | null>(null)
  const [loading, setLoading] = useState(true)
  const [matchModal, setMatchModal] = useState<Profile | null>(null)

  useEffect(() => { loadProfiles() }, [])

  const loadProfiles = async () => {
    setLoading(true)
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) { router.push('/'); return }

    const { data: me } = await supabase.from('profiles').select('*').eq('id', user.id).single()
    if (!me) { router.push('/onboarding'); return }
    setMyProfile(me)

    // Get already swiped IDs
    const { data: swiped } = await supabase.from('swipes').select('swiped_id').eq('swiper_id', user.id)
    const swipedIds = (swiped || []).map((s: any) => s.swiped_id)
    swipedIds.push(user.id) // exclude self

    // Find profiles with rating within ±2 of mine
    const { data: candidates } = await supabase
      .from('profiles').select('*')
      .not('id', 'in', `(${swipedIds.join(',') || 'null'})`)
      .gte('rating', me.rating - 2)
      .lte('rating', me.rating + 2)
      .limit(20)

    setProfiles(candidates || [])
    setLoading(false)
  }

  const handleSwipe = async (direction: 'like' | 'pass') => {
    if (!profiles.length || !myProfile) return
    const target = profiles[0]
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) return

    await supabase.from('swipes').insert({ swiper_id: user.id, swiped_id: target.id, direction })

    if (direction === 'like') {
      const { data } = await supabase.rpc('check_and_create_match', { p_swiper: user.id, p_swiped: target.id })
      if (data) setMatchModal(target)
    }

    setProfiles(prev => prev.slice(1))
  }

  if (loading) return (
    <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <div style={{ textAlign: 'center' }}>
        <div style={{ fontSize: 48, marginBottom: 16 }}>✨</div>
        <p style={{ color: '#8a8a9a' }}>Finding your matches...</p>
      </div>
    </div>
  )

  return (
    <div style={{ minHeight: '100vh', paddingTop: 80 }}>
      <NavBar onMatches={() => router.push('/matches')} />

      <div style={{ maxWidth: 400, margin: '0 auto', padding: '24px 16px' }}>
        {profiles.length === 0 ? (
          <div style={{ textAlign: 'center', paddingTop: 80 }}>
            <div style={{ fontSize: 64, marginBottom: 20 }}>🌟</div>
            <h2 style={{ fontSize: 24, marginBottom: 12 }}>You've seen everyone!</h2>
            <p style={{ color: '#8a8a9a', marginBottom: 32 }}>Check back later for new people in your vibe range.</p>
            <button className="btn-rose" onClick={loadProfiles}>Refresh</button>
          </div>
        ) : (
          <>
            {/* Card stack */}
            <div style={{ position: 'relative', height: 480, marginBottom: 32 }}>
              {profiles.slice(0, 2).reverse().map((p, i) => (
                <SwipeCard key={p.id} profile={p} isTop={i === profiles.slice(0, 2).length - 1}
                  onLike={() => handleSwipe('like')} onPass={() => handleSwipe('pass')} />
              ))}
            </div>

            {/* Action buttons */}
            <div style={{ display: 'flex', justifyContent: 'center', gap: 24 }}>
              <button onClick={() => handleSwipe('pass')} style={{ width: 64, height: 64, borderRadius: '50%', background: '#2e2e3e', border: '1px solid rgba(255,255,255,0.1)', fontSize: 24, cursor: 'pointer', transition: 'transform 0.2s' }}
                onMouseEnter={e => (e.currentTarget.style.transform = 'scale(1.1)')}
                onMouseLeave={e => (e.currentTarget.style.transform = 'scale(1)')}>
                ✕
              </button>
              <button onClick={() => handleSwipe('like')} style={{ width: 72, height: 72, borderRadius: '50%', background: 'linear-gradient(135deg, #ff6b8a, #cc4a68)', border: 'none', fontSize: 28, cursor: 'pointer', boxShadow: '0 4px 24px rgba(255,107,138,0.4)', transition: 'transform 0.2s' }}
                onMouseEnter={e => (e.currentTarget.style.transform = 'scale(1.1)')}
                onMouseLeave={e => (e.currentTarget.style.transform = 'scale(1)')}>
                ❤️
              </button>
              <button onClick={() => {}} style={{ width: 64, height: 64, borderRadius: '50%', background: '#2e2e3e', border: '1px solid rgba(255,255,255,0.1)', fontSize: 22, cursor: 'pointer', transition: 'transform 0.2s' }}
                onMouseEnter={e => (e.currentTarget.style.transform = 'scale(1.1)')}
                onMouseLeave={e => (e.currentTarget.style.transform = 'scale(1)')}>
                ⭐
              </button>
            </div>

            <p style={{ textAlign: 'center', color: '#5a5a6a', fontSize: 13, marginTop: 20 }}>
              {profiles.length} people nearby your vibe ✦ {myProfile?.rating.toFixed(1)}
            </p>
          </>
        )}
      </div>

      {/* Match Modal */}
      {matchModal && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.85)', zIndex: 200, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 24 }}>
          <div className="glass fade-up" style={{ maxWidth: 360, width: '100%', borderRadius: 28, padding: '40px 32px', textAlign: 'center', border: '1px solid rgba(255,107,138,0.3)' }}>
            <div style={{ fontSize: 56, marginBottom: 16 }}>💕</div>
            <h2 style={{ fontSize: 28, marginBottom: 8 }}>It's a Match!</h2>
            <p style={{ color: '#8a8a9a', marginBottom: 28, lineHeight: 1.6 }}>
              You and <strong style={{ color: '#ff6b8a' }}>{matchModal.name}</strong> liked each other!
            </p>
            <img src={matchModal.photo_url} alt={matchModal.name}
              style={{ width: 90, height: 90, borderRadius: '50%', objectFit: 'cover', border: '3px solid #ff6b8a', marginBottom: 28 }} />
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <button className="btn-rose" style={{ fontSize: 16 }} onClick={() => { setMatchModal(null); router.push('/matches') }}>
                Send a Message
              </button>
              <button onClick={() => setMatchModal(null)} style={{ background: 'none', border: 'none', color: '#8a8a9a', cursor: 'pointer', fontSize: 14, fontFamily: 'DM Sans, sans-serif' }}>
                Keep Swiping
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
