const API_BASE = "http://localhost:8080";

let entidadeAtual = "alunos";

const CONFIG = {
  alunos: {
    nomeExibicao: "Aluno",
    rota: "alunos",
    buscaNomeHabilitada: true,
    campos: [
      { id: "nome", label: "Nome", tipo: "text" },
      { id: "nomeResponsavel", label: "Responsável", tipo: "text" },
      { id: "cpf", label: "CPF", tipo: "text" },
      { id: "dataNascimento", label: "Data de Nascimento", tipo: "date" },
      { id: "telefone", label: "Telefone", tipo: "text" },
      { id: "email", label: "E-mail", tipo: "email" },
      { id: "endereco", label: "Endereço", tipo: "text" },
      { id: "bairro", label: "Bairro", tipo: "text" },
      { id: "cidade", label: "Cidade", tipo: "text" },
      { id: "etnia", label: "Etnia", tipo: "text" },
      { id: "escolaridade", label: "Escolaridade", tipo: "text" },
      { id: "renda", label: "Renda", tipo: "number", step: "0.01" },
      { id: "estudaAtualmente", label: "Estuda atualmente", tipo: "checkbox" },
      { id: "trabalhaAtualmente", label: "Trabalha atualmente", tipo: "checkbox" },
      { id: "recebeBeneficio", label: "Recebe benefício", tipo: "checkbox" },
      { id: "experiencia", label: "Experiência", tipo: "text" },
      { id: "motivoCurso", label: "Motivo do curso", tipo: "text" },
      { id: "idCurso", label: "ID do Curso", tipo: "number" },
      { id: "sugestoes", label: "Sugestões", tipo: "text" },
      { id: "observacoes", label: "Observações", tipo: "text" }
    ]
  },

  cursos: {
    nomeExibicao: "Curso",
    rota: "cursos",
    buscaNomeHabilitada: true,
    campos: [
      { id: "nomeCurso", label: "Nome do Curso", tipo: "text" },
      { id: "cargaHoraria", label: "Carga Horária", tipo: "number" },
      { id: "dataInicio", label: "Data Início", tipo: "date" },
      { id: "dataFim", label: "Data Fim", tipo: "date" },
      { id: "turno", label: "Turno", tipo: "text" },
      { id: "descricao", label: "Descrição", tipo: "text" },
      { id: "valor", label: "Valor", tipo: "number", step: "0.01" },
      { id: "vagas", label: "Vagas", tipo: "number" },
      { id: "status", label: "Status", tipo: "text" },
      { id: "idProfessor", label: "ID do Professor", tipo: "number" }
    ]
  },

  professores: {
    nomeExibicao: "Professor",
    rota: "professores",
    buscaNomeHabilitada: true,
    campos: [
      { id: "nome", label: "Nome", tipo: "text" },
      { id: "telefone", label: "Telefone", tipo: "text" },
      { id: "email", label: "E-mail", tipo: "email" },
      { id: "especialidade", label: "Especialidade", tipo: "text" },
      { id: "dataContratacao", label: "Data de Contratação", tipo: "date" },
      { id: "status", label: "Status", tipo: "text" }
    ]
  },

  apoiadores: {
    nomeExibicao: "Apoiador",
    rota: "apoiadores",
    buscaNomeHabilitada: true,
    campos: [
      { id: "nome", label: "Nome", tipo: "text" },
      { id: "contato", label: "Contato", tipo: "text" },
      { id: "tipoApoiador", label: "Tipo de Apoiador", tipo: "text" },
      { id: "cpfCnpj", label: "CPF/CNPJ", tipo: "text" },
      { id: "telefone", label: "Telefone", tipo: "text" },
      { id: "email", label: "E-mail", tipo: "email" },
      { id: "endereco", label: "Endereço", tipo: "text" },
      { id: "cidade", label: "Cidade", tipo: "text" },
      { id: "tipoApoio", label: "Tipo de Apoio", tipo: "text" },
      { id: "descricaoApoio", label: "Descrição do Apoio", tipo: "text" },
      { id: "dataInicio", label: "Data Início", tipo: "date" },
      { id: "dataFim", label: "Data Fim", tipo: "date" },
      { id: "status", label: "Status", tipo: "text" }
    ]
  }
};

