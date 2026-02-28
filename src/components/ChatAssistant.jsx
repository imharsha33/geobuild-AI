import { useState, useRef, useEffect } from 'react';

const INITIAL_MSG = {
  role: 'assistant',
  text: "Hello! I'm the **GeoBuild AI Assistant**. I can help you understand zone scores, compare locations, estimate costs, or explain risk factors. What would you like to know?",
  ts: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
};

const QUICK_Q = [
  'Why is Zone #1 ranked highest?',
  'Compare the top 3 zones',
  'What are the flood risk factors?',
  'ROI breakdown for top zone',
];

function formatMsg(text) {
  return text
    .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
    .replace(/\*(.*?)\*/g, '<em>$1</em>')
    .replace(/\n/g, '<br/>');
}

export default function ChatAssistant({ zones, constructionType, location }) {
  const [messages, setMessages] = useState([INITIAL_MSG]);
  const [input, setInput] = useState('');
  const [typing, setTyping] = useState(false);
  const [open, setOpen] = useState(false);
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const generateReply = (q) => {
    const ql = q.toLowerCase();
    const top = zones?.[0];
    if (ql.includes('why') || ql.includes('ranked') || ql.includes('highest') || ql.includes('best')) {
      return `**${top?.name}** scored **${top?.score}/100** due to:\n\n• Road accessibility: **${Math.round(top?.metrics.road_accessibility * 100)}%**\n• Population density: **${Math.round(top?.metrics.population_density * 100)}%**\n• Flood safety: **${Math.round((1 - top?.metrics.flood_risk) * 100)}%**\n• Air quality: **${Math.round((1 - top?.metrics.pollution) * 100)}%**\n\nThe MCDA model weights these based on *${constructionType}* construction priorities.`;
    }
    if (ql.includes('compare') || ql.includes('top 3')) {
      const top3 = zones?.slice(0, 3);
      return `**Zone Comparison:**\n\n${top3?.map((z, i) => `**#${i + 1} ${z.name}** — Score: ${z.score} | Cost: ₹${z.cost}Cr | Risk: ${z.riskLevel}`).join('\n')}\n\n*${top3?.[0]?.name}* offers the best balance of score vs. cost efficiency.`;
    }
    if (ql.includes('flood') || ql.includes('risk')) {
      return `Flood risk factors in the analysis:\n\n• **Elevation data** from SRTM DEMs\n• **Drainage basin mapping** via GIS\n• **Historical flood records** (1980–2025)\n• **NDVI vegetation index** for water absorption\n\nTop zone scored **${Math.round((1 - top?.metrics.flood_risk) * 100)}%** on flood safety.`;
    }
    if (ql.includes('roi') || ql.includes('return')) {
      return `**ROI for ${constructionType}:**\n\nProjected return over 5–7 years: **${top?.roi || 'N/A'}**\n\n• Based on local population growth trajectory\n• Land appreciation factor applied\n• Risk-adjusted for flood/regulatory exposure\n\n*Infrastructure development in this corridor expected to accelerate growth.*`;
    }
    if (ql.includes('cost') || ql.includes('budget') || ql.includes('₹')) {
      return `**Estimated Costs:**\n\n${zones?.slice(0, 3).map(z => `• ${z.name}: ₹${z.cost} Crores`).join('\n')}\n\nCost varies by zone distance from commercial corridors and land acquisition complexity.`;
    }
    return `Based on the analysis of **${zones?.length}** zones near *${location?.name}*:\n\n• Best zone: **${top?.name}** (Score: ${top?.score}/100)\n• Avg suitability: **${Math.round(zones?.reduce((s, z) => s + z.score, 0) / zones?.length)}%**\n• Recommended for: ${constructionType}\n\nWould you like details on any specific zone or factor?`;
  };

  const send = async (text) => {
    const q = (text || input).trim();
    if (!q) return;
    setMessages(prev => [...prev, { role: 'user', text: q, ts: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) }]);
    setInput('');
    setTyping(true);
    await new Promise(r => setTimeout(r, 800 + Math.random() * 600));
    setTyping(false);
    setMessages(prev => [...prev, {
      role: 'assistant',
      text: generateReply(q),
      ts: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    }]);
  };

  return (
    <>
      {/* FAB */}
      <button
        onClick={() => setOpen(!open)}
        style={{
          position: 'fixed', bottom: 24, right: 24, zIndex: 999,
          width: 52, height: 52, borderRadius: 16,
          background: open ? 'var(--bg-tertiary)' : 'var(--accent)',
          border: open ? '1.5px solid var(--border)' : 'none',
          color: open ? 'var(--text-muted)' : '#fff',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          cursor: 'pointer',
          boxShadow: open ? 'var(--shadow-md)' : '0 4px 16px rgba(37,99,235,0.4)',
          transition: 'all 0.25s',
        }}
        title={open ? 'Close assistant' : 'Open AI Assistant'}
      >
        {open ? (
          <svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2.5">
            <path d="M18 6L6 18M6 6l12 12" />
          </svg>
        ) : (
          <svg width="22" height="22" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2">
            <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
          </svg>
        )}
        {!open && messages.length > 1 && (
          <div style={{
            position: 'absolute', top: -6, right: -6,
            width: 18, height: 18, borderRadius: '50%',
            background: '#dc2626', color: '#fff',
            fontSize: '0.6rem', fontWeight: 800,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            {messages.filter(m => m.role === 'assistant').length - 1}
          </div>
        )}
      </button>

      {/* Chat window */}
      {open && (
        <div
          style={{
            position: 'fixed', bottom: 88, right: 24, zIndex: 998,
            width: 380, height: 500,
            background: 'var(--bg-card)',
            borderRadius: 20,
            border: '1px solid var(--border)',
            boxShadow: 'var(--shadow-xl)',
            display: 'flex', flexDirection: 'column',
            overflow: 'hidden',
            animation: 'scaleIn 0.2s ease-out',
          }}
        >
          {/* Header */}
          <div style={{
            display: 'flex', alignItems: 'center', gap: 12,
            padding: '14px 16px',
            borderBottom: '1px solid var(--border)',
            background: 'var(--bg-secondary)',
            flexShrink: 0,
          }}>
            <div style={{
              width: 36, height: 36, borderRadius: 10,
              background: 'var(--accent-light)', border: '1px solid var(--accent-border)',
              display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative',
            }}>
              <svg width="18" height="18" fill="none" stroke="var(--accent)" viewBox="0 0 24 24" strokeWidth="2">
                <path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zM12 16v-4M12 8h.01" />
              </svg>
              <div style={{
                position: 'absolute', bottom: -2, right: -2,
                width: 8, height: 8, borderRadius: '50%', background: 'var(--success)',
                border: '2px solid var(--bg-card)',
              }} />
            </div>
            <div>
              <div style={{ fontWeight: 700, fontSize: '0.88rem', color: 'var(--text-primary)' }}>GeoBuild Assistant</div>
              <div style={{ fontSize: '0.7rem', color: 'var(--success)' }}>● Online · Context-aware</div>
            </div>
          </div>

          {/* Messages */}
          <div style={{ flex: 1, overflowY: 'auto', padding: '14px', display: 'flex', flexDirection: 'column', gap: 10 }}>
            {messages.map((m, i) => (
              <div key={i} style={{ display: 'flex', justifyContent: m.role === 'user' ? 'flex-end' : 'flex-start' }}>
                <div
                  style={{
                    maxWidth: '85%',
                    padding: '10px 14px',
                    borderRadius: m.role === 'user' ? '16px 16px 4px 16px' : '16px 16px 16px 4px',
                    background: m.role === 'user' ? 'var(--accent)' : 'var(--bg-secondary)',
                    border: m.role === 'user' ? 'none' : '1px solid var(--border)',
                    color: m.role === 'user' ? '#fff' : 'var(--text-primary)',
                    fontSize: '0.82rem',
                    lineHeight: 1.55,
                  }}
                  dangerouslySetInnerHTML={{ __html: formatMsg(m.text) }}
                />
              </div>
            ))}
            {typing && (
              <div style={{ display: 'flex', justifyContent: 'flex-start' }}>
                <div style={{
                  padding: '12px 16px',
                  borderRadius: '16px 16px 16px 4px',
                  background: 'var(--bg-secondary)',
                  border: '1px solid var(--border)',
                  display: 'flex', gap: 4, alignItems: 'center',
                }}>
                  {[0, 1, 2].map(j => (
                    <div key={j} style={{
                      width: 7, height: 7, borderRadius: '50%', background: 'var(--text-muted)',
                      animation: `bounce-dot 1.2s ${j * 0.2}s infinite ease-in-out both`,
                    }} />
                  ))}
                </div>
              </div>
            )}
            <div ref={bottomRef} />
          </div>

          {/* Quick questions */}
          <div style={{ padding: '10px 14px 4px', borderTop: '1px solid var(--border)', background: 'var(--bg-secondary)' }}>
            <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
              {QUICK_Q.slice(0, 2).map((q, i) => (
                <button
                  key={i}
                  onClick={() => send(q)}
                  style={{
                    padding: '4px 10px', borderRadius: 100,
                    fontSize: '0.7rem', fontWeight: 500,
                    cursor: 'pointer',
                    border: '1px solid var(--border)',
                    background: 'var(--bg-card)',
                    color: 'var(--text-secondary)',
                    transition: 'all 0.15s',
                    whiteSpace: 'nowrap',
                  }}
                  onMouseEnter={e => { e.currentTarget.style.background = 'var(--accent-light)'; e.currentTarget.style.borderColor = 'var(--accent-border)'; e.currentTarget.style.color = 'var(--accent)'; }}
                  onMouseLeave={e => { e.currentTarget.style.background = 'var(--bg-card)'; e.currentTarget.style.borderColor = 'var(--border)'; e.currentTarget.style.color = 'var(--text-secondary)'; }}
                >
                  {q}
                </button>
              ))}
            </div>
          </div>

          {/* Input */}
          <div style={{
            display: 'flex', gap: 8, padding: '12px 14px',
            borderTop: '1px solid var(--border)',
            background: 'var(--bg-secondary)',
            flexShrink: 0,
          }}>
            <input
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && send()}
              placeholder="Ask about zones, costs, risks..."
              className="input"
              style={{ flex: 1, padding: '9px 13px', fontSize: '0.82rem' }}
            />
            <button
              onClick={() => send()}
              style={{
                width: 38, height: 38, borderRadius: 10,
                background: 'var(--accent)', border: 'none',
                cursor: 'pointer', color: '#fff',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                flexShrink: 0,
              }}
            >
              <svg width="16" height="16" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2.5">
                <path d="m22 2-7 20-4-9-9-4 20-7z" />
              </svg>
            </button>
          </div>
        </div>
      )}
    </>
  );
}
