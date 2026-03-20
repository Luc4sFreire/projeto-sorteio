function Atleta(name, genero, level) {
    this.name = name.trim();
    this.genero = genero;
    this.level = level;
}

// Variáveis addAtleta individual
let nome = document.querySelector("#atleta");
let gen = document.querySelector("#gen");
let nivel = document.querySelector("#nivel");
let listAtleta = [];
let btn = document.querySelector("#btn");
let res = document.querySelector("#res");
let dadosLista = document.querySelector("#dadosList");
let contM = 0;
let contF = 0;

// Variáveis para adição por lista
let listaTextarea = document.querySelector("#listaAtletas");
let btnLista = document.querySelector("#btnLista");

// Função auxiliar para verificar duplicidade
function atletaJaExiste(nome) {
    return listAtleta.some(a => a.name.toLowerCase() === nome.toLowerCase());
}

// 1. Adicionando Atletas individualmente
btn.addEventListener("click", () => {
    let nomeAtleta = nome.value.trim();
    let generoAtleta = gen.value;
    let nivelAtleta = nivel.value;

    if (!nomeAtleta || !generoAtleta || !nivelAtleta) {
        res.innerHTML = `
            <div class="popupError">
                <span class="iconError"></span>
                <div class="textError">
                    <h1>Preencha todos os campos!</h1>
                    <p>É necessário preencher os campos para adicionar um novo atleta</p>
                </div>
                <span class="progress-bar"></span>
            </div>
        `;
        return;
    }else if(!nomeAtleta || generoAtleta === "#" || nivelAtleta === "#"){
        res.innerHTML = `
            <div class="popupError">
                <span class="iconError"></span>
                <div class="textError">
                    <h1>Preencha todos os campos!</h1>
                    <p>É necessário preencher os campos para adicionar um novo atleta</p>
                </div>
                <span class="progress-bar"></span>
            </div>
        `;
        return;
    }

    if (atletaJaExiste(nomeAtleta)) {
        res.innerHTML = `
            <div class="popupError">
                <div class="textError">
                    <h1>Atleta já existe!</h1>
                    <p>Por favor, adicione outro atleta.</p>
                </div>
                <span class="progress-bar"></span>
            </div>
        `;
        return;
    }

    let atleta = new Atleta(nomeAtleta, generoAtleta, nivelAtleta);
    listAtleta.push(atleta);
    if(atleta.genero === "M"){
        contM++;
    }else{
        contF++;
    }

    nome.value = "";
    res.innerHTML = `
            <div class="popupSuccess">
                <span class="iconSuccess"></span>
                <div class="textSuccess">
                    <h1>Atleta adicionado com sucesso!</h1>
                    <p>O atleta ${atleta.name} foi adicionado a lista.</p>
                </div>
                <span class="progress-bar"></span>
            </div>
        `;

    dadosLista.innerHTML = `
        <h1>Informações do sorteio</h1>
        <div>
            <div class="dados">
                <h3>${contF}</h3>
                <p>Meninas</p>
            </div>
            <div class="dados">
                <h3>${contM}</h3>
                <p>Meninos</p>
            </div>
        </div>
    `;
});

