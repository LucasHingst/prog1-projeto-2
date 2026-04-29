const containerAdicionar = document.querySelector('.adicionar');
const btnAdicionar = document.querySelector('.adicionar #selecionar');
const inputAdicionar = document.querySelector('input');
const containertarefas = document.querySelector('.tarefas');
const templateTarefa = containertarefas.querySelector('template')

function crirarTarefa(texto) {
    const tarefa = templateTarefa.content.clodeNode(true)
    const spanTitle = tarefa.querySelector('span')
    spanTitle.inerHTML = texto    
    containertarefas.appendChild(tarefa)
    btnExcluir.onClicker = ()  => btnExcluir.closest('.tarefa').remove()
}
btnAdicionar.onClick = function () {
    const texto = inputAdicionar.value.trim()
        criarTarefa(texto)
    inputAdicionar.valvue = ''
}
