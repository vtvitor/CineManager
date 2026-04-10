let filmes = [];

// Cadastro
document.getElementById("btnCadastrar").addEventListener("click", cadastrarFilme);

// Filtros
document.getElementById("btnFiltrarClassificacao").addEventListener("click", filtrarClassificacao);
document.getElementById("btnFiltrarAno").addEventListener("click", filtrarAno);

function cadastrarFilme() {
    let titulo = document.getElementById("titulo").value;
    let ano = document.getElementById("ano").value;
    let classificacao = document.getElementById("classificacao").value;

    if (titulo === "" || ano === "" || classificacao === "") {
        alert("Preencha todos os campos");
        return;
    }

    let filme = {
        titulo: titulo,
        ano: Number(ano),
        classificacao: classificacao
    };

    filmes.push(filme);
    limpaCampos();
    exibirFilmes(filmes);
}

function exibirFilmes(lista) {
    let texto = lista.map(f => 
        `${f.titulo} (${f.ano}) - classificacao: ${f.classificacao}`
    ).join("<br>");

    document.getElementById("listaFilmes").innerHTML = texto;
}

function filtrarClassificacao() {
    let filtro = document.getElementById("filtroClassificacao").value;
    let resultado = filmes.filter(f => f.classificacao === filtro);
    exibirFilmes(resultado);
}

function filtrarAno() {
    let filtro = document.getElementById("filtroAno").value;
    let resultado = filmes.filter(f => f.ano === Number(filtro));
    exibirFilmes(resultado);
}

function limpaCampos() {
    document.getElementById("titulo").value = "";
    document.getElementById("ano").value = "";
    document.getElementById("classificacao").value = "";
}