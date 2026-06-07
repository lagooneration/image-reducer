import { useState } from 'react';
import { Sparkles, Key, CheckCircle, Wand2, XCircle } from 'lucide-react';

export default function PromptTab() {
  const [apiKey, setApiKey] = useState('');
  const [badPrompt, setBadPrompt] = useState('');
  const [fixedPrompt, setFixedPrompt] = useState('');
  const [isFixing, setIsFixing] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleFixPrompt = async () => {
    if (!badPrompt) return;
    if (!apiKey) {
      setErrorMsg("Please enter your Gemini API Key first.");
      return;
    }
    
    setIsFixing(true);
    setErrorMsg('');
    setFixedPrompt('');

    const systemPrompt = `You are a world-class prompt engineering expert. 
The user will provide a poorly written, vague, or simple prompt. 
Your job is to rewrite it into a highly effective, professional, and detailed prompt. 
Structure the new prompt clearly using headings like [Role], [Task], [Context], and [Format/Constraints] if applicable. 
Return ONLY the rewritten prompt, do not add any conversational filler.`;

    try {
      const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${apiKey}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [
            {
              parts: [
                { text: systemPrompt },
                { text: `Here is the bad prompt to fix:\n"${badPrompt}"` }
              ]
            }
          ]
        })
      });

      const data = await response.json();
      
      if (data.error) {
        throw new Error(data.error.message);
      }
      
      const resultText = data.candidates[0].content.parts[0].text;
      setFixedPrompt(resultText.trim());
    } catch (err) {
      console.error(err);
      setErrorMsg("Error fixing prompt. Please check your API key.");
    } finally {
      setIsFixing(false);
    }
  };

  return (
    <div className="fade-in">
      <h2 style={{ marginBottom: '1.5rem', textAlign: 'center' }}>AI Prompt Fixing Masterclass</h2>
      
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
        
        {/* Educational Content: Comparisons */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          <div style={{ background: 'rgba(255,255,255,0.03)', padding: '2rem', borderRadius: '16px' }}>
            <h3 style={{ marginBottom: '1rem', color: 'var(--primary)' }}>The Anatomy of a Perfect Prompt</h3>
            <p style={{ color: 'var(--text-muted)', marginBottom: '1rem', fontSize: '0.95rem' }}>
              A great prompt gives the AI a <strong>Role</strong>, a specific <strong>Task</strong>, background <strong>Context</strong>, and strict <strong>Constraints/Format</strong>. See the difference below.
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              {/* Example 1 */}
              <div>
                <h4 style={{ marginBottom: '0.5rem', fontSize: '0.9rem', color: 'var(--text-main)' }}>Example 1: Code Generation</h4>
                <div style={{ background: 'rgba(239, 68, 68, 0.1)', border: '1px solid rgba(239, 68, 68, 0.3)', padding: '1rem', borderRadius: '8px', marginBottom: '0.5rem' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#ef4444', marginBottom: '0.5rem', fontWeight: 'bold' }}><XCircle size={16}/> Bad Prompt</div>
                  <p style={{ fontSize: '0.9rem' }}>Write code for a login button.</p>
                </div>
                <div style={{ background: 'rgba(16, 185, 129, 0.1)', border: '1px solid rgba(16, 185, 129, 0.3)', padding: '1rem', borderRadius: '8px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#10b981', marginBottom: '0.5rem', fontWeight: 'bold' }}><CheckCircle size={16}/> Good Prompt</div>
                  <p style={{ fontSize: '0.9rem' }}><strong>[Role]</strong> Act as a senior React developer. <strong>[Task]</strong> Write code for a login button component. <strong>[Context]</strong> It needs to handle a loading state and an error state. <strong>[Format]</strong> Provide only the functional component code using TailwindCSS for styling.</p>
                </div>
              </div>

              {/* Example 2 */}
              <div>
                <h4 style={{ marginBottom: '0.5rem', fontSize: '0.9rem', color: 'var(--text-main)' }}>Example 2: Content Creation</h4>
                <div style={{ background: 'rgba(239, 68, 68, 0.1)', border: '1px solid rgba(239, 68, 68, 0.3)', padding: '1rem', borderRadius: '8px', marginBottom: '0.5rem' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#ef4444', marginBottom: '0.5rem', fontWeight: 'bold' }}><XCircle size={16}/> Bad Prompt</div>
                  <p style={{ fontSize: '0.9rem' }}>Write an email to my boss about vacation.</p>
                </div>
                <div style={{ background: 'rgba(16, 185, 129, 0.1)', border: '1px solid rgba(16, 185, 129, 0.3)', padding: '1rem', borderRadius: '8px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#10b981', marginBottom: '0.5rem', fontWeight: 'bold' }}><CheckCircle size={16}/> Good Prompt</div>
                  <p style={{ fontSize: '0.9rem' }}><strong>[Task]</strong> Write a time-off request email to my manager. <strong>[Context]</strong> I am requesting next Friday off for a family event. All my current projects are up to date. <strong>[Format]</strong> Keep the tone highly professional, polite, and under 3 sentences.</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Interactive Playground */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <div style={{ background: 'rgba(255,255,255,0.03)', padding: '1.5rem', borderRadius: '16px', flex: 1 }}>
            
            <div style={{ background: 'rgba(0,0,0,0.2)', padding: '1rem', borderRadius: '8px', marginBottom: '1.5rem' }}>
              <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem', fontSize: '0.9rem', fontWeight: 'bold' }}>
                <Key size={16} /> Gemini API Key (Required)
              </label>
              <input 
                type="password"
                value={apiKey}
                onChange={(e) => setApiKey(e.target.value)}
                placeholder="Paste your Google Gemini API Key here"
                style={{
                  width: '100%', padding: '0.8rem', background: 'rgba(255,255,255,0.05)', 
                  border: '1px solid var(--glass-border)', borderRadius: '8px', color: 'white'
                }}
              />
              <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '0.5rem' }}>
                Your key is never saved. It is only used locally to power the AI.
              </p>
            </div>

            <h3 style={{ marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Wand2 size={20} /> Interactive Playground
            </h3>
            
            <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-muted)', fontSize: '0.9rem' }}>
              Enter a "bad" or simple prompt:
            </label>
            <textarea 
              value={badPrompt}
              onChange={(e) => setBadPrompt(e.target.value)}
              placeholder="e.g. Write code for a button"
              style={{
                width: '100%', height: '100px', background: 'rgba(0,0,0,0.3)',
                border: '1px solid var(--glass-border)', borderRadius: '8px',
                color: 'white', padding: '1rem', fontFamily: 'inherit', resize: 'none', marginBottom: '1rem'
              }}
            />
            
            {errorMsg && (
              <div style={{ color: '#ef4444', fontSize: '0.9rem', marginBottom: '1rem', padding: '0.5rem', background: 'rgba(239, 68, 68, 0.1)', borderRadius: '6px' }}>
                {errorMsg}
              </div>
            )}

            <button 
              className={`btn primary-btn ${isFixing ? 'animate-pulse' : ''}`}
              onClick={handleFixPrompt}
              disabled={!badPrompt || isFixing}
              style={{ width: '100%' }}
            >
              <Sparkles size={18} /> {isFixing ? 'AI is Rewriting...' : 'Fix My Prompt with AI'}
            </button>

            {fixedPrompt && (
              <div className="fade-in" style={{ marginTop: '1.5rem' }}>
                <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--success)', fontWeight: 'bold' }}>
                  Supercharged Prompt:
                </label>
                <div style={{
                  background: 'rgba(16, 185, 129, 0.1)', border: '1px solid rgba(16, 185, 129, 0.3)',
                  borderRadius: '8px', padding: '1rem', fontSize: '0.95rem', whiteSpace: 'pre-wrap', lineHeight: '1.5'
                }}>
                  {fixedPrompt}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
