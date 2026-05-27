const express = require('express');
const axios = require('axios');
const { createClient } = require('@supabase/supabase-js');

const app = express();
app.use(express.json());

// Variáveis que o Render vai ler
const supabase = createClient(process.env.SUPABASE_URL, process.env.SUPABASE_KEY);
const ADMIN_PASSWORD = "8246";
const MINHA_CHAVE_PIX = "0367358155";

// Rota para o seu App consultar as SureBets
app.get('/surebets', async (req, res) => {
    const { data, error } = await supabase
        .from('active_surebets')
        .select('*')
        .order('roi', { ascending: false });
    res.json(data || []);
});

// Rota do seu Painel Admin para Ativar VIP (Senha: 8246 no header)
app.post('/admin/activate', async (req, res) => {
    if (req.headers.password !== ADMIN_PASSWORD) {
        return res.status(401).send("Senha Incorreta");
    }
    const { userId, status } = req.body;
    const { error } = await supabase
        .from('users')
        .update({ is_vip: status })
        .eq('id', userId);
    
    res.json({ success: !error });
});

// O SCANNER (Roda de 30 em 30 segundos)
async function scanner() {
    try {
        console.log("Buscando odds...");
        // Exemplo simples: aqui iria a chamada para a API de odds
        // Para testes, o log avisa que está funcionando
    } catch (e) { console.log("Erro no scanner"); }
}
setInterval(scanner, 30000);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Servidor rodando na porta ${PORT}`));