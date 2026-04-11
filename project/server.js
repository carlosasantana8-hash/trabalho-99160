import express from 'express';
const app = express();
const PORT = 3000;

// Configurações do servidor
app.set('view engine', 'ejs'); // Define o motor de template como EJS para renderizar páginas HTML
app.use(express.static('public')); // Serve arquivos estáticos da pasta 'public'
app.use(express.urlencoded({ extended: true })); // Middleware para parsing de dados de formulários URL-encoded
app.use(express.json()); // Middleware para parsing de dados JSON no corpo das requisições

// Simulação de banco de dados (Array na memória) - os dados são perdidos ao reiniciar o servidor
let personagens = [];

// Rotas da API REST para interagir com o frontend React
// GET /api/personagens: Retorna a lista de todos os personagens em formato JSON
app.get('/api/personagens', (req, res) => {
    res.json(personagens);
});

// POST /api/personagens: Adiciona um novo personagem enviado no corpo da requisição JSON
app.post('/api/personagens', (req, res) => {
    const novoChar = {
        id: Date.now(), // Gera um ID único baseado no timestamp
        nome: req.body.nome,
        serie: req.body.serie,
        caracteristicas: req.body.caracteristicas
    };
    personagens.push(novoChar); // Adiciona o personagem ao array
    res.json(novoChar); // Retorna o personagem adicionado como confirmação
});

// DELETE /api/personagens/:id: Remove o personagem com o ID especificado na URL
app.delete('/api/personagens/:id', (req, res) => {
    const id = parseInt(req.params.id); // Converte o ID da string para número
    personagens = personagens.filter(p => p.id !== id); // Filtra o array removendo o personagem
    res.json({ success: true }); // Retorna sucesso
});

// Rotas para a interface EJS (opcional, para visualização direta no backend)
app.get('/', (req, res) => {
    res.render('index', { personagens: personagens }); // Renderiza a página index.ejs com a lista de personagens
});

app.post('/adicionar', (req, res) => {
    const novoChar = {
        id: Date.now(),
        nome: req.body.nome,
        serie: req.body.serie,
        caracteristicas: req.body.caracteristicas
    };
    personagens.push(novoChar);
    res.redirect('/'); // Redireciona para a página principal após adicionar
});

app.post('/deletar/:id', (req, res) => {
    const id = parseInt(req.params.id);
    personagens = personagens.filter(p => p.id !== id);
    res.redirect('/'); // Redireciona após deletar
});

// Inicia o servidor na porta definida
app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});