function getConfigAtual() {
  return CONFIG[entidadeAtual];
}

function mostrarMensagem(texto, tipo = "neutra") {
  const mensagem = document.getElementById("mensagem");
  if (!mensagem) return;
  mensagem.textContent = texto;
  mensagem.className = `mensagem ${tipo}`;
}

function mostrarResultado(dados) {
  const resultado = document.getElementById("resultado");
  if (!resultado) return;
  resultado.textContent = JSON.stringify(dados, null, 2);
}

function mostrarErro(texto) {
  console.error(texto);
  mostrarMensagem(texto, "erro");
  mostrarResultado({ erro: texto });
}

function limparTabela() {
  const wrapper = document.getElementById("tabelaWrapper");
  if (wrapper) {
    wrapper.innerHTML = '<p class="sem-dados">Nenhum dado carregado.</p>';
  }
}

function limparResultado() {
  const resultado = document.getElementById("resultado");
  if (resultado) {
    resultado.textContent = "Nenhum dado carregado.";
  }
}

function atualizarEstadoBotoesEntidade() {
  document.querySelectorAll(".option-btn").forEach((botao) => {
    botao.classList.toggle("active", botao.dataset.entidade === entidadeAtual);
  });
}

function atualizarAvisoBuscaNome() {
  const config = getConfigAtual();
  const aviso = document.getElementById("avisoBuscaNome");
  const campoNome = document.getElementById("buscarNome");
  const botaoNome = document.getElementById("btnBuscarNome");

  if (!aviso || !campoNome || !botaoNome) return;

  if (config.buscaNomeHabilitada) {
    aviso.textContent = "";
    campoNome.disabled = false;
    botaoNome.disabled = false;
    botaoNome.style.opacity = "1";
  } else {
    aviso.textContent = "Busca por nome indisponível para esta entidade.";
    campoNome.disabled = true;
    botaoNome.disabled = true;
    botaoNome.style.opacity = "0.6";
    campoNome.value = "";
  }
}

function criarCampo(campo) {
  if (campo.tipo === "checkbox") {
    const wrapper = document.createElement("div");
    wrapper.className = "checkbox-campo";

    const input = document.createElement("input");
    input.type = "checkbox";
    input.id = campo.id;
    input.name = campo.id;

    const label = document.createElement("label");
    label.setAttribute("for", campo.id);
    label.textContent = campo.label;

    wrapper.appendChild(input);
    wrapper.appendChild(label);

    return wrapper;
  }

  const wrapper = document.createElement("div");
  wrapper.className = campo.readonly ? "campo readonly" : "campo";

  const label = document.createElement("label");
  label.setAttribute("for", campo.id);
  label.textContent = campo.label;

  const input = document.createElement("input");
  input.type = campo.tipo;
  input.id = campo.id;
  input.name = campo.id;
  input.placeholder = `Digite ${campo.label.toLowerCase()}`;

  if (campo.step) input.step = campo.step;
  if (campo.readonly) input.readOnly = true;

  wrapper.appendChild(label);
  wrapper.appendChild(input);

  return wrapper;
}

function renderizarFormulario() {
  const formulario = document.getElementById("formularioDinamico");
  if (!formulario) return;

  formulario.innerHTML = "";

  getConfigAtual().campos.forEach((campo) => {
    formulario.appendChild(criarCampo(campo));
  });

  limparCamposFormulario();
  limparTabela();
  limparResultado();
  atualizarAvisoBuscaNome();
  mostrarMensagem(`Formulário de ${getConfigAtual().nomeExibicao.toLowerCase()} carregado com sucesso.`, "neutra");
}