// 2. Adicionando atletas por lista (textarea)
btnLista.addEventListener("click", () => {
    let texto = listaTextarea.value.trim();
    if (!texto) {
        res.innerHTML = `
            <div class="popupError">
                <div class="textError">
                    <h1>A lista está vazia!</h1>
                    <p>Preencha a lista para realizar o sorteio.</p>
                </div>
                <span class="progress-bar"></span>
            </div>
        `;
        return;
    }

    let linhas = texto.split(/\r?\n/); // Divide por linhas
    let adicionados = 0;
    let ignorados = 0;
    let erros = [];

    linhas.forEach((linha, index) => {
        linha = linha.trim();
        if (linha === "") return; // Linha em branco ignora

        // Formato esperado: "Nome, Gênero, Nível" (separados por vírgula)
        let partes = linha.split(',').map(p => p.trim());
        // console.log(partes);
        // return;
        if (partes.length < 3) {
            erros.push(`Linha ${index + 1}: formato inválido (use Nome, Gênero, Nível)`);
            return;
        }

        let nomeAtleta = partes[0];
        let generoAtleta = partes[1].toUpperCase(); // Normaliza para maiúsculo (M/F)
        let nivelAtleta = partes[2].toLowerCase(); // Normaliza para minúsculo (a, b, c...)

        // Validações básicas
        if (!nomeAtleta) {
            erros.push(`Linha ${index + 1}: nome vazio`);
            return;
        }

        if (generoAtleta !== "M" && generoAtleta !== "F") {
            erros.push(`Linha ${index + 1}: gênero deve ser M ou F (recebido: ${partes[1]})`);
            return;
        }else if(generoAtleta === "M"){
            contM++;
        }else{
            contF++;
        }

        if (!nivelAtleta) {
            erros.push(`Linha ${index + 1}: nível vazio`);
            return;
        }

        // Verificar duplicidade
        if (atletaJaExiste(nomeAtleta)) {
            ignorados++;
            return; // Ignora duplicado
        }

        // Adiciona
        let atleta = new Atleta(nomeAtleta, generoAtleta, nivelAtleta);
        listAtleta.push(atleta);
        adicionados++;
    });

    // Limpa o textarea após processar (opcional)
    listaTextarea.value = "";

    // Monta mensagem de resultado
    let msg = `${adicionados} atleta(s) adicionado(s).`;
    if (ignorados > 0) msg += ` ${ignorados} duplicado(s) ignorado(s).`;
    if (erros.length > 0) {
        msg += `<br>Erros encontrados:<br>${erros.join('<br>')}`;
    }
    // res.innerHTML = msg;
    res.innerHTML = `
            <div class="popupSuccess">
                <span class="iconSuccess"></span>
                <div class="textSuccess">
                    <h1>Lista adicionada com sucesso!</h1>
                    <p>${msg}</p>
                </div>
                <span class="progress-bar"></span>
            </div>
        `;

    dadosLista.innerHTML = `
        <h1>Informações do sorteio</h1>
        <div>
            <div class="dados">
                <h3>${contF}</h3>
                <p>Meninas</p>
            </div>
            <div class="dados">
                <h3>${contM}</h3>
                <p>Meninos</p>
            </div>
        </div>
    `;
});

// ----------------------------------------------------------------

// 3. Recebendo configurações para sorteio
let numTime = document.querySelector("#numTime");
let qtdeA = document.querySelector("#numAT");
let btn2 = document.querySelector("#btn2");

