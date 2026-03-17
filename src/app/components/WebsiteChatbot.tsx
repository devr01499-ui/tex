import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const websiteSections = [
  { name: 'Features', keywords: ['feature', 'automation', 'analytics'], path: '#features' },
  { name: 'Pricing', keywords: ['price', 'cost', 'plan'], path: '#pricing' },
  { name: 'Contact', keywords: ['contact', 'support', 'help'], path: '/contact' },
  { name: 'About', keywords: ['about', 'company', 'team'], path: '/about' },
  { name: 'Demos', keywords: ['demo', 'walkthrough', 'video'], path: '/demos' },
  { name: 'Templates', keywords: ['template', 'workflow', 'example'], path: '/templates' },
  { name: 'Products', keywords: ['product', 'trial', 'start'], path: '/products' },
];

function findSection(query) {
  const lower = query.toLowerCase();
  for (const section of websiteSections) {
    if (section.keywords.some(k => lower.includes(k)) || lower.includes(section.name.toLowerCase())) {
      return section;
    }
  }
  return null;
}

export function WebsiteChatbot() {
  const [messages, setMessages] = useState([
    { sender: 'bot', text: 'Hi! Ask me anything about the website or type a section name.' },
  ]);
  const [input, setInput] = useState('');
  const navigate = useNavigate();

  const handleSend = () => {
    if (!input.trim()) return;
    const userMsg = { sender: 'user', text: input };
    const section = findSection(input);
    let botMsg;
    if (section) {
      botMsg = { sender: 'bot', text: `Redirecting you to the ${section.name} section...` };
      setMessages(msgs => [...msgs, userMsg, botMsg]);
      setTimeout(() => navigate(section.path), 1200);
    } else {
      // Simple RAG-like: match FAQ or fallback
      let answer = null;
      if (input.toLowerCase().includes('ai')) answer = 'Our platform uses advanced AI to automate business workflows.';
      if (input.toLowerCase().includes('support')) answer = 'We offer 24/7 global support. Visit the Contact page for more.';
      if (input.toLowerCase().includes('trial')) answer = 'Yes, we offer a free trial. Check the Products page to get started!';
      botMsg = { sender: 'bot', text: answer || "Sorry, I couldn't find an answer. Try asking about features, pricing, or support." };
      setMessages(msgs => [...msgs, userMsg, botMsg]);
    }
    setInput('');
  };

  return (
    <div style={{ position: 'fixed', bottom: 24, right: 24, width: 340, zIndex: 1000, background: 'white', borderRadius: 16, boxShadow: '0 4px 32px #0002', padding: 16 }}>
      <div style={{ maxHeight: 260, overflowY: 'auto', marginBottom: 8 }}>
        {messages.map((msg, i) => (
          <div key={i} style={{ textAlign: msg.sender === 'bot' ? 'left' : 'right', margin: '8px 0' }}>
            <span style={{ background: msg.sender === 'bot' ? '#f3f4f6' : '#dbeafe', padding: '8px 12px', borderRadius: 12, display: 'inline-block' }}>{msg.text}</span>
          </div>
        ))}
      </div>
      <div style={{ display: 'flex', gap: 8 }}>
        <input
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && handleSend()}
          placeholder="Ask about features, pricing, etc."
          style={{ flex: 1, border: '1px solid #e5e7eb', borderRadius: 8, padding: 8 }}
        />
        <button onClick={handleSend} style={{ background: '#f59e42', color: 'white', border: 'none', borderRadius: 8, padding: '8px 16px', fontWeight: 600 }}>
          Send
        </button>
      </div>
    </div>
  );
}
