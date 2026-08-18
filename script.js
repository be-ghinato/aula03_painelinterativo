const usuarios = [];

const userForm = document.querySelector('#userForm');
const nomeInput = document.querySelector('#nome');
const idadeInput = document.querySelector('#idade');
const emailInput = document.querySelector('#email');
const feedback = document.querySelector('#feedback');
const userList = document.querySelector('#userList');
const buscaInput = document.querySelector('#busca');
const ordenarBtn = document.querySelector('#ordenarBtn');
const removerBtn = document.querySelector('#removerBtn');
const counter = document.querySelector('#counter');
const statusBadge = document.querySelector('#statusBadge');

// Função com if / else if / else para classificar a idade.
function classificarIdade(idade) {
  if (idade <= 17) {
    return 'Menor de idade';
  } else if (idade <= 59) {
    return 'Adulto';
  } else {
    return 'Idoso';
  }
}

// Arrow function com return para criar o HTML de cada usuário.
const criarCardUsuario = (usuario) => {
  return `
    <article class="user-card" data-nome="${usuario.nome.toLowerCase()}" data-email="${usuario.email.toLowerCase()}">
      <div class="user-top">
        <div>
          <div class="user-name">${usuario.nome}</div>
          <div class="user-email">${usuario.email}</div>
        </div>
        <span class="age-badge">${usuario.idade} anos</span>
      </div>
      <div class="user-details">
        <span>Classificação</span>
        <span class="classification">${usuario.classificacao}</span>
      </div>
    </article>
  `;
};

// Função que renderiza a lista usando filter e forEach com template string.
function renderizarUsuarios(lista = usuarios) {
  if (lista.length === 0) {
    userList.innerHTML = `
      <div class="empty-state">
        <strong>Nenhum usuário encontrado</strong>
        <span>Cadastre um usuário ou altere o texto da busca.</span>
      </div>
    `;
  } else {
    let html = '';

    lista.forEach((usuario) => {
      html += criarCardUsuario(usuario);
    });

    userList.innerHTML = html;
  }

  counter.textContent = `${usuarios.length} ${usuarios.length === 1 ? 'usuário cadastrado' : 'usuários cadastrados'}`;
}

function mostrarFeedback(mensagem, tipo = '') {
  feedback.textContent = mensagem;
  feedback.className = `feedback ${tipo}`.trim();
}

// Evento submit + preventDefault.
userForm.addEventListener('submit', (event) => {
  event.preventDefault();

  const nome = nomeInput.value.trim();
  const idade = Number(idadeInput.value);
  const email = emailInput.value.trim();

  if (!nome || !idadeInput.value || !email) {
    mostrarFeedback('Preencha nome, idade e e-mail antes de cadastrar.', 'error');
    return;
  }

  if (idade < 0 || idade > 120) {
    mostrarFeedback('Digite uma idade válida entre 0 e 120 anos.', 'error');
    return;
  }

  const classificacao = classificarIdade(idade);

  // Objeto "usuario" com nome, idade e e-mail, além da classificação.
  const usuario = {
    nome,
    idade,
    email,
    classificacao
  };

  // Adiciona o objeto ao array com push.
  usuarios.push(usuario);

  mostrarFeedback(`${usuario.nome} cadastrado(a) com sucesso! Classificação: ${usuario.classificacao}.`, 'success');
  statusBadge.textContent = `${usuarios.length} ${usuarios.length === 1 ? 'usuário ativo' : 'usuários ativos'}`;

  renderizarUsuarios();
  userForm.reset();
  nomeInput.focus();
});

// Evento click + sort.
ordenarBtn.addEventListener('click', () => {
  usuarios.sort((a, b) => a.nome.localeCompare(b.nome, 'pt-BR'));
  renderizarUsuarios();
  mostrarFeedback('Lista ordenada por nome usando sort().', 'success');
});

// Evento click + pop.
removerBtn.addEventListener('click', () => {
  if (usuarios.length === 0) {
    mostrarFeedback('Não há usuários para remover.', 'warning');
    return;
  }

  const removido = usuarios.pop();
  renderizarUsuarios();
  statusBadge.textContent = `${usuarios.length} ${usuarios.length === 1 ? 'usuário ativo' : 'usuários ativos'}`;
  mostrarFeedback(`${removido.nome} foi removido(a) usando pop().`, 'warning');
});

// Evento input + filter em tempo real.
buscaInput.addEventListener('input', () => {
  const termo = buscaInput.value.trim().toLowerCase();

  const usuariosFiltrados = usuarios.filter((usuario) => {
    return usuario.nome.toLowerCase().includes(termo)
      || usuario.email.toLowerCase().includes(termo);
  });

  renderizarUsuarios(usuariosFiltrados);
});

// Evento mouseover para o bônus.
ordenarBtn.addEventListener('mouseover', () => {
  statusBadge.textContent = 'Ordenação pronta';
});

// Evento mouseover para o bônus.
removerBtn.addEventListener('mouseover', () => {
  statusBadge.textContent = usuarios.length > 0 ? 'Último cadastro será removido' : 'Nada para remover';
});

// Tipos de dados exigidos: string, number e array/object.
const tipoTexto = 'Aula 03';
const tipoNumero = 3;
const tipoBooleano = true;
const tipoObjeto = { atividade: 'Painel Interativo' };
const tipoArray = [];

console.log('typeof tipoTexto:', typeof tipoTexto);
console.log('typeof tipoNumero:', typeof tipoNumero);
console.log('typeof tipoBooleano:', typeof tipoBooleano);
console.log('typeof tipoObjeto:', typeof tipoObjeto);
console.log('typeof tipoArray:', typeof tipoArray);
console.log('Array.isArray(tipoArray):', Array.isArray(tipoArray));

renderizarUsuarios();
