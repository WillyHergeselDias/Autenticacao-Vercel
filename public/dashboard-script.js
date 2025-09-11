
// Função que é chamada ao carregar a página
document.addEventListener('DOMContentLoaded', async () => {
  try {
    const res = await fetch('/api/dashboard-data', {
      method: 'GET',
      headers: {
        'Authorization': localStorage.getItem('authToken') // Envia o token no cabeçalho da requisição
      }
    });

    const data = await res.json();

    if (res.ok) {
      // Exibe os dados privados do usuário
      document.getElementById('dashboardData').textContent = data.data;
    } else {
      // Caso o token seja inválido ou ausente, redireciona para a página de login
      document.getElementById('dashboardData').textContent = data.message;

      setTimeout(() => {
        window.location.href = 'index.html'; // Redireciona para a página de login
      }, 2000);
    }
  } catch (error) {
    console.error('Erro ao carregar dados do dashboard:', error);
    document.getElementById('dashboardData').textContent = 'Erro ao carregar dados.';
  }
});