// Função para embaralhar array
function shuffleArray(arr) {
    for (let i = arr.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
}

// Função de verificação para adição
function podeAdicionar(time, nivel) {
    if (nivel === "a") {
        return time.filter(a => a.level === "a").length === 0;
    } else if (nivel === "b") {
        return time.filter(a => a.level === "b").length < 2;
    } else {
        return true; // outros níveis são livres
    }
}


btn2.addEventListener("click", () => {
    let T = parseInt(numTime.value);
    let A = parseInt(qtdeA.value);
    let totalVagas = T * A;

    // 4. Validações
    // 4.1 Validando qtde mínima necessária de atletas
    if (listAtleta.length < totalVagas) {
        res.innerHTML = `
            <div class="popupError">
                <div class="textError">
                    <h1>Número de atletas insuficientes!</h1>
                    <p>É necessário que tenham ${totalVagas} atletas para que o sorteio ocorra.</p>
                </div>
                <span class="progress-bar"></span>
            </div>
        `;
        return;
    }

    // 4.2 Separando em feminino e masculino 
    let listFem = listAtleta.filter(a => a.genero === "F");
    let listMasc = listAtleta.filter(a => a.genero === "M");

    // 4.3 Verificando se existe o número mínimo de meninas
    if (listFem.length < 2 * T) {
        res.innerHTML = `
            <div class="popupError">
                <div class="textError">
                    <h1>Número insuficiente de meninas!</h1>
                    <p>Necessário ${2 * T} meninas, mas há apenas ${listFem.length} meninas.</p>
                </div>
                <span class="progress-bar"></span>
            </div>
        `;
        return;
    }

    // // 4.4 Igualando as listas

    // while (listFem.length > 2 * T) {
    //     let atletaRemovido = null;
    
    //     const nivelPrioridade = ["a", "b", "c"]; // ordem de remoção: primeiro os mais valiosos
    
    //     for (let nivel of nivelPrioridade) {
    //         // Encontra o índice da primeira atleta com esse nível
    //         const indice = listFem.findIndex(a => a.level === nivel);
    //         if (indice !== -1) {
    //             atletaRemovido = listFem[indice];
    //             listFem.splice(indice, 1); // remove do array original
    //             break;
    //         }
    //     }
    
    //     if (atletaRemovido) {
    //         otherList.push(atletaRemovido);
    //     } else {
    //         // Se não encontrou nenhum atleta para remover (improvável, mas seguro)
    //         // Pode remover o último como fallback
    //         atletaRemovido = listFem.pop();
    //         otherList.push(atletaRemovido);
    //     }
    // }
    
    // 5. Formando times

    // 5.1 Separando os níveis 
    // 5.1.1 Meninas
    let fiveFem = listFem.filter(a => a.level === "a");
    let fourFem = listFem.filter(b => b.level === "b");
    let otherFem = listFem.filter(a => a.level !== "a" && a.level !== "b");

    //  5.1.2 Meninos
    let fiveMasc = listMasc.filter(a => a.level === "a");
    let fourMasc = listMasc.filter(b => b.level === "b");
    let otherMasc = listMasc.filter(a => a.level !== "a" && a.level !== "b");

    // Embaralhar todas as listas
    shuffleArray(fiveFem);
    shuffleArray(fourFem);
    shuffleArray(otherFem);
    shuffleArray(fiveMasc);
    shuffleArray(fourMasc);
    shuffleArray(otherMasc);

    // Inicializar times (array de arrays vazios)
    let times = Array.from({ length: T }, () => []);

    // Criar uma ordem aleatória de preenchimento dos times
    let ordemTimes = Array.from({ length: T }, (_, i) => i);
    shuffleArray(ordemTimes);

    for(let idx of ordemTimes){
        let time = times[idx];

        // Enquanto o time tiver menos de 2 meninas
        while(time.filter(f => f.genero === "F").length < 2){
            if (otherFem.length > 0 && podeAdicionar(time, "c")) { // "c" representa outros níveis
                time.push(otherFem.shift());
            } else if (fourFem.length > 0 && podeAdicionar(time, "b")) {
                time.push(fourFem.shift());
            } else if (fiveFem.length > 0 && podeAdicionar(time, "a")) {
                time.push(fiveFem.shift());
            } else {
                // Se não conseguir, significa que não há meninas disponíveis que caibam nos limites
                res.innerHTML = `
                    <div class="popupError">
                        <div class="textError">
                            <h1>Times incompletos!</h1>
                            <p>Não foi possível alocar as meninas respeitando os limites de nível.</p>
                        </div>
                        <span class="progress-bar"></span>
                    </div>
                `;
                return;
            }
        }
    }

     // Criar uma lista única com todos os atletas restantes (já embaralhados)
    let restantes = [
        ...fiveFem, ...fourFem, ...otherFem,
        ...fiveMasc, ...fourMasc, ...otherMasc
    ];
    // Embaralhar novamente para garantir aleatoriedade na ordem de distribuição
    shuffleArray(restantes);

    // Para cada time, completar até A atletas
    for (let i = 0; i < T; i++) {
        let time = times[i];
        while (time.length < A) {
            // Procurar um atleta em 'restantes' que possa ser adicionado ao time atual
            let encontrou = false;
            for (let j = 0; j < restantes.length; j++) {
                let atleta = restantes[j];
                if (podeAdicionar(time, atleta.level)) {
                    time.push(atleta);
                    restantes.splice(j, 1); // remove o atleta da lista de restantes
                    encontrou = true;
                    break;
                }
            }
            if (!encontrou) {
                res.innerHTML = `
                    <div class="popupError">
                        <div class="textError">
                            <h1>Times incompletos!</h1>
                            <p>Não foi possível completar os times com os atletas restantes respeitando os limites.</p>
                        </div>
                        <span class="progress-bar"></span>
                    </div>
                `;
                return;
            }
        }
    }  

    // 6. Sorteio de Quadras
    // Função que realiza o sorteio dos times nas quadras
function sortearQuadras(times, numeroQuadras) {
    // Cria uma cópia embaralhada da lista de times
    const timesEmbaralhados = shuffleArray([...times]);
    
    const confrontos = [];
    const reservas = [];
    
    // Cada quadra precisa de 2 times
    const timesNecessarios = numeroQuadras * 2;
    
    // Distribui os times nas quadras
    for (let i = 0; i < numeroQuadras; i++) {
        if (timesEmbaralhados.length >= 2) {
            const time1 = timesEmbaralhados.shift();
            const time2 = timesEmbaralhados.shift();
            confrontos.push({ quadra: i + 1, time1, time2 });
        } else {
            // Não há times suficientes para esta quadra
            confrontos.push({ 
                quadra: i + 1, 
                time1: null, 
                time2: null, 
                mensagem: "Sem times suficientes" 
            });
        }
    }
    
    // O que sobrou são os reservas
    reservas.push(...timesEmbaralhados);
    
    return { confrontos, reservas };
}

// Evento do botão de sorteio de quadras
document.querySelector("#btnSortearQuadras").addEventListener("click", () => {
    const numQuadras = parseInt(document.querySelector("#numQuadras").value);
    const resultadoDiv = document.querySelector("#resultadoQuadras");
    
    // Validações
    if (isNaN(numQuadras) || numQuadras < 1) {
        resultadoDiv.innerHTML = "Número de quadras inválido.";
        return;
    }
    
    // Supondo que a variável 'times' contenha os times formados anteriormente
    // Se você não tiver uma variável global com os times, ajuste conforme necessário
    if (!times || times.length === 0) {
        resultadoDiv.innerHTML = "Nenhum time cadastrado. Primeiro forme os times.";
        return;
    }
    
    // Executa o sorteio
    const { confrontos, reservas } = sortearQuadras(times, numQuadras);
    
    // Exibe os resultados
    let html = "<h3>Confrontos por quadra:</h3>";
    
    confrontos.forEach(item => {
        if (item.time1 && item.time2) {
            // Se os times tiverem uma propriedade 'nome', use-a; caso contrário, use um identificador genérico
            const nomeTime1 = item.time1.nome || `Time ${times.indexOf(item.time1) + 1}`;
            const nomeTime2 = item.time2.nome || `Time ${times.indexOf(item.time2) + 1}`;
            html += `<p><strong>Quadra ${item.quadra}:</strong> ${nomeTime1} vs ${nomeTime2}</p>`;
        } else {
            html += `<p><strong>Quadra ${item.quadra}:</strong> ${item.mensagem || "Sem times"}</p>`;
        }
    });
    
    if (reservas.length > 0) {
        html += "<h4>Times reservas (não jogam nesta rodada):</h4><ul>";
        reservas.forEach(time => {
            const nomeTime = time.nome || `Time ${times.indexOf(time) + 1}`;
            html += `<li>${nomeTime}</li>`;
        });
        html += "</ul>";
    } else {
        html += "<p>Todos os times estão jogando. Não há reservas.</p>";
    }
    
    resultadoDiv.innerHTML = html;
});

    // Exibição

    let html = `<h2 class="titleSorteio">Times Sorteados</h2><div id="st">`;
    for (let i = 0; i < times.length; i++) {
        html += `
            <div class="card">
                <h3 class="titleCard">Time ${i + 1}</h3><ul>
            `;
        times[i].forEach(atleta => {
            html += `<li>${atleta.name} (${atleta.genero}) - Nível ${atleta.level}</li>`;
        });
        html += "</ul></div>";
    }

    // Atletas não utilizados (se houver)
    if (restantes.length > 0) {
        html += "<h3>Atletas não utilizados:</h3><ul>";
        restantes.forEach(a => {
            html += `<li>${a.name} (${a.genero}) - Nível ${a.level}</li>`;
        });
        html += "</ul><div>";
    }

    res.innerHTML = html;
    
});