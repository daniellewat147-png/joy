// Mock Service Worker for demo purposes
// This allows the login to work without a real backend

const MOCK_USER = {
  id: '1',
  email: 'admin@encryptille.com',
  password: 'Admin@123456',
  firstName: 'System',
  lastName: 'Administrator',
  role: 'SCHOOL_ADMIN',
  schoolId: '1',
  isActive: true,
  emailVerified: true,
  twoFactorEnabled: false
};

const MOCK_SCHOOL = {
  id: '1',
  name: 'ENCRYPTILLE Demo School',
  code: 'DEMO-SCH-001',
  subdomain: 'demo',
  address: 'Yaoundé, Cameroon',
  phone: '+237 123 456 789',
  email: 'info@demo-school.com',
  themeColor: '#2563eb'
};

// Store mock data in localStorage
if (typeof window !== 'undefined') {
  window.addEventListener('load', () => {
    // Check if already logged in
    const token = localStorage.getItem('accessToken');
    if (!token) {
      console.log('[Mock] Ready for login');
    }
  });
}

// Export for use in the app
if (typeof window !== 'undefined') {
  window.MOCK_AUTH = {
    login: (email, password) => {
      if (email === MOCK_USER.email && password === MOCK_USER.password) {
        const token = 'mock-jwt-token-' + Date.now();
        const refreshToken = 'mock-refresh-token-' + Date.now();
        return {
          success: true,
          accessToken: token,
          refreshToken: refreshToken,
          user: {
            ...MOCK_USER,
            password: undefined,
            school: MOCK_SCHOOL
          }
        };
      }
      return { success: false, error: 'Invalid credentials' };
    },
    verifyToken: (token) => {
      if (token && token.startsWith('mock-jwt-token')) {
        return {
          success: true,
          user: {
            ...MOCK_USER,
            password: undefined,
            school: MOCK_SCHOOL
          }
        };
      }
      return { success: false };
    }
  };
}