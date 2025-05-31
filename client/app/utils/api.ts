export const api = async (url: string, options: RequestInit = {}) => {
  const accessToken = localStorage.getItem('authToken');
  
  // Configuración inicial
  const init: RequestInit = {
    ...options,
    headers: {
      ...options.headers,
      'Authorization': `Bearer ${accessToken}`
    },
    credentials: 'include' // ¡IMPORTANTE!
  };
  
  let response = await fetch(url, init);
  
  // Manejar token expirado
  if (response.status === 401) {
    try {
      // Renovar token
      const refreshResponse = await fetch('http://server:4000/api/auth/refresh', {
        credentials: 'include'
      });
      
      if (refreshResponse.ok) {
        const { access_token } = await refreshResponse.json();
        localStorage.setItem('authToken', access_token);
        
        // Reintentar con nuevo token
        response = await fetch(url, {
          ...init,
          headers: {
            ...init.headers,
            'Authorization': `Bearer ${access_token}`
          }
        });
      } else {
        // Forzar nuevo login
        localStorage.removeItem('authToken');
        window.location.href = '/';
      }
    } catch (error) {
      console.error('Error renovando token:', error);
      localStorage.removeItem('authToken');
      window.location.href = '/';
    }
  }
  
  return response;
};