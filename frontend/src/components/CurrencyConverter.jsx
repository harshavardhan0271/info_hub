import React, { useState } from 'react';
import axios from 'axios';

const CurrencyConverter = () => {
  const [amount, setAmount] = useState(100);
  const [fromCurrency, setFromCurrency] = useState('INR');
  const [toCurrency, setToCurrency] = useState('USD');
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const convertCurrency = async (e) => {
    e.preventDefault();
    
    if (amount <= 0) {
      setError('Please enter a valid amount');
      return;
    }

    try {
      setLoading(true);
      setError('');
      const response = await axios.get('/api/convert', {
        params: {
          amount,
          from: fromCurrency,
          to: toCurrency
        }
      });

      if (response.data.success) {
        setResult(response.data.data);
      } else {
        setError('Conversion failed');
      }
    } catch (err) {
      setError('Error converting currency. Please try again.');
      console.error('Conversion error:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="component">
      <div className="converter-card">
        <h2>💱 Currency Converter</h2>
        
        <form onSubmit={convertCurrency} className="converter-form">
          <div className="form-group">
            <label>Amount</label>
            <input
              type="number"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              min="0"
              step="0.01"
              required
            />
          </div>
          
          <div className="form-group">
            <label>From</label>
            <select 
              value={fromCurrency} 
              onChange={(e) => setFromCurrency(e.target.value)}
            >
              <option value="INR">Indian Rupee (INR)</option>
              <option value="USD">US Dollar (USD)</option>
              <option value="EUR">Euro (EUR)</option>
            </select>
          </div>
          
          <div className="form-group">
            <label>To</label>
            <select 
              value={toCurrency} 
              onChange={(e) => setToCurrency(e.target.value)}
            >
              <option value="USD">US Dollar (USD)</option>
              <option value="EUR">Euro (EUR)</option>
              <option value="INR">Indian Rupee (INR)</option>
            </select>
          </div>
          
          <button type="submit" className="convert-button" disabled={loading}>
            {loading ? 'Converting...' : 'Convert'}
          </button>
        </form>

        {error && <div className="error">❌ {error}</div>}

        {result && !loading && (
          <div className="conversion-result">
            <h3>💰 Conversion Result</h3>
            <p>
              {result.amount} {result.from} = {' '}
              <strong>{result.convertedAmount} {result.to}</strong>
            </p>
            <p>Exchange Rate: 1 {result.from} = {result.rate} {result.to}</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default CurrencyConverter;