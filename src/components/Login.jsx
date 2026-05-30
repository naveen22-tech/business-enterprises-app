import  { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { formatDate } from '../utils/formatters';

export default function Login() {
  const [name, setName] = useState('');
  const [mobile, setMobile] = useState('');
  const [timestamp, setTimestamp] = useState(new Date());
  const [errors, setErrors] = useState({});
  const navigate = useNavigate();

  useEffect(() => {
    const clockTimer = setInterval(() => setTimestamp(new Date()), 1000);
    return () => clearInterval(clockTimer);
  }, []);

  const handleValidation = () => {
    let localErrors = {};
    const alphabetRegex = /^[A-Za-z\s]+$/;

    if (!name.trim()) {
      localErrors.name = "Name field is highly required.";
    } else if (name.trim().length < 3) {
      localErrors.name = "Name must span at least 3 characters.";
    } else if (!alphabetRegex.test(name)) {
      localErrors.name = "Name must contain only alphabets and spaces.";
    }

    if (!mobile) {
      localErrors.mobile = "Mobile sequence is required.";
    } else if (!/^\d{10}$/.test(mobile)) {
      localErrors.mobile = "Mobile formatting must contain exactly 10 digits.";
    }

    setErrors(localErrors);
    return Object.keys(localErrors).length === 0;
  };

  const executeLogin = (e) => {
    e.preventDefault();
    if (handleValidation()) {
      localStorage.setItem('username', name.trim());
      navigate('/dashboard/home');
    }
  };

  return (
    <div className="login-screen">
      <div className="login-card">
        <h2 className="login-title">Portal Gateway</h2>
        <form onSubmit={executeLogin}>
          <div className="form-group">
            <label className="form-label">Full Name</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="form-control"
              placeholder="Enter alphabets only"
            />
            {errors.name && <p className="error-text">{errors.name}</p>}
          </div>

          <div className="form-group">
            <label className="form-label">Mobile Number</label>
            <input
              type="text"
              maxLength="10"
              value={mobile}
              onChange={(e) => setMobile(e.target.value.replace(/\D/g, ''))}
              className="form-control"
              placeholder="10-digit smartphone sequence"
            />
            {errors.mobile && <p className="error-text">{errors.mobile}</p>}
          </div>

          <div className="form-group">
            <label className="form-label muted">Created Timestamp (Read-only)</label>
            <input
              type="text"
              readOnly
              value={formatDate(timestamp)}
              className="form-control"
            />
          </div>

          <button type="submit" className="btn-primary">Authenticate Gateway</button>
        </form>
      </div>
    </div>
  );
}