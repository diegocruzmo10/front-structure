export const login = async (username, password) => {
  const response = await fetch('********', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ username, password }),
  });

  if (!response.ok) {
    throw new Error('Ha ocurrido un error durante el inicio de sesión');
  }

  const data = await response.json();
  return data.token; 
};