function limparCamposFormulario() {
  const idRegistro = document.getElementById("idRegistro");
  const buscarId = document.getElementById("buscarId");
  const buscarNome = document.getElementById("buscarNome");

  if (idRegistro) idRegistro.value = "";
  if (buscarId) buscarId.value = "";
  if (buscarNome) buscarNome.value = "";

  getConfigAtual().campos.forEach((campo) => {
    const elemento = document.getElementById(campo.id);
    if (!elemento) return;

    if (campo.tipo === "checkbox") {
      elemento.checked = false;
    } else {
      elemento.value = "";
    }
  });
}

function coletarDadosFormulario() {
  const dados = {};

  getConfigAtual().campos.forEach((campo) => {
    const input = document.getElementById(campo.id);
    if (!input) return;

    if (campo.tipo === "checkbox") {
      dados[campo.id] = input.checked;
    } else {
      let valor = input.value;
      if (campo.tipo === "number" && valor !== "") {
        valor = Number(valor);
      }
      dados[campo.id] = valor;
    }
  });

  return dados;
}

function normalizarPayload(entidade, dados) {
  if (entidade === "alunos") {
    return {
      nome: dados.nome,
      nomeResponsavel: dados.nomeResponsavel,
      cpf: dados.cpf,
      dataNascimento: dados.dataNascimento,
      telefone: dados.telefone,
      email: dados.email,
      endereco: dados.endereco,
      bairro: dados.bairro,
      cidade: dados.cidade,
      etnia: dados.etnia,
      escolaridade: dados.escolaridade,
      renda: dados.renda,
      estudaAtualmente: dados.estudaAtualmente,
      trabalhaAtualmente: dados.trabalhaAtualmente,
      recebeBeneficio: dados.recebeBeneficio,
      experiencia: dados.experiencia,
      motivoCurso: dados.motivoCurso,
      sugestoes: dados.sugestoes,
      observacoes: dados.observacoes,
      curso: dados.idCurso ? { idCurso: Number(dados.idCurso) } : null
    };
  }

  if (entidade === "cursos") {
    return {
      nomeCurso: dados.nomeCurso,
      cargaHoraria: dados.cargaHoraria,
      dataInicio: dados.dataInicio,
      dataFim: dados.dataFim,
      turno: dados.turno,
      descricao: dados.descricao,
      valor: dados.valor,
      vagas: dados.vagas,
      status: dados.status,
      professor: dados.idProfessor ? { idProfessor: Number(dados.idProfessor) } : null
    };
  }

  if (entidade === "professores") {
    return {
      nome: dados.nome,
      telefone: dados.telefone,
      email: dados.email,
      especialidade: dados.especialidade,
      dataContratacao: dados.dataContratacao,
      status: dados.status
    };
  }

  if (entidade === "apoiadores") {
    return {
      nome: dados.nome,
      contato: dados.contato,
      tipoApoiador: dados.tipoApoiador,
      cpfCnpj: dados.cpfCnpj,
      telefone: dados.telefone,
      email: dados.email,
      endereco: dados.endereco,
      cidade: dados.cidade,
      tipoApoio: dados.tipoApoio,
      descricaoApoio: dados.descricaoApoio,
      dataInicio: dados.dataInicio,
      dataFim: dados.dataFim,
      status: dados.status
    };
  }

  return dados;
}

