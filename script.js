let tarefas = [];

const adicionarTarefa = function(descricao) {
    if (descricao) {
        tarefas.push(descricao);
        console.log(`✅ Tarefa "${descricao}" adicionada com sucesso!`);
    }
};

const listarTarefas = () => {
    if (tarefas.length === 0) {
        alert("A lista está vazia.");
        return;
    }

    let mensagem = "LISTA DE TAREFAS \n\n";

    tarefas.forEach((t, i) => {
        mensagem += `${i + 1}. ${t}\n`;
    });

    alert(mensagem);
};

const processarTarefa = (indice, callback) => {
    const i = Number(indice) - 1;

    if (!isNaN(i) && tarefas[i] !== undefined) {
        callback(i);
    } else {
        console.log("❌ Índice inválido!");
    }
};

let continuar = true;

while (continuar) {
    const menu = prompt(
        "Escolha uma opção:\n" +
        "1. Adicionar Tarefa\n" +
        "2. Listar Tarefas\n" +
        "3. Remover Tarefa\n" +
        "4. Atualizar Tarefa\n" +
        "5. Concluir Tarefa\n" +
        "6. Sair"
    );

    switch (menu) {
        case "1":
            const nova = prompt("Digite a nova tarefa:");
            adicionarTarefa(nova);
            break;

        case "2":
            listarTarefas();
            break;

        case "3":
            listarTarefas();
            const idRemover = prompt("Digite o número da tarefa para REMOVER:");
            processarTarefa(idRemover, (index) => {
                const removida = tarefas.splice(index, 1);
                console.log(`Tarefa "${removida}" removida.`);
            });
            break;

        case "4":
            listarTarefas();
            const idAtu = prompt("Digite o número da tarefa para ATUALIZAR:");
            const novoTexto = prompt("Novo texto da tarefa:");
            processarTarefa(idAtu, (index) => {
                tarefas[index] = novoTexto;
                console.log("Tarefa atualizada!");
            });
            break;

        case "5":
            listarTarefas();
            const idFim = prompt("Digite o número da tarefa CONCLUÍDA:");
            processarTarefa(idFim, (index) => {
                tarefas[index] += " (CONCLUÍDA ✅)";
                console.log("✔️ Parabéns por finalizar!");
            });
            break;

        case "6":
            continuar = false;
            console.log("Saindo do gerenciador...");
            break;

        default:
            console.log("Opção inválida!");
    }
}