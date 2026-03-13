import { useState } from 'react';
import ModernSignIn from './pages/ModernSignIn';
import ModernDashboard from './pages/ModernDashboard';

type UserRole = 'donor' | 'ngo' | 'admin' | null;

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userRole, setUserRole] = useState<UserRole>(null);
  const [userEmail, setUserEmail] = useState('');
  const [userPhone, setUserPhone] = useState('');

  const handleLogin = (role: UserRole, email: string, phone?: string) => {
    setUserRole(role);
    setUserEmail(email);
    setUserPhone(phone || '');
    setIsLoggedIn(true);
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setUserRole(null);
    setUserEmail('');
    setUserPhone('');
  };

  return (
    <>
      {!isLoggedIn ? (
        <ModernSignIn onLogin={handleLogin} />
      ) : (
        <ModernDashboard
          role={userRole as 'donor' | 'ngo' | 'admin'}
          userEmail={userEmail}
          userPhone={userPhone}
          onLogout={handleLogout}
        />
      )}
    </>
  );
}

export default App;
