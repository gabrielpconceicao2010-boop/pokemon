const API_URL = 'https://vgitedcufqoolfmljvdo.supabase.co/rest/v1/produtos';

const HEADERS = {
  'apikey': 'sb_publishable_OIw473QVgzDf4UUUjoiy9w_oMOShc5g',
  'Authorization': 'Bearer sb_publishable_OIw473QVgzDf4UUUjoiy9w_oMOShc5g',
  'Content-Type': 'application/json',
  'Prefer': 'return=representation'
};

const EstoqueAPI = {

  async cadastrarProduto(nome, categoria, quantidade, preco) {
    try {
      if (preco <= 0) {
        console.error(" Preço inválido!");
        return;
      }

      const check = await fetch(
        `${API_URL}?nome=eq.${encodeURIComponent(nome)}`,
        { headers: HEADERS }
      );

      const existente = await check.json();

      if (existente.length > 0) {
        return;
      }

      const response = await fetch(API_URL, {
        method: 'POST',
        headers: HEADERS,
        body: JSON.stringify({ nome, categoria, quantidade, preco })
      });

      return await response.json();

    } catch (e) {
      console.error("Erro ao cadastrar:", e);
    }
  },

  async listarInventario() {
    try {
      const response = await fetch(API_URL, { headers: HEADERS });
      return await response.json();
    } catch (e) {
      console.error("Erro ao listar:", e);
      return [];
    }
  },

  async atualizarQuantidade(id, novaQuantidade) {
    const response = await fetch(`${API_URL}?id=eq.${id}`, {
      method: 'PATCH',
      headers: HEADERS,
      body: JSON.stringify({ quantidade: novaQuantidade })
    });

    return await response.json();
  },

  async removerProduto(id) {
    await fetch(`${API_URL}?id=eq.${id}`, {
      method: 'DELETE',
      headers: HEADERS
    });

    console.log(` Item ID ${id} removido.`);
  },

  async estoqueBaixo() {
    const response = await fetch(`${API_URL}?quantidade=lt.5`, {
      headers: HEADERS
    });

    const dados = await response.json();
    console.log(" Produtos com estoque baixo:");
    console.table(dados);
  },

  async calcularPatrimonio() {
    const produtos = await this.listarInventario();

    const total = produtos.reduce((soma, p) => {
      return soma + (p.quantidade * p.preco);
    }, 0);

    console.log(" Patrimônio total do estoque: R$", total);
  }
};

async function simularVendaMouse() {
  console.log(" Simulando venda do produto 'Mouse'...");

  try {
    const response = await fetch(
      `${API_URL}?nome=ilike.*Mouse*`,
      { headers: HEADERS }
    );

    const produtos = await response.json();

    if (!produtos.length) {
      console.log(" Produto 'Mouse' não encontrado.");
      return;
    }

    const produto = produtos[0];
    const { id, quantidade } = produto;

    console.log(" Produto encontrado:", produto);

    if (quantidade <= 0) {
      console.log(" Sem estoque!");
      return;
    }

    const novaQuantidade = quantidade - 1;

    await EstoqueAPI.atualizarQuantidade(id, novaQuantidade);

    console.log(` Venda realizada! Novo estoque: ${novaQuantidade}`);

  } catch (erro) {
    console.error("Erro na simulação de venda:", erro);
  }
}

async function rodarSistema() {
  console.log(" Processando dados no Supabase...");

  await EstoqueAPI.cadastrarProduto('Mouse Gamer RGB', 'Periféricos', 50, 250.00);
  await EstoqueAPI.cadastrarProduto('Teclado Mecânico', 'Periféricos', 30, 380.00);
  await EstoqueAPI.cadastrarProduto('Monitor 24"', 'Monitores', 15, 1100.00);
  await EstoqueAPI.cadastrarProduto('Headset HyperX', 'Áudio', 3, 450.00);

  const inventario = await EstoqueAPI.listarInventario();

  console.log(" INVENTÁRIO INICIAL:");
  console.table(inventario);

  await simularVendaMouse();

  const inventarioAtualizado = await EstoqueAPI.listarInventario();

  console.log(" INVENTÁRIO APÓS VENDA:");
  console.table(inventarioAtualizado);

  await EstoqueAPI.estoqueBaixo();
  await EstoqueAPI.calcularPatrimonio();

  await EstoqueAPI.cadastrarProduto('Notebook Gamer', 'Computadores', 10, 3500.00);
  await EstoqueAPI.cadastrarProduto('Cadeira Gamer', 'Móveis', 20, 800.00);

  const inventarioNovos = await EstoqueAPI.listarInventario();
  console.log(" INVENTÁRIO COM NOVOS PRODUTOS:");
  console.table(inventarioNovos);


  const cadeira = inventarioNovos.find(p => p.nome === 'Cadeira Gamer');

  if (cadeira) {
    await EstoqueAPI.removerProduto(cadeira.id);
    console.log(" Cadeira Gamer removida.");
  }

  const inventarioFinal = await EstoqueAPI.listarInventario();
  console.log(" INVENTÁRIO FINAL:");
  console.table(inventarioFinal);
}

rodarSistema();