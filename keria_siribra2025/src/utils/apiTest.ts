import api from '@/lib/api';

// Test de connectivité avec le backend Django
export const testBackendConnectivity = async () => {
  try {
    console.log('🔍 Test de connectivité avec le backend Django...');
    
    // Test 1: Endpoint racine
    console.log('📡 Test endpoint racine...');
    const rootResponse = await api.get('/');
    console.log('✅ Endpoint racine accessible:', rootResponse.data);
    
    // Test 2: Endpoints d'authentification
    console.log('🔐 Test endpoints d\'authentification...');
    
    // Test /auth/login/
    try {
      const loginResponse = await api.get('/auth/login/');
      console.log('✅ /auth/login/ accessible:', loginResponse.status);
    } catch (error: any) {
      console.log('❌ /auth/login/ erreur:', error.response?.status, error.response?.data);
    }
    
    // Test /auth/register/
    try {
      const registerResponse = await api.get('/auth/register/');
      console.log('✅ /auth/register/ accessible:', registerResponse.status);
    } catch (error: any) {
      console.log('❌ /auth/register/ erreur:', error.response?.status, error.response?.data);
    }
    
    // Test 3: Endpoints de contenu
    console.log('📚 Test endpoints de contenu...');
    
    // Test /lessons/
    try {
      const lessonsResponse = await api.get('/lessons/');
      console.log('✅ /lessons/ accessible:', lessonsResponse.status);
    } catch (error: any) {
      console.log('❌ /lessons/ erreur:', error.response?.status, error.response?.data);
    }
    
    // Test /games/
    try {
      const gamesResponse = await api.get('/games/');
      console.log('✅ /games/ accessible:', gamesResponse.status);
    } catch (error: any) {
      console.log('❌ /games/ erreur:', error.response?.status, error.response?.data);
    }
    
    // Test 4: Endpoints utilisateur
    console.log('👤 Test endpoints utilisateur...');
    
    try {
      const userResponse = await api.get('/users/');
      console.log('✅ /users/ accessible:', userResponse.status);
    } catch (error: any) {
      console.log('❌ /users/ erreur:', error.response?.status, error.response?.data);
    }
    
    return true;
    
  } catch (error: any) {
    console.error('❌ Erreur de connectivité:', error.message);
    if (error.response) {
      console.error('Status:', error.response.status);
      console.error('Data:', error.response.data);
    }
    return false;
  }
};

// Test des endpoints spécifiques
export const testSpecificEndpoints = async () => {
  const endpoints = [
    '/auth/',
    '/auth/login/',
    '/auth/register/',
    '/auth/logout/',
    '/auth/me/',
    '/lessons/',
    '/games/',
    '/quizzes/',
    '/users/',
    '/users/profile/',
    '/users/statistics/',
    '/users/achievements/'
  ];
  
  console.log('🔍 Test de tous les endpoints...');
  
  for (const endpoint of endpoints) {
    try {
      const response = await api.get(endpoint);
      console.log(`✅ ${endpoint}: ${response.status}`);
    } catch (error: any) {
      const status = error.response?.status || 'NO_RESPONSE';
      const method = error.config?.method || 'GET';
      console.log(`❌ ${method} ${endpoint}: ${status}`);
    }
  }
};

// Test de l'authentification avec des données d'exemple
export const testAuthEndpoints = async () => {
  console.log('🔐 Test des endpoints d\'authentification avec données...');
  
  const testLoginData = {
    email: 'test@example.com',
    password: 'testpassword123'
  };
  
  const testRegisterData = {
    email: 'test@example.com',
    password: 'testpassword123',
    password_confirm: 'testpassword123',
    first_name: 'Test',
    last_name: 'User'
  };
  
  try {
    // Test POST /auth/login/
    console.log('📤 Test POST /auth/login/...');
    const loginResponse = await api.post('/auth/login/', testLoginData);
    console.log('✅ Login réussi:', loginResponse.status);
  } catch (error: any) {
    console.log('❌ Login échoué:', error.response?.status, error.response?.data);
  }
  
  try {
    // Test POST /auth/register/
    console.log('📤 Test POST /auth/register/...');
    const registerResponse = await api.post('/auth/register/', testRegisterData);
    console.log('✅ Register réussi:', registerResponse.status);
  } catch (error: any) {
    console.log('❌ Register échoué:', error.response?.status, error.response?.data);
  }
};