function preencherFormularioComRegistro(entidade, registro) {
  if (!registro) return;

  if (entidade === "alunos") {
    document.getElementById("nome").value = registro.nome ?? "";
    document.getElementById("nomeResponsavel").value = registro.nomeResponsavel ?? "";
    document.getElementById("cpf").value = registro.cpf ?? "";
    document.getElementById("dataNascimento").value = registro.dataNascimento ?? "";
    document.getElementById("telefone").value = registro.telefone ?? "";
    document.getElementById("email").value = registro.email ?? "";
    document.getElementById("endereco").value = registro.endereco ?? "";
    document.getElementById("bairro").value = registro.bairro ?? "";
    document.getElementById("cidade").value = registro.cidade ?? "";
    document.getElementById("etnia").value = registro.etnia ?? "";
    document.getElementById("escolaridade").value = registro.escolaridade ?? "";
    document.getElementById("renda").value = registro.renda ?? "";
    document.getElementById("estudaAtualmente").checked = registro.estudaAtualmente ?? false;
    document.getElementById("trabalhaAtualmente").checked = registro.trabalhaAtualmente ?? false;
    document.getElementById("recebeBeneficio").checked = registro.recebeBeneficio ?? false;
    document.getElementById("experiencia").value = registro.experiencia ?? "";
    document.getElementById("motivoCurso").value = registro.motivoCurso ?? "";
    document.getElementById("idCurso").value = registro.curso?.idCurso ?? "";
    document.getElementById("sugestoes").value = registro.sugestoes ?? "";
    document.getElementById("observacoes").value = registro.observacoes ?? "";
    return;
  }

  if (entidade === "cursos") {
    document.getElementById("nomeCurso").value = registro.nomeCurso ?? "";
    document.getElementById("cargaHoraria").value = registro.cargaHoraria ?? "";
    document.getElementById("dataInicio").value = registro.dataInicio ?? "";
    document.getElementById("dataFim").value = registro.dataFim ?? "";
    document.getElementById("turno").value = registro.turno ?? "";
    document.getElementById("descricao").value = registro.descricao ?? "";
    document.getElementById("valor").value = registro.valor ?? "";
    document.getElementById("vagas").value = registro.vagas ?? "";
    document.getElementById("status").value = registro.status ?? "";
    document.getElementById("idProfessor").value = registro.professor?.idProfessor ?? "";
    return;
  }

  if (entidade === "professores") {
    document.getElementById("nome").value = registro.nome ?? "";
    document.getElementById("telefone").value = registro.telefone ?? "";
    document.getElementById("email").value = registro.email ?? "";
    document.getElementById("especialidade").value = registro.especialidade ?? "";
    document.getElementById("dataContratacao").value = registro.dataContratacao ?? "";
    document.getElementById("status").value = registro.status ?? "";
    return;
  }

  if (entidade === "apoiadores") {
    document.getElementById("nome").value = registro.nome ?? "";
    document.getElementById("contato").value = registro.contato ?? "";
    document.getElementById("tipoApoiador").value = registro.tipoApoiador ?? "";
    document.getElementById("cpfCnpj").value = registro.cpfCnpj ?? "";
    document.getElementById("telefone").value = registro.telefone ?? "";
    document.getElementById("email").value = registro.email ?? "";
    document.getElementById("endereco").value = registro.endereco ?? "";
    document.getElementById("cidade").value = registro.cidade ?? "";
    document.getElementById("tipoApoio").value = registro.tipoApoio ?? "";
    document.getElementById("descricaoApoio").value = registro.descricaoApoio ?? "";
    document.getElementById("dataInicio").value = registro.dataInicio ?? "";
    document.getElementById("dataFim").value = registro.dataFim ?? "";
    document.getElementById("status").value = registro.status ?? "";
  }
}

function formatarMoeda(valor) {
  if (valor === null || valor === undefined || valor === "") return "-";
  return Number(valor).toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL"
  });
}

function formatarBoolean(valor) {
  return valor ? "Sim" : "Não";
}

function renderAcoesLinha(id) {
  return `
    <button class="btn-linha-editar" type="button" data-acao="editar" data-id="${id}">Editar</button>
    <button class="btn-linha-excluir" type="button" data-acao="excluir" data-id="${id}">Apagar</button>
  `;
}

