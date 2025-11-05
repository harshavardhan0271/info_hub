import React, { useState, useEffect } from 'react';
import axios from 'axios';

const QuoteGenerator = () => {
  const [quote, setQuote] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchQuote = async () => {
    try {
      setLoading(true);
      setError('');
      const response = await axios.get('/api/quote');
      
      if (response.data.success) {
        setQuote(response.data.data);
      } else {
        setError('Failed to fetch quote');
      }
    } catch (err) {
      setError('Error fetching quote. Please try again.');
      console.error('Quote fetch error:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchQuote();
  }, []);

  if (loading) return <div className="loading">✨ Loading inspirational quote...</div>;
  if (error) return <div className="error">❌ {error}</div>;

  return (
    <div className="component">
      <div className="quote-card">
        <h2>💫 Motivational Quotes</h2>
        
        {quote && (
          <>
            <div className="quote-text">"{quote.text}"</div>
            <div className="quote-author">— {quote.author}</div>
          </>
        )}
        
        <button 
          onClick={fetchQuote} 
          className="new-quote-button"
          disabled={loading}
        >
          {loading ? 'Loading...' : '🎲 New Quote'}
        </button>
        
        <div style={{ marginTop: '30px', textAlign: 'center', color: '#666' }}>
          <p>💡 Need some inspiration? Get a new motivational quote!</p>
        </div>
      </div>
    </div>
  );
};

export default QuoteGenerator;