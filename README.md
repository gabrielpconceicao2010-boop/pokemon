# 📦 Digital Express - Sistema de Estoque

Sistema de gerenciamento de inventário desenvolvido com JavaScript e Supabase REST API.  
Permite cadastrar produtos, atualizar estoque, simular vendas, remover itens e calcular o valor total do inventário.


## 🚀 Funcionalidades

- Cadastro de produtos (POST)
- Listagem de inventário (GET)
- Atualização de quantidade (PATCH)
- Remoção de produtos (DELETE)
- Simulação de venda automática
- Identificação de estoque baixo
- Cálculo de patrimônio total do estoque
- Evita duplicação de produtos


## 🧱 Estrutura do Banco (Supabase)

Tabela: `produtos`

| Campo       | Tipo     | Descrição                |
|------------|----------|--------------------------|
| id         | uuid     | Identificador único      |
| nome       | text     | Nome do produto          |
| categoria  | text     | Categoria                |
| quantidade | integer  | Quantidade em estoque    |
| preco      | numeric  | Preço do produto         |


## 🔗 Integração com Supabase

O sistema utiliza a REST API do Supabase:

- `GET /produtos` → Listar produtos
- `POST /produtos` → Criar produto
- `PATCH /produtos?id=eq.{id}` → Atualizar estoque
- `DELETE /produtos?id=eq.{id}` → Remover produto

Filtros usados:
- `?quantidade=lt.5` → produtos com estoque baixo
- `?nome=ilike.*Mouse*` → busca de produto por nome

## ⚙️ Como executar

1. Configure seu projeto Supabase
2. Substitua `API_URL` e `HEADERS` no código
3. Execute o script com Node.js ou navegador