function renderTabela(dados) {
  const lista = Array.isArray(dados) ? dados : [dados];
  const wrapper = document.getElementById("tabelaWrapper");
  const entidade = entidadeAtual;

  if (!wrapper) return;

  if (!lista || lista.length === 0) {
    wrapper.innerHTML = '<p class="sem-dados">Nenhum registro encontrado.</p>';
    return;
  }

  let html = "<table><thead><tr>";

  if (entidade === "alunos") {
    html += "<th>ID</th><th>Nome</th><th>CPF</th><th>Telefone</th><th>Cidade</th><th>Curso</th><th>Estuda</th><th>Trabalha</th><th>Benefício</th><th>Ações</th>";
  }

  if (entidade === "cursos") {
    html += "<th>ID</th><th>Curso</th><th>Carga Horária</th><th>Turno</th><th>Valor</th><th>Vagas</th><th>Status</th><th>Professor</th><th>Ações</th>";
  }

  if (entidade === "professores") {
    html += "<th>ID</th><th>Nome</th><th>Telefone</th><th>Email</th><th>Especialidade</th><th>Status</th><th>Ações</th>";
  }

  if (entidade === "apoiadores") {
    html += "<th>ID</th><th>Nome</th><th>Contato</th><th>Tipo</th><th>CPF/CNPJ</th><th>Cidade</th><th>Tipo Apoio</th><th>Status</th><th>Ações</th>";
  }

  html += "</tr></thead><tbody>";

  lista.forEach((item) => {
    html += "<tr>";

    if (entidade === "alunos") {
      html += `
        <td>${item.idAluno ?? ""}</td>
        <td>${item.nome ?? ""}</td>
        <td>${item.cpf ?? ""}</td>
        <td>${item.telefone ?? ""}</td>
        <td>${item.cidade ?? ""}</td>
        <td>${item.curso?.nomeCurso ?? "-"}</td>
        <td>${formatarBoolean(item.estudaAtualmente)}</td>
        <td>${formatarBoolean(item.trabalhaAtualmente)}</td>
        <td>${formatarBoolean(item.recebeBeneficio)}</td>
        <td>${renderAcoesLinha(item.idAluno)}</td>
      `;
    }

    if (entidade === "cursos") {
      html += `
        <td>${item.idCurso ?? ""}</td>
        <td>${item.nomeCurso ?? ""}</td>
        <td>${item.cargaHoraria ?? ""}</td>
        <td>${item.turno ?? ""}</td>
        <td>${formatarMoeda(item.valor)}</td>
        <td>${item.vagas ?? ""}</td>
        <td>${item.status ?? ""}</td>
        <td>${item.professor?.nome ?? "-"}</td>
        <td>${renderAcoesLinha(item.idCurso)}</td>
      `;
    }

    if (entidade === "professores") {
      html += `
        <td>${item.idProfessor ?? ""}</td>
        <td>${item.nome ?? ""}</td>
        <td>${item.telefone ?? ""}</td>
        <td>${item.email ?? ""}</td>
        <td>${item.especialidade ?? ""}</td>
        <td>${item.status ?? ""}</td>
        <td>${renderAcoesLinha(item.idProfessor)}</td>
      `;
    }

    if (entidade === "apoiadores") {
      html += `
        <td>${item.idApoiador ?? ""}</td>
        <td>${item.nome ?? ""}</td>
        <td>${item.contato ?? ""}</td>
        <td>${item.tipoApoiador ?? ""}</td>
        <td>${item.cpfCnpj ?? ""}</td>
        <td>${item.cidade ?? ""}</td>
        <td>${item.tipoApoio ?? ""}</td>
        <td>${item.status ?? ""}</td>
        <td>${renderAcoesLinha(item.idApoiador)}</td>
      `;
    }

    html += "</tr>";
  });

  html += "</tbody></table>";
  wrapper.innerHTML = html;
}

