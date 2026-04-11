import { useState, useEffect } from 'react'
import './App.css'
import marca from './assets/MARCA.png'

function App() {
  // Estados para armazenar a lista de personagens e os valores do formulário
  const [personagens, setPersonagens] = useState([]); // Lista de personagens carregada da API
  const [nome, setNome] = useState(''); // Valor do campo nome
  const [serie, setSerie] = useState(''); // Valor do campo série
  const [caracteristicas, setCaracteristicas] = useState(''); // Valor do campo características

  // Função para buscar a lista de personagens da API
  const fetchPersonagens = async () => {
    console.log('Buscando personagens...'); // Log para debug
    try {
      const response = await fetch('/api/personagens'); // Requisição GET para a API (via proxy do Vite)
      const data = await response.json(); // Converte a resposta para JSON
      console.log('Dados recebidos:', data); // Log dos dados
      setPersonagens(data); // Atualiza o estado com os dados recebidos
    } catch (error) {
      console.error('Erro ao buscar personagens:', error); // Log de erro
    }
  };

  // Hook useEffect para carregar os personagens ao montar o componente
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    fetchPersonagens(); // Chama a função de busca (desabilitado aviso do linter por ser necessário)
  }, []); // Array vazio significa executar apenas uma vez

  // Função para adicionar um novo personagem via formulário
  const adicionarPersonagem = async (e) => {
    e.preventDefault(); // Previne o reload da página
    console.log('Adicionando personagem:', { nome, serie, caracteristicas }); // Log dos dados a enviar
    try {
      const response = await fetch('/api/personagens', { // Requisição POST para a API
        method: 'POST',
        headers: {
          'Content-Type': 'application/json', // Indica que o corpo é JSON
        },
        body: JSON.stringify({ nome, serie, caracteristicas }), // Converte os dados para JSON
      });
      console.log('Resposta:', response); // Log da resposta
      if (response.ok) { // Se a resposta for bem-sucedida
        setNome(''); // Limpa o campo nome
        setSerie(''); // Limpa o campo série
        setCaracteristicas(''); // Limpa o campo características
        fetchPersonagens(); // Recarrega a lista de personagens
      }
    } catch (error) {
      console.error('Erro ao adicionar personagem:', error); // Log de erro
    }
  };

  // Função para deletar um personagem pelo ID
  const deletarPersonagem = async (id) => {
    console.log('Deletando personagem:', id); // Log do ID a deletar
    try {
      const response = await fetch(`/api/personagens/${id}`, { // Requisição DELETE para a API
        method: 'DELETE',
      });
      console.log('Resposta delete:', response); // Log da resposta
      if (response.ok) { // Se bem-sucedida
        fetchPersonagens(); // Recarrega a lista
      }
    } catch (error) {
      console.error('Erro ao deletar personagem:', error); // Log de erro
    }
  };

  return (
    <div id="root">
      {/* Título da aplicação com gradiente */}
      <h1>
        <img src={marca} alt="Logo" className="logo" />
        🎬 Catálogo de Personagens de Séries
      </h1>
      
      {/* Formulário para adicionar novo personagem */}
      <form onSubmit={adicionarPersonagem} className="form-personagem">
        <input
          type="text"
          placeholder="Nome do Personagem"
          value={nome}
          onChange={(e) => setNome(e.target.value)} // Atualiza o estado ao digitar
          required // Campo obrigatório
        />
        <input
          type="text"
          placeholder="Série"
          value={serie}
          onChange={(e) => setSerie(e.target.value)}
          required
        />
        <textarea
          placeholder="Características"
          value={caracteristicas}
          onChange={(e) => setCaracteristicas(e.target.value)}
          required
        ></textarea>
        <button type="submit">Adicionar Personagem</button> {/* Botão para submeter o formulário */}
      </form>

      {/* Área para exibir os personagens em lista */}
      <div className="personagens-area">
        <h2>Lista de Personagens</h2>
        <div className="cards-grid">
          {personagens.map((p) => ( // Mapeia cada personagem para um card
            <div key={p.id} className="card"> {/* Chave única para React */}
              <h3>{p.nome}</h3> {/* Nome do personagem */}
              <p><strong>Série:</strong> {p.serie}</p> {/* Série */}
              <p>{p.caracteristicas}</p> {/* Características */}
              <button onClick={() => deletarPersonagem(p.id)} className="delete-btn">Excluir</button> {/* Botão para deletar */}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default App