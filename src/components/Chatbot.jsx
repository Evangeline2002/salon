import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const Chatbot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { role: 'bot', text: 'Hello! I am your Veloura salon assistant. How can I help you today?' }
  ]);
  const [input, setInput] = useState('');
  const scrollRef = useRef(null);

  const services = ["Haircut", "Beard trim", "Facial", "Hair coloring"];

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = () => {
    if (!input.trim()) return;

    const userMessage = { role: 'user', text: input };
    setMessages(prev => [...prev, userMessage]);
    setInput('');

    // Simulate Bot Response based on instructions
    setTimeout(() => {
      let botText = "";
      const lowerInput = input.toLowerCase();

      if (lowerInput.includes('service') || lowerInput.includes('what do you do')) {
        botText = `We offer: ${services.join(', ')}. `;
      } else if (lowerInput.includes('price') || lowerInput.includes('cost')) {
        botText = "Our premium services start from $30. ";
      } else {
        botText = "I can definitely help you with that. ";
      }

      botText += "What time would you like to book?";
      
      setMessages(prev => [...prev, { role: 'bot', text: botText }]);
    }, 1000);
  };

  return (
    <div style={{ position: 'fixed', bottom: '30px', right: '30px', zIndex: 2000 }}>
      {/* Floating Button */}
      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={() => setIsOpen(!isOpen)}
        style={{
          width: '60px',
          height: '60px',
          borderRadius: '50%',
          background: '#FF8C00', // Using the orange primary color
          color: 'white',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          boxShadow: '0 10px 25px rgba(255, 140, 0, 0.4)',
          cursor: 'pointer',
          border: 'none'
        }}
      >
        {isOpen ? <i className="fas fa-times fs-4"></i> : <i className="fas fa-comment-dots fs-4"></i>}
      </motion.button>

      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            style={{
              position: 'absolute',
              bottom: '80px',
              right: 0,
              width: '350px',
              height: '500px',
              background: '#1a1a1a',
              borderRadius: '20px',
              border: '1px solid rgba(255,255,255,0.1)',
              boxShadow: '0 20px 40px rgba(0,0,0,0.4)',
              display: 'flex',
              flexDirection: 'column',
              overflow: 'hidden'
            }}
          >
            {/* Header */}
            <div style={{
              padding: '1.5rem',
              background: '#FF8C00',
              color: 'white',
              display: 'flex',
              alignItems: 'center',
              gap: '1rem'
            }}>
              <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: 'rgba(255,255,255,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <i className="fas fa-robot"></i>
              </div>
              <div>
                <div style={{ fontWeight: '600' }}>Veloura Assistant</div>
                <div style={{ fontSize: '0.7rem', opacity: 0.8 }}>Online • Usually responds instantly</div>
              </div>
            </div>

            {/* Messages */}
            <div 
              ref={scrollRef}
              style={{
                flex: 1,
                padding: '1.5rem',
                overflowY: 'auto',
                display: 'flex',
                flexDirection: 'column',
                gap: '1rem'
              }}
            >
              {messages.map((msg, i) => (
                <div key={i} style={{
                  alignSelf: msg.role === 'user' ? 'flex-end' : 'flex-start',
                  maxWidth: '80%',
                  padding: '0.8rem 1rem',
                  borderRadius: msg.role === 'user' ? '15px 15px 0 15px' : '15px 15px 15px 0',
                  background: msg.role === 'user' ? '#FF8C00' : 'rgba(255,255,255,0.05)',
                  color: 'white',
                  fontSize: '0.9rem',
                  lineHeight: '1.4'
                }}>
                  {msg.text}
                </div>
              ))}
            </div>

            {/* Input */}
            <div style={{ padding: '1rem', borderTop: '1px solid rgba(255,255,255,0.05)', display: 'flex', gap: '0.5rem' }}>
              <input 
                type="text" 
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                placeholder="Type a message..."
                style={{
                  flex: 1,
                  background: 'rgba(255,255,255,0.05)',
                  border: 'none',
                  padding: '0.8rem 1rem',
                  borderRadius: '10px',
                  color: 'white',
                  outline: 'none'
                }}
              />
              <button 
                onClick={handleSend}
                style={{
                  width: '45px',
                  height: '45px',
                  borderRadius: '10px',
                  background: '#FF8C00',
                  color: 'white',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  border: 'none',
                  cursor: 'pointer'
                }}
              >
                <i className="fas fa-paper-plane"></i>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Chatbot;