async function tratarResposta(resposta, mensagemErroPadrao) {
  if (!resposta.ok) {
    let textoErro = mensagemErroPadrao;

    try {
      const contentType = resposta.headers.get("content-type");
      if (contentType && contentType.includes("application/json")) {
        const json = await resposta.json();
        textoErro = json.message || json.erro || JSON.stringify(json);
      } else {
        textoErro = await resposta.text();
      }
    } catch (e) {}

    throw new Error(textoErro);
  }

  if (resposta.status === 204) return null;

  const contentType = resposta.headers.get("content-type");
  if (contentType && contentType.includes("application/json")) {
    return await resposta.json();
  }

  return await resposta.text();
}

async function listar() {
  const config = getConfigAtual();

  try {
    const resposta = await fetch(`${API_BASE}/${config.rota}`);
    const dados = await tratarResposta(resposta, `Não foi possível listar ${config.nomeExibicao.toLowerCase()}s.`);
    renderTabela(dados);
    mostrarResultado(dados);
    mostrarMensagem(`${config.nomeExibicao}(s) listado(s) com sucesso.`, "sucesso");
  } catch (erro) {
    mostrarErro(erro.message);
    limparTabela();
  }
}

async function buscarId() {
  const config = getConfigAtual();
  const id = document.getElementById("buscarId")?.value;

  if (!id) {
    mostrarErro("Digite um ID para buscar.");
    return;
  }

  try {
    const resposta = await fetch(`${API_BASE}/${config.rota}/${id}`);
    const dados = await tratarResposta(resposta, `${config.nomeExibicao} não encontrado.`);
    renderTabela(dados);
    mostrarResultado(dados);
    mostrarMensagem(`${config.nomeExibicao} encontrado com sucesso.`, "sucesso");
  } catch (erro) {
    mostrarErro(erro.message);
    limparTabela();
  }
}

async function buscarNome() {
  const config = getConfigAtual();
  const nome = document.getElementById("buscarNome")?.value.trim();

  if (!config.buscaNomeHabilitada) {
    mostrarErro("Busca por nome não está disponível para esta entidade.");
    return;
  }

  if (!nome) {
    mostrarErro("Digite um nome para buscar.");
    return;
  }

  try {
    const resposta = await fetch(`${API_BASE}/${config.rota}/buscar/${encodeURIComponent(nome)}`);
    const dados = await tratarResposta(resposta, `${config.nomeExibicao} não encontrado.`);
    renderTabela(dados);
    mostrarResultado(dados);
    mostrarMensagem(`${config.nomeExibicao} encontrado com sucesso.`, "sucesso");
  } catch (erro) {
    mostrarErro(erro.message);
    limparTabela();
  }
}

async function carregarRegistroPorIdNoFormulario() {
  const config = getConfigAtual();
  const id = document.getElementById("idRegistro")?.value;

  if (!id) return;

  try {
    const resposta = await fetch(`${API_BASE}/${config.rota}/${id}`);
    const dados = await tratarResposta(resposta, `${config.nomeExibicao} não encontrado.`);
    preencherFormularioComRegistro(entidadeAtual, dados);
    renderTabela(dados);
    mostrarResultado(dados);
    mostrarMensagem(`${config.nomeExibicao} carregado no formulário com sucesso.`, "sucesso");
  } catch (erro) {
    mostrarErro(erro.message);
  }
}

