import './AuthContainer.css';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { loginUser, registerUser } from '../services/AuthServices';

const AuthContainer = ({ onAuthSuccess }) => {
  const navigate = useNavigate();
  const [activeView, setActiveView] = useState('login');
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [registerName, setRegisterName] = useState('');
  const [registerEmail, setRegisterEmail] = useState('');
  const [registerPassword, setRegisterPassword] = useState('');
  const [authMessage, setAuthMessage] = useState('');

  const handleSuccess = (data, successText) => {
    localStorage.setItem('authToken', data.token);
    localStorage.setItem('authUser', JSON.stringify(data.user));
    if (onAuthSuccess) onAuthSuccess(data.token);
    setAuthMessage(successText);
    navigate('/');
  };

  const handleLogin = async (event) => {
    event.preventDefault();
    setAuthMessage('');
    try {
      const data = await loginUser({ email: loginEmail, password: loginPassword });
      handleSuccess(data, 'Login successful');
    } catch (err) {
      setAuthMessage(err.message);
    }
  };

  const handleRegister = async (event) => {
    event.preventDefault();
    setAuthMessage('');
    try {
      const data = await registerUser({
        name: registerName,
        email: registerEmail,
        password: registerPassword
      });
      handleSuccess(data, 'Registration successful');
    } catch (err) {
      setAuthMessage(err.message);
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-wrapper">
        <section className="auth-card">
          {activeView === 'login' ? (
            <>
              <h2>Login</h2>
              <form onSubmit={handleLogin}>
                <div className="auth-form-group">
                  <label htmlFor="login-email">Email</label>
                  <input
                    id="login-email"
                    type="email"
                    placeholder="you@example.com"
                    value={loginEmail}
                    onChange={(event) => setLoginEmail(event.target.value)}
                    required
                  />
                </div>
                <div className="auth-form-group">
                  <label htmlFor="login-password">Password</label>
                  <input
                    id="login-password"
                    type="password"
                    placeholder="Enter password"
                    value={loginPassword}
                    onChange={(event) => setLoginPassword(event.target.value)}
                    required
                  />
                </div>
                <button type="submit" className="auth-submit-btn">Login</button>
                <p className="auth-note">Already registered? Login to continue.</p>
              </form>
              <button type="button" className="auth-switch-btn" onClick={() => setActiveView('register')}>
                First time user? Register here
              </button>
            </>
          ) : (
            <>
              <h2>Register</h2>
              <form onSubmit={handleRegister}>
                <div className="auth-form-group">
                  <label htmlFor="register-name">Full Name</label>
                  <input
                    id="register-name"
                    type="text"
                    placeholder="Your name"
                    value={registerName}
                    onChange={(event) => setRegisterName(event.target.value)}
                    required
                  />
                </div>
                <div className="auth-form-group">
                  <label htmlFor="register-email">Email</label>
                  <input
                    id="register-email"
                    type="email"
                    placeholder="you@example.com"
                    value={registerEmail}
                    onChange={(event) => setRegisterEmail(event.target.value)}
                    required
                  />
                </div>
                <div className="auth-form-group">
                  <label htmlFor="register-password">Password</label>
                  <input
                    id="register-password"
                    type="password"
                    placeholder="Create password"
                    value={registerPassword}
                    onChange={(event) => setRegisterPassword(event.target.value)}
                    required
                  />
                </div>
                <button type="submit" className="auth-submit-btn">Register</button>
                <p className="auth-note">Register if this is your first login.</p>
              </form>
              <button type="button" className="auth-switch-btn" onClick={() => setActiveView('login')}>
                Already have an account? Back to login
              </button>
            </>
          )}
        </section>
      </div>
      {authMessage ? <p className="auth-global-message">{authMessage}</p> : null}
    </div>
  );
};

export default AuthContainer;
