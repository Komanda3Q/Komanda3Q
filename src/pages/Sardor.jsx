import React from 'react'

const Sardor = () => {
  const members = [
    { name: 'Amy', age: 27, concern: 'Concerned about her struggle with anxiety & depression.', color: '#2d5a4e' },
    { name: 'Leah', age: 35, concern: 'Concerned about managing relationships & self esteem.', color: '#c17f3e' },
    { name: 'Rachael', age: 32, concern: 'Concerned about being a new mom with postpartum depression.', color: '#7ab3c4' },
    { name: 'Nadia', age: 29, concern: 'Concerned about isolation from a chronic condition.', color: '#2d3a5e' },
  ]

  return (
    <div style={{ fontFamily: 'Georgia, serif', backgroundColor: '#f5f0e8', minHeight: '100vh' }}>
      {/* Hero Section */}
      <div style={{ padding: '60px 40px', maxWidth: '900px', margin: '0 auto' }}>
        <div style={{ display: 'flex', gap: '60px', alignItems: 'flex-start' }}>
          {/* Left: Member Grid */}
          <div style={{ flex: '0 0 340px' }}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '30px' }}>
              {members.map((m) => (
                <div key={m.name} style={{ textAlign: 'center' }}>
                  <div style={{
                    width: '110px', height: '110px', borderRadius: '50%',
                    backgroundColor: m.color,
                    margin: '0 auto 10px',
                    overflow: 'hidden',
                    display: 'flex', alignItems: 'center', justifyContent: 'center'
                  }}>
                    <span style={{ color: 'white', fontSize: '28px', fontWeight: 'bold' }}>{m.name[0]}</span>
                  </div>
                  <p style={{ margin: '0 0 4px', fontSize: '13px', color: '#333', fontFamily: 'sans-serif', fontWeight: '600' }}>
                    {m.name} • {m.age} yrs
                  </p>
                  <p style={{ margin: 0, fontSize: '11px', color: '#666', fontFamily: 'sans-serif', lineHeight: '1.4' }}>
                    {m.concern}
                  </p>
                </div>
              ))}
            </div>
            {/* Infinity symbol */}
            <div style={{ textAlign: 'center', marginTop: '10px', fontSize: '24px', color: '#999' }}>∞</div>
          </div>

          {/* Right: Copy */}
          <div style={{ flex: 1, paddingTop: '10px' }}>
            <h1 style={{
              fontSize: '36px', fontWeight: 'bold', color: '#2c2c2c',
              lineHeight: '1.2', margin: '0 0 20px', fontFamily: 'Georgia, serif'
            }}>
              Your mind is unique. Your mental health care should be too.
            </h1>
            <p style={{
              fontSize: '14px', color: '#555', lineHeight: '1.7',
              fontFamily: 'sans-serif', margin: '0 0 28px'
            }}>
              Superbloom provides one-on-one therapy sessions geared toward your specific needs, letting you select your package based on number of sessions and budget. We are community-oriented and offer mind-body resources with articles, forums and workshops to support your journey of finding your frequency. Whether you suffer from anxiety, depression, a chronic condition or are seeking to elevate your emotional wellness, you'll find a way to shine with Superbloom.
            </p>
            <button style={{
              backgroundColor: '#2d5a4e', color: '#fff',
              border: 'none', padding: '14px 28px',
              fontSize: '12px', fontFamily: 'sans-serif',
              fontWeight: '700', letterSpacing: '1.5px',
              textTransform: 'uppercase', cursor: 'pointer',
              borderRadius: '2px'
            }}>
              JOIN THE CONVERSATION
            </button>
          </div>
        </div>
      </div>

      {/* Quote Section */}
      <div style={{ backgroundColor: '#f0ebe0', padding: '80px 40px', textAlign: 'center' }}>
        <blockquote style={{
          maxWidth: '680px', margin: '0 auto',
          fontSize: '28px', fontFamily: 'Georgia, serif',
          color: '#2c2c2c', lineHeight: '1.5', fontWeight: 'normal'
        }}>
          "We believe in the power of mind-body solutions for emotional wellbeing. Our personalized, clinically-backed approach is built to empower our members."
        </blockquote>
        <div style={{ marginTop: '40px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '10px' }}>
          <div style={{
            width: '70px', height: '70px', borderRadius: '50%',
            backgroundColor: '#8a7560', overflow: 'hidden',
            display: 'flex', alignItems: 'center', justifyContent: 'center'
          }}>
            <span style={{ color: 'white', fontSize: '22px', fontWeight: 'bold' }}>E</span>
          </div>
          <p style={{ margin: 0, fontSize: '13px', fontFamily: 'sans-serif', color: '#333', fontWeight: '600' }}>Erin Berman</p>
          <p style={{ margin: 0, fontSize: '12px', fontFamily: 'sans-serif', color: '#888' }}>Founder</p>
        </div>
      </div>
    </div>
  )
}

export default Sardor