async function adicionar() {
  const config = getConfigAtual();
  const idRegistro = document.getElementById("idRegistro")?.value.trim();

  if (idRegistro !== "") {
    alert("Para adicionar um novo registro, deixe o ID em branco.");
    return;
  }

  const dados = coletarDadosFormulario();
  const payload = normalizarPayload(entidadeAtual, dados);

  try {
    const resposta = await fetch(`${API_BASE}/${config.rota}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });

    const resultado = await tratarResposta(resposta, `Erro ao cadastrar ${config.nomeExibicao.toLowerCase()}.`);
    renderTabela(resultado);
    mostrarResultado(resultado);
    mostrarMensagem(`${config.nomeExibicao} cadastrado com sucesso.`, "sucesso");
    limparCamposFormulario();
  } catch (erro) {
    mostrarErro(erro.message);
  }
}

async function atualizar() {
  const config = getConfigAtual();
  const id = document.getElementById("idRegistro")?.value;

  if (!id) {
    mostrarErro("Digite o ID do registro para atualizar.");
    return;
  }

  const dados = coletarDadosFormulario();
  const payload = normalizarPayload(entidadeAtual, dados);

  try {
    const resposta = await fetch(`${API_BASE}/${config.rota}/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });

    const resultado = await tratarResposta(resposta, `Erro ao alterar ${config.nomeExibicao.toLowerCase()}.`);
    renderTabela(resultado);
    mostrarResultado(resultado);
    mostrarMensagem(`${config.nomeExibicao} alterado com sucesso.`, "sucesso");
    limparCamposFormulario();
  } catch (erro) {
    mostrarErro(erro.message);
  }
}

async function deletarRegistro() {
  const config = getConfigAtual();
  const id = document.getElementById("idRegistro")?.value;

  if (!id) {
    mostrarErro("Digite o ID do registro para deletar.");
    return;
  }

  const confirmar = confirm(`Tem certeza que deseja apagar este ${config.nomeExibicao.toLowerCase()}?`);
  if (!confirmar) {
    mostrarMensagem("Exclusão cancelada.", "neutra");
    return;
  }

  try {
    const resposta = await fetch(`${API_BASE}/${config.rota}/${id}`, { method: "DELETE" });
    await tratarResposta(resposta, `Erro ao apagar ${config.nomeExibicao.toLowerCase()}.`);
    limparCamposFormulario();
    limparTabela();
    mostrarResultado({ mensagem: `${config.nomeExibicao} apagado com sucesso.` });
    mostrarMensagem(`${config.nomeExibicao} apagado com sucesso.`, "sucesso");
  } catch (erro) {
    mostrarErro(erro.message);
  }
}

async function editarRegistroDaTabela(id) {
  const campoId = document.getElementById("idRegistro");
  if (!campoId) return;

  campoId.value = id;
  await carregarRegistroPorIdNoFormulario();
}

async function excluirRegistroDaTabela(id) {
  const campoId = document.getElementById("idRegistro");
  if (!campoId) return;

  campoId.value = id;
  await deletarRegistro();
}

function selecionarEntidade(entidade) {
  entidadeAtual = entidade;
  atualizarEstadoBotoesEntidade();
  renderizarFormulario();
}

function configurarEventos() {
  document.querySelectorAll(".option-btn").forEach((botao) => {
    botao.addEventListener("click", () => {
      selecionarEntidade(botao.dataset.entidade);
    });
  });

  document.getElementById("btnListar")?.addEventListener("click", listar);
  document.getElementById("btnBuscarId")?.addEventListener("click", buscarId);
  document.getElementById("btnBuscarNome")?.addEventListener("click", buscarNome);
  document.getElementById("btnAdicionar")?.addEventListener("click", adicionar);
  document.getElementById("btnAtualizar")?.addEventListener("click", atualizar);
  document.getElementById("btnDeletar")?.addEventListener("click", deletarRegistro);
  document.getElementById("idRegistro")?.addEventListener("blur", carregarRegistroPorIdNoFormulario);

  document.getElementById("tabelaWrapper")?.addEventListener("click", async (event) => {
    const botao = event.target.closest("button[data-acao]");
    if (!botao) return;

    const acao = botao.dataset.acao;
    const id = Number(botao.dataset.id);
    if (!id) return;

    if (acao === "editar") {
      await editarRegistroDaTabela(id);
    }

    if (acao === "excluir") {
      await excluirRegistroDaTabela(id);
    }
  });
}

window.addEventListener("DOMContentLoaded", () => {
  configurarEventos();
  atualizarEstadoBotoesEntidade();
  renderizarFormulario();
});