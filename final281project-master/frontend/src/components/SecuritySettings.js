import React, { useState } from 'react';
import  '../styles/securitysettings.css';

const SecuritySettings = () => {
  const [twoFactor, setTwoFactor] = useState(false);

  const handleToggle = () => setTwoFactor(!twoFactor);

  return (
    <div className="preferences-container">
      <h2>Security Preferences</h2>
      <div>
        <label>Two-Factor Authentication</label>
        <input type="checkbox" checked={twoFactor} onChange={handleToggle} />
      </div>
    </div>
  );
};

export default SecuritySettings;
