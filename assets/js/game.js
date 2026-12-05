(function () {
  "use strict";
  const factories = {    'balanceamento.js': function (module, exports, require) {
"use strict";
// Todos os números do jogo, tirados da planilha. Valores ainda abertos têm "A CALIBRAR".
Object.defineProperty(exports, "__esModule", { value: true });
exports.MASMORRA = exports.PROGRESSAO = exports.AMBIENTES = exports.AMEACA = exports.CHEFES = exports.INIMIGOS = exports.HABILIDADES = exports.EFEITOS = exports.PASSIVAS = exports.REGRAS = exports.CLASSES = void 0;
// Atributos e papel de cada classe de herói (aba Classes).
exports.CLASSES = {
    Guerreiro: { nomeExibicao: 'Guerreiro', papel: 'tanque', vida: 110, ataque: 16, defesa: 6, velocidade: 5 },
    Paladino: { nomeExibicao: 'Paladino', papel: 'tanque', vida: 115, ataque: 17, defesa: 7, velocidade: 3 },
    Curandeiro: { nomeExibicao: 'Curandeiro', papel: 'suporte', vida: 95, ataque: 12, defesa: 4, velocidade: 5 },
    Mago: { nomeExibicao: 'Mago', papel: 'dano', vida: 85, ataque: 12, defesa: 3, velocidade: 6 },
    Barbaro: { nomeExibicao: 'Bárbaro', papel: 'dano', vida: 95, ataque: 16, defesa: 4, velocidade: 5 },
    Assassino: { nomeExibicao: 'Assassino', papel: 'dano', vida: 90, ataque: 19, defesa: 3, velocidade: 9 },
};
// Regras gerais (aba Regras).
exports.REGRAS = {
    // Dano líquido nunca fica abaixo deste valor depois da defesa.
    danoMinimo: 1,
    // Rodadas máximas por luta (Duelo e Raid) ou por estágio (Masmorra).
    limiteDeRodadas: 30,
};
// Passivas das classes.
exports.PASSIVAS = {
    // Guerreiro: fração do Ataque do agressor devolvida enquanto provoca.
    contraAtaque: 0.3,
    // Paladino: redução de dano concedida aos aliados vivos.
    baluarte: 0.1,
    // Curandeiro: limite de vida (fração) para a Esperança agir.
    esperancaLimiteVida: 0.3,
    // Curandeiro: multiplicador da cura pela Esperança.
    esperancaMultiplicador: 1.5,
    // Mago: bônus sobre o dano restante da Queimadura detonada pelo Raio Arcano.
    pavioCurtoBonus: 0.25,
    // Bárbaro: carga máxima do Dor é Poder.
    dorEPoderCargaMaxima: 15,
    // Bárbaro: bônus máximo com a carga cheia. A CALIBRAR.
    dorEPoderBonusMaximo: 0.15,
    // Assassino: iniciativa extra na rodada 1 (Emboscada).
    emboscada: 3,
    // Assassino: multiplicador do Golpe pelas Costas em alvo atordoado ou focado em outro herói.
    pelasCostas: 1.5,
};
// Efeitos de status (aba Regras).
exports.EFEITOS = {
    veneno: { danoPorCarga: 5, duracao: 3, cargasMaximas: 3 },
    queimadura: { dano: 8, duracao: 2, duracaoMaxima: 4 },
    sangramento: { dano: 6, duracao: 3, modificadorDeCura: 0.5 },
    atordoamento: { duracao: 1, imunidadeDoChefe: 2 },
    provocacao: { duracao: 2 },
    intocavel: { duracao: 1 },
    frenesi: { duracao: 2, bonusDeAtaque: 0.3, custoDeVida: 10 },
    reducaoGritoDeGuerra: { percentual: 0.15, duracao: 2 },
    reducaoChamadoSagrado: { percentual: 0.3, duracao: 2 },
    esquiva: { duracao: 1 },
    // A CALIBRAR: o amigo sugeriu 25 (a planilha dizia 40).
    marcaDaCinza: { duracao: 2, dano: 25 },
};
// Habilidades de heróis e inimigos (aba Habilidades e aba Inimigos).
exports.HABILIDADES = {
    gritoDeGuerra: { nome: 'Grito de Guerra', descricao: 'Provoca todos os inimigos por 2 turnos e reduz o dano recebido em 15%.', recarga: 6, valor: 0, nivel: 1 },
    golpeAtordoante: { nome: 'Golpe Atordoante', descricao: 'Causa 20 de dano e atordoa o alvo por 1 turno.', recarga: 5, valor: 20, nivel: 1 },
    golpeDilacerante: { nome: 'Golpe Dilacerante', descricao: 'Causa 14 de dano e aplica Sangramento por 3 turnos.', recarga: 3, valor: 14, nivel: 2 },
    chamadoSagrado: { nome: 'Chamado Sagrado', descricao: 'Provoca um inimigo por 2 turnos e reduz o dano recebido em 30%.', recarga: 5, valor: 0, nivel: 1 },
    marteloDoJulgamento: { nome: 'Martelo do Julgamento', descricao: 'Causa 24 de dano ignorando a defesa.', recarga: 4, valor: 24, nivel: 1 },
    intocavel: { nome: 'Intocável', descricao: 'Fica imune a dano até o fim do próximo turno.', recarga: 7, valor: 0, nivel: 2 },
    bolaDeFogo: { nome: 'Bola de Fogo', descricao: 'Causa 32 de dano e aplica Queimadura por 2 turnos.', recarga: 3, valor: 32, nivel: 1 },
    raioArcano: { nome: 'Raio Arcano', descricao: 'Causa 22 de dano. Em alvo queimado, detona a Queimadura.', recarga: 2, valor: 22, nivel: 1 },
    chuvaDeMeteoros: { nome: 'Chuva de Meteoros', descricao: 'Causa 15 de dano em todos os inimigos.', recarga: 5, valor: 15, nivel: 2 },
    cura: { nome: 'Cura', descricao: 'Cura 25 de vida de um aliado ou de si mesmo.', recarga: 3, valor: 25, nivel: 1 },
    purificar: { nome: 'Purificar', descricao: 'Remove Veneno, Queimadura, Sangramento e a Marca da Cinza.', recarga: 3, valor: 0, nivel: 1 },
    curaEmGrupo: { nome: 'Cura em Grupo', descricao: 'Cura 12 de vida de todos os aliados.', recarga: 5, valor: 12, nivel: 2 },
    golpeBrutal: { nome: 'Golpe Brutal', descricao: 'Causa 28 de dano.', recarga: 2, valor: 28, nivel: 1 },
    frenesi: { nome: 'Frenesi', descricao: 'Custa 10 de vida e aumenta o ataque em 30% por 2 turnos.', recarga: 5, valor: 0, nivel: 1 },
    redemoinho: { nome: 'Redemoinho', descricao: 'Causa 16 de dano em todos os inimigos.', recarga: 4, valor: 16, nivel: 2 },
    golpePelasCostas: { nome: 'Golpe pelas Costas', descricao: 'Causa 34 de dano, ×1,5 se o alvo estiver atordoado ou focado em outro herói.', recarga: 2, valor: 34, nivel: 1 },
    laminaEnvenenada: { nome: 'Lâmina Envenenada', descricao: 'Causa 16 de dano e aplica uma carga de Veneno.', recarga: 3, valor: 16, nivel: 1 },
    passoSombrio: { nome: 'Passo Sombrio', descricao: 'Desvia do próximo ataque direto recebido.', recarga: 5, valor: 0, nivel: 2 },
    laminaEnferrujada: { nome: 'Lâmina Enferrujada', descricao: 'Ataque que causa Sangramento por 3 turnos.', recarga: 3, valor: 13, nivel: 1 },
    picada: { nome: 'Picada', descricao: 'Ataque que aplica Veneno.', recarga: 3, valor: 11, nivel: 1 },
    pancadaSismica: { nome: 'Pancada Sísmica', descricao: 'Causa 10 de dano em todos os heróis.', recarga: 4, valor: 10, nivel: 1 },
    golpeDevastador: { nome: 'Golpe Devastador', descricao: 'Golpe telegrafado de 40 de dano em um alvo.', recarga: 3, valor: 40, nivel: 1 },
    soproFlamejante: { nome: 'Sopro Flamejante', descricao: 'Causa 18 de dano em área e aplica Queimadura, que dura mais a cada uso.', recarga: 3, valor: 18, nivel: 1 },
    golpeEsmagador: { nome: 'Golpe Esmagador', descricao: 'Golpe telegrafado de 50 de dano em um alvo.', recarga: 4, valor: 50, nivel: 1 },
    marcaDaCinza: { nome: 'Marca da Cinza', descricao: 'Marca um herói; em 2 turnos explode em todos se não for purificada.', recarga: 6, valor: 0, nivel: 1 },
};
// Atributos dos inimigos (aba Inimigos).
exports.INIMIGOS = {
    esqueleto: { nome: 'Esqueleto', vida: 60, ataque: 13, defesa: 4, velocidade: 5, iniciativa: 5, vidaAoReagrupar: 0.3 },
    aranhaVenenosa: { nome: 'Aranha Venenosa', vida: 45, ataque: 11, defesa: 2, velocidade: 8, iniciativa: 8 },
    golemDePedra: { nome: 'Golem de Pedra', vida: 100, ataque: 14, defesa: 8, velocidade: 2, iniciativa: 2 },
    guardiaoCaido: { nome: 'Guardião Caído', vida: 220, ataque: 18, defesa: 6, velocidade: 4, iniciativa: 10 },
    // A CALIBRAR: vida 400 (planilha) contra cerca de 500 (PDF).
    chefeDaRaid: { nome: 'Chefe da Raid', vida: 400, ataque: 20, defesa: 7, velocidade: 10, iniciativa: 10 },
};
// Regras exclusivas dos chefes.
exports.CHEFES = {
    // Fase de Ira: abaixo desta fração de vida o chefe causa mais dano.
    faseDeIraLimiteVida: 0.5,
    faseDeIraBonus: 0.2,
};
// Pontos de ameaça por dano e por cura. A CALIBRAR.
exports.AMEACA = {
    porPontoDeDano: 1,
    porPontoDeCura: 2,
};
// Ambientes de cada modo (aba Ambientes).
exports.AMBIENTES = {
    arenaNeutra: { nome: 'Arena de Areia Negra', descricao: 'Arena neutra: nada muda.' },
    criptaSombria: {
        nome: 'Cripta Sombria',
        descricao: 'Sangramento dura 1 turno a mais e o Assassino causa 10% a mais de dano. A cada 3 rodadas, a escuridão faz os mais lentos agirem primeiro.',
        turnosExtrasDeSangramento: 1,
        bonusAssassino: 0.1,
        // Rodadas entre uma escuridão e outra (ordem dos turnos invertida). A CALIBRAR.
        intervaloDaEscuridao: 3,
    },
    covilDeBrasas: {
        nome: 'Covil de Brasas',
        descricao: 'Queimadura dura 1 turno a mais e o Mago causa 10% a mais de dano. A cada 4 rodadas, uma erupção causa 8 de dano em todos.',
        turnosExtrasDeQueimadura: 1,
        bonusMago: 0.1,
        // Dano em área de cada erupção. A CALIBRAR.
        danoDaErupcao: 8,
        // Rodadas entre uma erupção e outra. A CALIBRAR.
        intervaloDaErupcao: 4,
    },
};
// Progressão por XP (aba Progressão).
exports.PROGRESSAO = {
    // XP acumulado mínimo de cada nível; o índice 0 é o nível 1.
    xpPorNivel: [0, 5, 10],
    // Nível usado no Duelo (todos entram no máximo jogável).
    nivelDoDuelo: 2,
    xpPorEstagioDaMasmorra: [1, 2, 2],
    xpPorRaidVencida: 5,
};
// Regras da Masmorra.
exports.MASMORRA = {
    // Vida recuperada (fração da máxima) ao vencer um estágio.
    recuperacaoAoVencerEstagio: 0.15,
    // Vida com que o herói caído volta no próximo estágio. A CALIBRAR.
    vidaAoReviver: 0.25,
};

    },
    'batalha.js': function (module, exports, require) {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Raid = exports.Masmorra = exports.Encontro = exports.Duelo = exports.ModoBatalha = exports.BatalhaAutomatica = exports.RegistroDeCombate = exports.MotorDeTurnos = exports.Equipe = void 0;
// Batalha: turnos, equipes, log e modos de jogo.
const balanceamento_js_1 = require("./balanceamento.js");
const excecoes_js_1 = require("./excecoes.js");
const personagens_js_1 = require("./personagens.js");
const cenarios_js_1 = require("./cenarios.js");
// Um lado da batalha: seus membros e quem os controla.
class Equipe {
    // Cria a equipe.
    constructor(nome, membros, estrategia = null) {
        this._nome = nome;
        this._membros = [...membros];
        this._estrategia = estrategia;
    }
    // Nome exibido do lado.
    get nome() {
        return this._nome;
    }
    // Todos os membros, vivos ou não, na ordem de cadastro.
    get membros() {
        return this._membros;
    }
    // Membros ainda de pé.
    get vivos() {
        return this._membros.filter((membro) => membro.estaVivo());
    }
    // Se todos caíram.
    get foiDerrotada() {
        return this.vivos.length === 0;
    }
    // Se o combatente pertence a esta equipe.
    contem(combatente) {
        return this._membros.includes(combatente);
    }
    // Posição de cadastro do membro, usada no desempate da iniciativa.
    posicaoDe(combatente) {
        return this._membros.indexOf(combatente);
    }
    // Estratégia que decide pelo membro, ou null se o jogador controla.
    estrategiaDe(combatente) {
        return this._estrategia ?? combatente.estrategiaPropria();
    }
}
exports.Equipe = Equipe;
// Controla os turnos de uma luta, passo a passo, como no PDF de ciclo de turno.
class MotorDeTurnos {
    // Cria o motor de uma luta.
    constructor(equipeA, equipeB, cenario, registro, regras, aoTerminar) {
        this._rodada = 0;
        this._filaDaRodada = [];
        this._indiceNaFila = -1;
        this._combatenteDaVez = null;
        this._resultado = null;
        this._equipeA = equipeA;
        this._equipeB = equipeB;
        this._cenario = cenario;
        this._registro = registro;
        this._regras = regras;
        this._aoTerminar = aoTerminar;
    }
    // Ambiente da luta.
    get cenario() {
        return this._cenario;
    }
    // Registro de combate.
    get registro() {
        return this._registro;
    }
    // Rodada atual.
    get rodada() {
        return this._rodada;
    }
    // Quem age agora, ou null se a luta acabou.
    get combatenteDaVez() {
        return this._combatenteDaVez;
    }
    // Os dois lados, A primeiro.
    get equipes() {
        return [this._equipeA, this._equipeB];
    }
    // Ordem da rodada atual (inclui quem já caiu, para a fila de turnos).
    get filaDaRodada() {
        return this._filaDaRodada;
    }
    // Resultado, quando a luta termina.
    get resultado() {
        return this._resultado;
    }
    // Se o combatente da vez espera uma decisão do jogador.
    get aguardandoJogador() {
        return this._combatenteDaVez !== null && this.estrategiaDaVez() === null;
    }
    // Começa a luta: monta a rodada 1 e prepara o primeiro turno.
    iniciar() {
        this.iniciarRodada();
        this.prepararProximoTurno();
    }
    // Aliados vivos, incluindo o próprio combatente.
    aliadosDe(combatente) {
        return this.equipeDe(combatente).vivos;
    }
    // Inimigos vivos.
    inimigosDe(combatente) {
        return this.equipeAdversaria(combatente).vivos;
    }
    // Repassa a cura aos adversários do curador, que ganham ameaça.
    notificarCura(curador, quantidade) {
        this.inimigosDe(curador).forEach((inimigo) => inimigo.perceberCura(curador, quantidade));
    }
    // Passo 5: executa a ação do combatente da vez e avança para o próximo turno.
    executarAcao(acao) {
        const ator = this._combatenteDaVez;
        if (!ator || this._resultado)
            throw new excecoes_js_1.AcaoInvalidaError('a luta já terminou.');
        acao.habilidade.executar(ator, acao.alvo, this);
        this.finalizarTurno(ator);
        this.prepararProximoTurno();
    }
    // Pede à IA a ação do combatente da vez e a executa.
    avancarTurnoIA() {
        const ator = this._combatenteDaVez;
        const estrategia = this.estrategiaDaVez();
        if (!ator || !estrategia)
            throw new excecoes_js_1.AcaoInvalidaError('é a vez do jogador, não da máquina.');
        this.executarAcao(estrategia.decidir(ator, this));
    }
    // Equipe a que o combatente pertence.
    equipeDe(combatente) {
        return this._equipeA.contem(combatente) ? this._equipeA : this._equipeB;
    }
    // Estratégia de quem está na vez.
    estrategiaDaVez() {
        if (!this._combatenteDaVez)
            return null;
        return this.equipeDe(this._combatenteDaVez).estrategiaDe(this._combatenteDaVez);
    }
    // Lado adversário do combatente.
    equipeAdversaria(combatente) {
        return this._equipeA.contem(combatente) ? this._equipeB : this._equipeA;
    }
    // Começa uma rodada, dispara o evento do ambiente e ordena os vivos pela iniciativa.
    iniciarRodada() {
        this._rodada += 1;
        this._registro.definirRodada(this._rodada);
        if (this._rodada > this._regras.limiteDeRodadas) {
            this.encerrar(this._regras.resultadoNoLimite(this._equipeA, this._equipeB));
            return;
        }
        this._registro.registrar('rodada', `Rodada ${this._rodada}.`);
        this._indiceNaFila = -1;
        this._cenario.aoIniciarRodada([...this._equipeA.vivos, ...this._equipeB.vivos], this);
        this.verificarFim();
        if (this._resultado)
            return;
        const vivos = [...this._equipeA.vivos, ...this._equipeB.vivos];
        this._filaDaRodada = vivos.sort((a, b) => this.compararIniciativa(a, b));
    }
    // Iniciativa do combatente nesta rodada, já ajustada pelo ambiente.
    iniciativaNaRodada(combatente) {
        return this._cenario.ajustarIniciativa(combatente, combatente.iniciativa(this._rodada), this._rodada);
    }
    // Comparação da ordem: maior iniciativa, depois lado A, depois ordem de cadastro.
    compararIniciativa(a, b) {
        const porIniciativa = this.iniciativaNaRodada(b) - this.iniciativaNaRodada(a);
        if (porIniciativa !== 0)
            return porIniciativa;
        const ladoA = Number(this._equipeA.contem(b)) - Number(this._equipeA.contem(a));
        if (ladoA !== 0)
            return ladoA;
        return this.equipeDe(a).posicaoDe(a) - this.equipeDe(b).posicaoDe(b);
    }
    // Avança pela fila até achar alguém que precise decidir uma ação.
    prepararProximoTurno() {
        this._combatenteDaVez = null;
        while (!this._resultado) {
            this._indiceNaFila += 1;
            if (this._indiceNaFila >= this._filaDaRodada.length) {
                this.iniciarRodada();
                continue;
            }
            const ator = this._filaDaRodada[this._indiceNaFila];
            if (!ator.estaVivo())
                continue;
            this._combatenteDaVez = ator;
            this._registro.registrar('turno', `Vez de ${ator.nome}.`);
            ator.reduzirRecargas();
            ator.efeitos.aoIniciarTurno(this);
            if (!ator.estaVivo()) {
                this.verificarFim();
                continue;
            }
            this.verificarFim();
            if (this._resultado)
                return;
            if (ator.efeitos.possui('Atordoado')) {
                ator.efeitos.remover('Atordoado');
                this._registro.registrar('efeito', `${ator.nome} está atordoado e perde a vez.`);
                ator.aoPerderTurnoPorAtordoamento(this);
                this.finalizarTurno(ator);
                continue;
            }
            return;
        }
        this._combatenteDaVez = null;
    }
    // Passo 6: durações −1, ganchos de fim de turno e checagem de vitória.
    finalizarTurno(ator) {
        ator.efeitos.aoFinalizarTurno(this);
        ator.aoFimDoTurno(this);
        this.verificarFim();
    }
    // Pergunta ao modo se alguém venceu.
    verificarFim() {
        if (this._resultado)
            return;
        const resultado = this._regras.avaliarVitoria(this._equipeA, this._equipeB);
        if (resultado)
            this.encerrar(resultado);
    }
    // Fecha a luta e avisa o modo.
    encerrar(resultado) {
        this._resultado = resultado;
        this._combatenteDaVez = null;
        this._registro.registrar('resultado', resultado.motivo);
        this._aoTerminar(resultado);
    }
}
exports.MotorDeTurnos = MotorDeTurnos;
// Log da batalha: guarda os eventos e avisa quem estiver ouvindo.
class RegistroDeCombate {
    constructor() {
        this._eventos = [];
        this._ouvintes = [];
        this._rodada = 0;
    }
    // Todos os eventos registrados até agora, do mais antigo ao mais novo.
    get eventos() {
        return this._eventos;
    }
    // Atualiza a rodada carimbada nos próximos eventos.
    definirRodada(rodada) {
        this._rodada = rodada;
    }
    // Registra um evento e repassa para todos os ouvintes.
    registrar(tipo, mensagem) {
        const evento = { tipo, mensagem, rodada: this._rodada };
        this._eventos.push(evento);
        this._ouvintes.forEach((ouvinte) => ouvinte(evento));
    }
    // Passa a ouvir os eventos novos.
    assinar(ouvinte) {
        this._ouvintes.push(ouvinte);
        return () => {
            const indice = this._ouvintes.indexOf(ouvinte);
            if (indice >= 0)
                this._ouvintes.splice(indice, 1);
        };
    }
}
exports.RegistroDeCombate = RegistroDeCombate;
// Batalha automática: o sistema decide as ações de todos os combatentes.
class BatalhaAutomatica {
    // Recebe a função que monta cada partida.
    constructor(criarModo) {
        this._criarModo = criarModo;
    }
    // Avança todos os turnos de um modo já iniciado até a partida acabar.
    static executarAteOFim(modo) {
        while (!modo.terminou)
            modo.motor.avancarTurnoIA();
    }
    // Executa uma partida completa e devolve o modo, para consultar resultado e registro.
    executar() {
        const modo = this._criarModo();
        modo.iniciar();
        BatalhaAutomatica.executarAteOFim(modo);
        return modo;
    }
    // Executa várias partidas e resume os resultados.
    simular(partidas) {
        const relatorio = { partidas, vitoriasDoLadoA: 0, vitoriasDoLadoB: 0, empates: 0, mediaDeRodadas: 0 };
        let somaDeRodadas = 0;
        for (let i = 0; i < partidas; i++) {
            const modo = this.executar();
            const resultado = modo.resultadoFinal;
            const [ladoA] = modo.motor.equipes;
            if (!resultado?.vencedora)
                relatorio.empates += 1;
            else if (resultado.vencedora === ladoA)
                relatorio.vitoriasDoLadoA += 1;
            else
                relatorio.vitoriasDoLadoB += 1;
            somaDeRodadas += modo.motor.rodada;
        }
        relatorio.mediaDeRodadas = somaDeRodadas / partidas;
        return relatorio;
    }
}
exports.BatalhaAutomatica = BatalhaAutomatica;
// Base abstrata dos modos de batalha.
class ModoBatalha {
    // Cria o modo com ambiente e registro.
    constructor(cenario, registro) {
        this._motor = null;
        this._resultadoFinal = null;
        this._cenario = cenario;
        this._registro = registro;
    }
    // Ambiente do modo.
    get cenario() {
        return this._cenario;
    }
    // Registro de combate da partida.
    get registro() {
        return this._registro;
    }
    // Motor da luta em andamento.
    get motor() {
        if (!this._motor)
            throw new excecoes_js_1.AcaoInvalidaError('a batalha ainda não começou.');
        return this._motor;
    }
    // Resultado da partida inteira, quando ela acaba.
    get resultadoFinal() {
        return this._resultadoFinal;
    }
    // Se a partida acabou.
    get terminou() {
        return this._resultadoFinal !== null;
    }
    // Valida os participantes e começa a primeira luta.
    iniciar() {
        this.validarParticipantes();
        this._registro.registrar('aviso', `${this.nome} em ${this._cenario.nome}: ${this._cenario.descricao}`);
        this.iniciarLuta(...this.montarPrimeiraLuta());
    }
    // Regra de vitória padrão: vence quem ainda tem alguém de pé; se os dois lados caem juntos, é empate.
    condicaoDeVitoria(equipeA, equipeB) {
        if (equipeA.foiDerrotada && equipeB.foiDerrotada)
            return { vencedora: null, motivo: 'Empate: os dois lados caíram.' };
        if (equipeB.foiDerrotada)
            return { vencedora: equipeA, motivo: `${equipeA.nome} venceu!` };
        if (equipeA.foiDerrotada)
            return { vencedora: equipeB, motivo: `${equipeB.nome} venceu!` };
        return null;
    }
    // O que fazer quando uma luta termina.
    aoTerminarLuta(resultado) {
        this.encerrar(resultado);
    }
    // Cria o motor de uma luta e a inicia.
    iniciarLuta(equipeA, equipeB) {
        this._motor = new MotorDeTurnos(equipeA, equipeB, this._cenario, this._registro, {
            limiteDeRodadas: balanceamento_js_1.REGRAS.limiteDeRodadas,
            avaliarVitoria: (a, b) => this.condicaoDeVitoria(a, b),
            resultadoNoLimite: (a, b) => this.resultadoNoLimiteDeRodadas(a, b),
        }, (resultado) => this.aoTerminarLuta(resultado));
        this._motor.iniciar();
    }
    // Fecha a partida com o resultado final.
    encerrar(resultado) {
        this._resultadoFinal = resultado;
    }
}
exports.ModoBatalha = ModoBatalha;
// Duelo: dois heróis, um contra o outro, na Arena de Areia Negra.
class Duelo extends ModoBatalha {
    // Cria o duelo entre dois heróis.
    constructor(desafiante, desafiado, registro, iaDesafiado = null, iaDesafiante = null) {
        super(new cenarios_js_1.ArenaNeutra(), registro);
        this._desafiante = desafiante;
        this._desafiado = desafiado;
        this._iaDesafiado = iaDesafiado;
        this._iaDesafiante = iaDesafiante;
    }
    // Nome do modo.
    get nome() {
        return 'Duelo';
    }
    // O mesmo personagem não pode estar nos dois lados.
    validarParticipantes() {
        if (this._desafiante.id === this._desafiado.id || this._desafiante === this._desafiado) {
            throw new excecoes_js_1.BatalhaInvalidaError('o mesmo personagem não pode lutar dos dois lados do duelo.');
        }
    }
    // Um herói de cada lado.
    montarPrimeiraLuta() {
        return [
            new Equipe(this._desafiante.nome, [this._desafiante], this._iaDesafiante),
            new Equipe(this._desafiado.nome, [this._desafiado], this._iaDesafiado),
        ];
    }
    // No Duelo, o limite de rodadas dá empate.
    resultadoNoLimiteDeRodadas() {
        return { vencedora: null, motivo: 'Empate: limite de rodadas atingido.' };
    }
}
exports.Duelo = Duelo;
// Base abstrata dos modos de heróis contra inimigos (Raid e Masmorra).
class Encontro extends ModoBatalha {
    // Cria o encontro com os heróis do jogador.
    constructor(herois, cenario, registro, aoConcluir, iaDosHerois) {
        super(cenario, registro);
        this._herois = [...herois];
        this._aoConcluir = aoConcluir;
        this._iaDosHerois = iaDosHerois;
    }
    // Heróis do encontro.
    get herois() {
        return this._herois;
    }
    // Confere quantidade, classes repetidas, papéis e classes obrigatórias.
    validarParticipantes() {
        const regras = this.regrasDeComposicao;
        if (this._herois.length !== regras.quantidade) {
            throw new excecoes_js_1.BatalhaInvalidaError(`${this.nome} precisa de ${regras.quantidade} heróis (você escolheu ${this._herois.length}).`);
        }
        const classes = this._herois.map((heroi) => heroi.classe);
        if (new Set(classes).size !== classes.length) {
            throw new excecoes_js_1.BatalhaInvalidaError(`${this.nome} não aceita classes repetidas.`);
        }
        const faltando = [];
        for (const [papel, minimo] of Object.entries(regras.papeis)) {
            const quantos = this._herois.filter((heroi) => heroi.papel === papel).length;
            if (quantos < minimo)
                faltando.push(`${minimo} de ${Encontro.nomeDoPapel(papel)}`);
        }
        for (const classe of regras.classesObrigatorias) {
            if (!classes.includes(classe))
                faltando.push(`um ${balanceamento_js_1.CLASSES[classe].nomeExibicao}`);
        }
        if (faltando.length > 0)
            throw new excecoes_js_1.BatalhaInvalidaError(`falta ${faltando.join(', ')} na equipe.`);
    }
    // Equipe dos heróis para uma luta.
    criarEquipeDosHerois() {
        return new Equipe('Heróis', this._herois, this._iaDosHerois);
    }
    // Equipe de inimigos para uma luta.
    criarEquipeDeInimigos(nome, inimigos) {
        return new Equipe(nome, inimigos);
    }
    // Passar do limite de rodadas é derrota dos heróis.
    resultadoNoLimiteDeRodadas(_herois, inimigos) {
        return { vencedora: inimigos, motivo: 'Derrota: os heróis não venceram dentro do limite de rodadas.' };
    }
    // Encerra a partida e entrega o XP.
    concluir(resultado, xpGanho) {
        this.encerrar(resultado);
        if (xpGanho > 0)
            this.registro.registrar('aviso', `Cada herói ganhou ${xpGanho} de XP.`);
        this._aoConcluir(xpGanho, this._herois);
    }
    // Se a equipe vencedora é a dos heróis.
    heroisVenceram(resultado) {
        return resultado.vencedora !== null && resultado.vencedora.membros.some((membro) => this._herois.includes(membro));
    }
    // Nome do papel para mensagens.
    static nomeDoPapel(papel) {
        return { tanque: 'tanque', suporte: 'suporte', dano: 'dano' }[papel];
    }
}
exports.Encontro = Encontro;
// Masmorra: 2 heróis enfrentam 3 estágios seguidos, o último com o chefe.
class Masmorra extends Encontro {
    // Cria a Masmorra.
    constructor(herois, registro, aoConcluir, iaDosHerois = null) {
        super(herois, new cenarios_js_1.CriptaSombria(), registro, aoConcluir, iaDosHerois);
        this._indiceDoEstagio = 0;
        this._xpAcumulado = 0;
    }
    // Nome do modo.
    get nome() {
        return 'Masmorra';
    }
    // Estágio atual, começando em 1.
    get estagioAtual() {
        return this._indiceDoEstagio + 1;
    }
    // Total de estágios.
    get totalDeEstagios() {
        return Masmorra.ESTAGIOS.length;
    }
    // 2 heróis: um tanque e o Curandeiro.
    get regrasDeComposicao() {
        return { quantidade: 2, papeis: { tanque: 1 }, classesObrigatorias: ['Curandeiro'] };
    }
    // Heróis contra o primeiro estágio.
    montarPrimeiraLuta() {
        return this.montarEstagio();
    }
    // Vitória avança de estágio; derrota ou último estágio encerram e entregam o XP.
    aoTerminarLuta(resultado) {
        if (!this.heroisVenceram(resultado)) {
            this.concluir({ vencedora: resultado.vencedora, motivo: `Derrota na Masmorra: ${resultado.motivo}` }, this._xpAcumulado);
            return;
        }
        this._xpAcumulado += balanceamento_js_1.PROGRESSAO.xpPorEstagioDaMasmorra[this._indiceDoEstagio];
        if (this._indiceDoEstagio === Masmorra.ESTAGIOS.length - 1) {
            this.concluir({ vencedora: resultado.vencedora, motivo: 'Masmorra concluída!' }, this._xpAcumulado);
            return;
        }
        this._indiceDoEstagio += 1;
        this.recuperarHerois();
        this.iniciarLuta(...this.montarEstagio());
    }
    // Equipes do estágio atual.
    montarEstagio() {
        const estagio = Masmorra.ESTAGIOS[this._indiceDoEstagio];
        this.registro.registrar('aviso', `${estagio.nome} começa.`);
        return [this.criarEquipeDosHerois(), this.criarEquipeDeInimigos(estagio.nome, estagio.criarInimigos())];
    }
    // Recuperação entre estágios: vivos ganham 15%; caídos voltam com 25%.
    recuperarHerois() {
        for (const heroi of this.herois) {
            const fracao = heroi.estaVivo() ? balanceamento_js_1.MASMORRA.recuperacaoAoVencerEstagio : balanceamento_js_1.MASMORRA.vidaAoReviver;
            heroi.recuperarFracaoDaVida(fracao);
            heroi.prepararNovaLuta();
        }
        this.registro.registrar('cura', 'Os heróis se recuperam antes do próximo estágio.');
    }
}
exports.Masmorra = Masmorra;
// Inimigos de cada estágio. A CALIBRAR.
Masmorra.ESTAGIOS = [
    { nome: 'Estágio 1-1', criarInimigos: () => [new personagens_js_1.Esqueleto('esqueleto-1'), new personagens_js_1.AranhaVenenosa('aranha-1')] },
    { nome: 'Estágio 1-2', criarInimigos: () => [new personagens_js_1.Esqueleto('esqueleto-2'), new personagens_js_1.GolemDePedra('golem-1')] },
    { nome: 'Estágio 1-3 (chefe)', criarInimigos: () => [new personagens_js_1.GuardiaoCaido('guardiao')] },
];
// Raid: 4 heróis contra o Chefe da Raid.
class Raid extends Encontro {
    // Cria a Raid.
    constructor(herois, registro, aoConcluir, iaDosHerois = null) {
        super(herois, new cenarios_js_1.CovilDeBrasas(), registro, aoConcluir, iaDosHerois);
    }
    // Nome do modo.
    get nome() {
        return 'Raid';
    }
    // 4 heróis: 1 tanque, 1 Curandeiro e 2 de dano.
    get regrasDeComposicao() {
        return { quantidade: 4, papeis: { tanque: 1, dano: 2 }, classesObrigatorias: ['Curandeiro'] };
    }
    // Heróis contra o chefe.
    montarPrimeiraLuta() {
        return [this.criarEquipeDosHerois(), this.criarEquipeDeInimigos('Covil de Brasas', [new personagens_js_1.ChefeDaRaid('chefe-raid')])];
    }
    // Vitória dá XP; derrota não.
    aoTerminarLuta(resultado) {
        this.concluir(resultado, this.heroisVenceram(resultado) ? balanceamento_js_1.PROGRESSAO.xpPorRaidVencida : 0);
    }
}
exports.Raid = Raid;

    },
    'cenarios.js': function (module, exports, require) {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CriptaSombria = exports.CovilDeBrasas = exports.ArenaNeutra = exports.CenarioTematico = exports.Cenario = void 0;
// Ambientes de batalha: a base Cenario, seus ganchos e cada ambiente do jogo.
const balanceamento_js_1 = require("./balanceamento.js");
const personagens_js_1 = require("./personagens.js");
// Ambiente de um modo de batalha: cada gancho tem um padrão neutro e cada ambiente sobrescreve só o que muda.
class Cenario {
    // Cria o ambiente com nome e descrição.
    constructor(nome, descricao) {
        this._nome = nome;
        this._descricao = descricao;
    }
    // Nome exibido na tela.
    get nome() {
        return this._nome;
    }
    // Regra do ambiente em uma linha.
    get descricao() {
        return this._descricao;
    }
    // Ajusta a duração de um efeito antes de ele ser guardado no alvo.
    ajustarDuracao(_efeito, turnos) {
        return turnos;
    }
    // Ajusta o dano do atacante depois do `calcularDano()` da classe.
    ajustarDano(_atacante, dano) {
        return dano;
    }
    // Ajusta a iniciativa usada para ordenar a rodada.
    ajustarIniciativa(_combatente, iniciativa, _rodada) {
        return iniciativa;
    }
    // Evento do ambiente no começo da rodada, antes do primeiro turno.
    aoIniciarRodada(_combatentes, _contexto) { }
    // Aviso do ambiente para a faixa da tela, ou null se não há nada a avisar.
    avisoAtual(_rodada) {
        return null;
    }
    // Se a rodada é múltipla do intervalo (rodadas de evento do ambiente).
    static ehRodadaDeEvento(rodada, intervalo) {
        return rodada > 0 && rodada % intervalo === 0;
    }
}
exports.Cenario = Cenario;
// Ambiente temático: um efeito dura mais e uma classe causa mais dano.
class CenarioTematico extends Cenario {
    // Cria o ambiente com o efeito prolongado e a classe favorecida.
    constructor(nome, descricao, efeitoProlongado, turnosExtras, classeFavorecida, bonusDeDano) {
        super(nome, descricao);
        this._efeitoProlongado = efeitoProlongado;
        this._turnosExtras = turnosExtras;
        this._classeFavorecida = classeFavorecida;
        this._bonusDeDano = bonusDeDano;
    }
    // O efeito do ambiente ganha turnos extras; os outros não mudam.
    ajustarDuracao(efeito, turnos) {
        return efeito === this._efeitoProlongado ? turnos + this._turnosExtras : turnos;
    }
    // A classe favorecida causa dano extra.
    ajustarDano(atacante, dano) {
        return this.ehFavorecido(atacante) ? dano * (1 + this._bonusDeDano) : dano;
    }
    // Se o atacante é um herói da classe favorecida.
    ehFavorecido(atacante) {
        return atacante instanceof personagens_js_1.Personagem && atacante.classe === this._classeFavorecida;
    }
}
exports.CenarioTematico = CenarioTematico;
// Ambiente do Duelo: nada muda.
class ArenaNeutra extends Cenario {
    // Cria a Arena de Areia Negra.
    constructor() {
        super(balanceamento_js_1.AMBIENTES.arenaNeutra.nome, balanceamento_js_1.AMBIENTES.arenaNeutra.descricao);
    }
}
exports.ArenaNeutra = ArenaNeutra;
// Ambiente da Raid: erupções periódicas ferem todos; Queimadura dura mais e o Mago causa mais dano.
class CovilDeBrasas extends CenarioTematico {
    // Cria o Covil de Brasas.
    constructor() {
        const dados = balanceamento_js_1.AMBIENTES.covilDeBrasas;
        super(dados.nome, dados.descricao, 'Queimadura', dados.turnosExtrasDeQueimadura, 'Mago', dados.bonusMago);
    }
    // Anuncia a erupção uma rodada antes e a dispara na rodada certa.
    aoIniciarRodada(combatentes, contexto) {
        if (CovilDeBrasas.haveraErupcao(contexto.rodada + 1)) {
            contexto.registro.registrar('aviso', 'O chão do Covil treme: uma erupção vem na próxima rodada!');
        }
        if (CovilDeBrasas.haveraErupcao(contexto.rodada))
            this.entrarEmErupcao(combatentes, contexto);
    }
    // Faixa de aviso: erupção agora ou na próxima rodada.
    avisoAtual(rodada) {
        const dano = balanceamento_js_1.AMBIENTES.covilDeBrasas.danoDaErupcao;
        if (CovilDeBrasas.haveraErupcao(rodada))
            return `Erupção nesta rodada: ${dano} de dano em todos.`;
        if (CovilDeBrasas.haveraErupcao(rodada + 1))
            return `Erupção na próxima rodada: ${dano} de dano em todos.`;
        return null;
    }
    // Se há erupção na rodada.
    static haveraErupcao(rodada) {
        return Cenario.ehRodadaDeEvento(rodada, balanceamento_js_1.AMBIENTES.covilDeBrasas.intervaloDaErupcao);
    }
    // Causa o dano em área da erupção em todos os combatentes vivos.
    entrarEmErupcao(combatentes, contexto) {
        contexto.registro.registrar('aviso', 'Erupção! Brasas jorram do chão do Covil.');
        for (let combatente of combatentes) {
            if (combatente.estaVivo())
                combatente.receberDano(balanceamento_js_1.AMBIENTES.covilDeBrasas.danoDaErupcao, null, contexto, 'area');
        }
    }
}
exports.CovilDeBrasas = CovilDeBrasas;
// Ambiente da Masmorra: nas rodadas de escuridão a ordem se inverte; Sangramento dura mais e o Assassino causa mais dano.
class CriptaSombria extends CenarioTematico {
    // Cria a Cripta Sombria.
    constructor() {
        const dados = balanceamento_js_1.AMBIENTES.criptaSombria;
        super(dados.nome, dados.descricao, 'Sangramento', dados.turnosExtrasDeSangramento, 'Assassino', dados.bonusAssassino);
    }
    // Na escuridão a iniciativa se inverte (os mais lentos agem primeiro); o chefe, senhor da cripta, não é afetado.
    ajustarIniciativa(combatente, iniciativa, rodada) {
        if (!CriptaSombria.estaEscuro(rodada) || combatente instanceof personagens_js_1.Chefe)
            return iniciativa;
        return -iniciativa;
    }
    // Avisa no log quando a escuridão cai.
    aoIniciarRodada(_combatentes, contexto) {
        if (CriptaSombria.estaEscuro(contexto.rodada)) {
            contexto.registro.registrar('aviso', 'As tochas se apagam: na escuridão, os mais lentos agem primeiro (o chefe enxerga no escuro).');
        }
    }
    // Faixa de aviso: escuridão agora ou na próxima rodada.
    avisoAtual(rodada) {
        if (CriptaSombria.estaEscuro(rodada))
            return 'Escuridão: os mais lentos agem primeiro nesta rodada (o chefe enxerga no escuro).';
        if (CriptaSombria.estaEscuro(rodada + 1))
            return 'Escuridão na próxima rodada: a ordem dos turnos vai se inverter.';
        return null;
    }
    // Se a rodada é de escuridão.
    static estaEscuro(rodada) {
        return Cenario.ehRodadaDeEvento(rodada, balanceamento_js_1.AMBIENTES.criptaSombria.intervaloDaEscuridao);
    }
}
exports.CriptaSombria = CriptaSombria;

    },
    'efeitos.js': function (module, exports, require) {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Veneno = exports.Sangramento = exports.ReducaoDeDano = exports.Queimadura = exports.Provocacao = exports.GerenciadorDeEfeitos = exports.Esquiva = exports.EfeitoMarcaDaCinza = exports.EfeitoIntocavel = exports.EfeitoFrenesi = exports.EfeitoDeDanoContinuo = exports.Atordoamento = exports.Efeito = void 0;
// Efeitos de status (venenos, bônus, provocação...) e quem cuida deles em cada combatente.
const balanceamento_js_1 = require("./balanceamento.js");
// Efeito temporário sobre um combatente (status negativo ou bônus).
class Efeito {
    // Cria o efeito com duração e quem aplicou.
    constructor(duracao, aplicador) {
        this._ignorarProximaReducao = false;
        this._duracao = duracao;
        this._aplicador = aplicador;
    }
    // Turnos restantes.
    get duracao() {
        return this._duracao;
    }
    // Define os turnos restantes, respeitando o máximo do efeito.
    set duracao(turnos) {
        this._duracao = Math.min(turnos, this.duracaoMaxima);
    }
    // Quem aplicou o efeito.
    get aplicador() {
        return this._aplicador;
    }
    // Troca quem aplicou o efeito (ex.: o provocador mais recente vence).
    trocarAplicador(combatente) {
        this._aplicador = combatente;
    }
    // Quantidade de cargas acumuladas.
    get cargas() {
        return 1;
    }
    // Se o efeito causa dano no início do turno (Veneno, Queimadura, Sangramento).
    get ehDanoContinuo() {
        return false;
    }
    // Se o Purificar remove este efeito.
    get removivelPorPurificar() {
        return false;
    }
    // Se o efeito ainda vale.
    get estaAtivo() {
        return this._duracao > 0;
    }
    // Teto de duração do efeito.
    get duracaoMaxima() {
        return Number.POSITIVE_INFINITY;
    }
    // Marca que o efeito foi aplicado no turno do próprio portador, que não conta para a duração.
    marcarAplicadoNoProprioTurno() {
        this._ignorarProximaReducao = true;
    }
    // Tira 1 turno de duração no fim do turno do portador.
    reduzirDuracao() {
        if (this._ignorarProximaReducao) {
            this._ignorarProximaReducao = false;
            return;
        }
        this._duracao -= 1;
    }
    // Regra ao aplicar o mesmo efeito de novo.
    reaplicar(novo) {
        this.duracao = Math.max(this._duracao, novo.duracao);
    }
    // Ação no início do turno do portador (passo 2 do turno).
    aoIniciarTurno(_portador, _contexto) { }
    // Ação quando a duração acaba naturalmente, sem ter sido removido.
    aoExpirar(_portador, _contexto) { }
    // Bônus de ataque concedido, como fração (0,3 = +30%).
    bonusDeAtaque() {
        return 0;
    }
    // Redução do dano recebido, como fração (0,15 = −15%).
    reducaoDeDano() {
        return 0;
    }
    // Multiplicador da cura recebida (1 = sem mudança).
    modificadorDeCura() {
        return 1;
    }
}
exports.Efeito = Efeito;
// Stun: o portador perde a próxima ação.
class Atordoamento extends Efeito {
    // Cria o Stun.
    constructor(aplicador) {
        super(balanceamento_js_1.EFEITOS.atordoamento.duracao, aplicador);
    }
    // Nome do efeito.
    get nome() {
        return 'Atordoado';
    }
    // Reaplicar não acumula nem renova.
    reaplicar() { }
}
exports.Atordoamento = Atordoamento;
// Base dos efeitos que causam dano no início do turno do portador.
class EfeitoDeDanoContinuo extends Efeito {
    // Efeitos de dano contínuo sempre se identificam como tal.
    get ehDanoContinuo() {
        return true;
    }
    // O Purificar remove qualquer dano contínuo.
    get removivelPorPurificar() {
        return true;
    }
    // Causa o dano do turno no portador (passo 2 do turno).
    aoIniciarTurno(portador, contexto) {
        contexto.registro.registrar('dano', `${this.nome} causa dano em ${portador.nome}.`);
        portador.receberDano(this.danoPorTurno(), this.aplicador, contexto, 'continuo');
    }
}
exports.EfeitoDeDanoContinuo = EfeitoDeDanoContinuo;
// Frenesi: ataque +30% enquanto durar.
class EfeitoFrenesi extends Efeito {
    // Cria o Frenesi.
    constructor(aplicador) {
        super(balanceamento_js_1.EFEITOS.frenesi.duracao, aplicador);
    }
    // Nome do efeito.
    get nome() {
        return 'Frenesi';
    }
    // Bônus de ataque do Frenesi.
    bonusDeAtaque() {
        return balanceamento_js_1.EFEITOS.frenesi.bonusDeAtaque;
    }
}
exports.EfeitoFrenesi = EfeitoFrenesi;
// Intocável: o portador não sofre dano de ataques (diretos ou em área) enquanto durar.
class EfeitoIntocavel extends Efeito {
    // Cria o Intocável.
    constructor(aplicador) {
        super(balanceamento_js_1.EFEITOS.intocavel.duracao, aplicador);
    }
    // Nome do efeito.
    get nome() {
        return 'Intocável';
    }
}
exports.EfeitoIntocavel = EfeitoIntocavel;
// Marca da Cinza: se não for purificada, explode em todo o grupo do herói.
class EfeitoMarcaDaCinza extends Efeito {
    // Cria a Marca da Cinza.
    constructor(aplicador) {
        super(balanceamento_js_1.EFEITOS.marcaDaCinza.duracao, aplicador);
    }
    // Nome do efeito.
    get nome() {
        return 'Marca da Cinza';
    }
    // Só o Purificar salva o grupo.
    get removivelPorPurificar() {
        return true;
    }
    // A marca explode em todo o grupo do portador.
    aoExpirar(portador, contexto) {
        contexto.registro.registrar('aviso', `A Marca da Cinza em ${portador.nome} explode!`);
        for (const aliado of contexto.aliadosDe(portador)) {
            aliado.receberDano(balanceamento_js_1.EFEITOS.marcaDaCinza.dano, this.aplicador, contexto, 'area');
        }
    }
}
exports.EfeitoMarcaDaCinza = EfeitoMarcaDaCinza;
// Esquiva (Passo Sombrio): desvia do próximo ataque direto e então some.
class Esquiva extends Efeito {
    // Cria a Esquiva.
    constructor(aplicador) {
        super(balanceamento_js_1.EFEITOS.esquiva.duracao, aplicador);
    }
    // Nome do efeito.
    get nome() {
        return 'Esquiva';
    }
}
exports.Esquiva = Esquiva;
// Guarda e administra os efeitos de um combatente.
class GerenciadorDeEfeitos {
    // Cria o gerenciador do combatente.
    constructor(portador) {
        this._efeitos = [];
        this._portador = portador;
    }
    // Efeitos que ainda valem.
    get ativos() {
        return this._efeitos.filter((efeito) => efeito.estaAtivo);
    }
    // Aplica um efeito no portador.
    aplicar(efeito, contexto) {
        if (!this._portador.estaVivo())
            return false;
        if (!this._portador.podeReceber(efeito)) {
            contexto.registro.registrar('efeito', `${this._portador.nome} é imune a ${efeito.nome}.`);
            return false;
        }
        efeito.duracao = contexto.cenario.ajustarDuracao(efeito.nome, efeito.duracao);
        const existente = this.buscar(efeito.nome);
        const alvo = existente ?? efeito;
        if (existente) {
            existente.reaplicar(efeito);
        }
        else {
            this.remover(efeito.nome);
            this._efeitos.push(efeito);
        }
        if (contexto.combatenteDaVez === this._portador)
            alvo.marcarAplicadoNoProprioTurno();
        contexto.registro.registrar('efeito', `${this._portador.nome} recebe ${efeito.nome} (${alvo.duracao} turno(s)).`);
        return true;
    }
    // Se o portador tem o efeito ativo.
    possui(nome) {
        return this.buscar(nome) !== undefined;
    }
    // Busca um efeito ativo pelo nome.
    buscar(nome) {
        return this.ativos.find((efeito) => efeito.nome === nome);
    }
    // Remove um efeito sem disparar a ação de expirar.
    remover(nome) {
        this._efeitos = this._efeitos.filter((efeito) => efeito.nome !== nome);
    }
    // Remove todos os efeitos que o Purificar alcança.
    purificar() {
        const removidos = this.ativos.filter((efeito) => efeito.removivelPorPurificar).map((efeito) => efeito.nome);
        this._efeitos = this._efeitos.filter((efeito) => !efeito.removivelPorPurificar);
        return removidos;
    }
    // Quem está provocando o portador agora, se alguém estiver.
    provocadorAtual() {
        return this.buscar('Provocado')?.aplicador ?? null;
    }
    // Soma dos bônus de ataque de todos os efeitos.
    bonusDeAtaque() {
        let soma = 0;
        for (let efeito of this.ativos) {
            soma += efeito.bonusDeAtaque();
        }
        return soma;
    }
    // Soma das reduções de dano de todos os efeitos.
    reducaoDeDano() {
        let soma = 0;
        for (let efeito of this.ativos) {
            soma += efeito.reducaoDeDano();
        }
        return soma;
    }
    // Produto dos modificadores de cura de todos os efeitos.
    modificadorDeCura() {
        let produto = 1;
        for (let efeito of this.ativos) {
            produto *= efeito.modificadorDeCura();
        }
        return produto;
    }
    // Passo 2 do turno: cada efeito age no início do turno (dano contínuo).
    aoIniciarTurno(contexto) {
        for (const efeito of [...this.ativos]) {
            if (!this._portador.estaVivo())
                return;
            efeito.aoIniciarTurno(this._portador, contexto);
        }
    }
    // Passo 6 do turno: reduz a duração de todos e dispara a ação de quem expirou.
    aoFinalizarTurno(contexto) {
        const expirados = [];
        for (const efeito of this.ativos) {
            efeito.reduzirDuracao();
            if (!efeito.estaAtivo)
                expirados.push(efeito);
        }
        this._efeitos = this._efeitos.filter((efeito) => efeito.estaAtivo);
        for (const efeito of expirados) {
            contexto.registro.registrar('efeito', `${efeito.nome} expirou em ${this._portador.nome}.`);
            efeito.aoExpirar(this._portador, contexto);
        }
    }
    // Remove todos os efeitos (entre estágios da Masmorra).
    limpar() {
        this._efeitos = [];
    }
}
exports.GerenciadorDeEfeitos = GerenciadorDeEfeitos;
// Provocado: o portador só pode atacar quem o provocou, em ataques de alvo único.
class Provocacao extends Efeito {
    // Cria a provocação.
    constructor(provocador) {
        super(balanceamento_js_1.EFEITOS.provocacao.duracao, provocador);
    }
    // Nome do efeito.
    get nome() {
        return 'Provocado';
    }
    // Quem provocou o portador.
    get provocador() {
        return this.aplicador;
    }
    // Deixa de valer quando o provocador morre.
    get estaAtivo() {
        return super.estaAtivo && this.aplicador !== null && this.aplicador.estaVivo();
    }
    // O provocador mais recente assume, e a duração é renovada.
    reaplicar(novo) {
        this.trocarAplicador(novo.aplicador);
        super.reaplicar(novo);
    }
}
exports.Provocacao = Provocacao;
// Queimadura: 8 de dano por turno.
class Queimadura extends EfeitoDeDanoContinuo {
    // Cria a Queimadura.
    constructor(aplicador, duracao = balanceamento_js_1.EFEITOS.queimadura.duracao) {
        super(duracao, aplicador);
    }
    // Nome do efeito.
    get nome() {
        return 'Queimadura';
    }
    // Dano fixo por turno.
    danoPorTurno() {
        return balanceamento_js_1.EFEITOS.queimadura.dano;
    }
    // A Queimadura nunca passa do teto de turnos.
    get duracaoMaxima() {
        return balanceamento_js_1.EFEITOS.queimadura.duracaoMaxima;
    }
}
exports.Queimadura = Queimadura;
// Reduz o dano recebido em uma fração (Grito de Guerra, Chamado Sagrado).
class ReducaoDeDano extends Efeito {
    // Cria a redução de dano.
    constructor(percentual, duracao, aplicador) {
        super(duracao, aplicador);
        this._percentual = percentual;
    }
    // Nome do efeito.
    get nome() {
        return 'Redução de dano';
    }
    // Fração de dano reduzida.
    reducaoDeDano() {
        return this._percentual;
    }
    // Mantém a maior redução e renova a duração.
    reaplicar(novo) {
        this._percentual = Math.max(this._percentual, novo.reducaoDeDano());
        super.reaplicar(novo);
    }
}
exports.ReducaoDeDano = ReducaoDeDano;
// Sangramento: 6 de dano por turno e corta pela metade a cura recebida enquanto durar.
class Sangramento extends EfeitoDeDanoContinuo {
    // Cria o Sangramento.
    constructor(aplicador) {
        super(balanceamento_js_1.EFEITOS.sangramento.duracao, aplicador);
    }
    // Nome do efeito.
    get nome() {
        return 'Sangramento';
    }
    // Dano fixo por turno.
    danoPorTurno() {
        return balanceamento_js_1.EFEITOS.sangramento.dano;
    }
    // A cura recebida cai pela metade.
    modificadorDeCura() {
        return balanceamento_js_1.EFEITOS.sangramento.modificadorDeCura;
    }
}
exports.Sangramento = Sangramento;
// Veneno: dano por turno igual a 5 × cargas, até 3 cargas.
class Veneno extends EfeitoDeDanoContinuo {
    // Cria o Veneno.
    constructor(aplicador) {
        super(balanceamento_js_1.EFEITOS.veneno.duracao, aplicador);
        this._cargas = 1;
    }
    // Nome do efeito.
    get nome() {
        return 'Veneno';
    }
    // Cargas acumuladas.
    get cargas() {
        return this._cargas;
    }
    // Dano do turno, proporcional às cargas.
    danoPorTurno() {
        return balanceamento_js_1.EFEITOS.veneno.danoPorCarga * this._cargas;
    }
    // Soma uma carga (até o máximo) e renova a duração.
    reaplicar(novo) {
        this._cargas = Math.min(balanceamento_js_1.EFEITOS.veneno.cargasMaximas, this._cargas + 1);
        super.reaplicar(novo);
    }
}
exports.Veneno = Veneno;

    },
    'excecoes.js': function (module, exports, require) {
"use strict";
// Erros de regra do jogo, com mensagem pronta para mostrar na tela.
Object.defineProperty(exports, "__esModule", { value: true });
exports.JogadorNaoEncontradoError = exports.JogadorDuplicadoError = exports.JogadorDerrotadoError = exports.HabilidadeEmRecargaError = exports.BatalhaInvalidaError = exports.AcaoInvalidaError = exports.ArenaError = void 0;
// Base de todas as exceções do jogo.
class ArenaError extends Error {
    // Cria a exceção com a mensagem que será exibida na tela.
    constructor(mensagem) {
        super(mensagem);
        this.name = new.target.name;
    }
}
exports.ArenaError = ArenaError;
// Lançada quando uma ação não pode ser feita agora (alvo errado, vida insuficiente, fora do turno).
class AcaoInvalidaError extends ArenaError {
    // Cria o erro com o motivo da recusa.
    constructor(motivo) {
        super(`Ação inválida: ${motivo}`);
    }
}
exports.AcaoInvalidaError = AcaoInvalidaError;
// Lançada quando a equipe ou o modo de batalha não cumpre as regras de montagem.
class BatalhaInvalidaError extends ArenaError {
    // Cria o erro com o motivo da batalha inválida.
    constructor(motivo) {
        super(`Batalha inválida: ${motivo}`);
    }
}
exports.BatalhaInvalidaError = BatalhaInvalidaError;
// Lançada ao usar uma habilidade que ainda está em recarga.
class HabilidadeEmRecargaError extends ArenaError {
    // Cria o erro com os turnos que faltam.
    constructor(habilidade, turnosRestantes) {
        super(`${habilidade} está em recarga: faltam ${turnosRestantes} turno(s).`);
        this._turnosRestantes = turnosRestantes;
    }
    // Turnos que faltam para a habilidade ficar disponível.
    get turnosRestantes() {
        return this._turnosRestantes;
    }
}
exports.HabilidadeEmRecargaError = HabilidadeEmRecargaError;
// Lançada quando um combatente derrotado tenta agir ou é escolhido como alvo.
class JogadorDerrotadoError extends ArenaError {
    // Cria o erro com o nome do derrotado.
    constructor(nome) {
        super(`${nome} já foi derrotado. Escolha outro alvo ou outra ação.`);
    }
}
exports.JogadorDerrotadoError = JogadorDerrotadoError;
// Lançada ao cadastrar uma conta com ID já usado ou uma classe que a conta já possui.
class JogadorDuplicadoError extends ArenaError {
    // Cria o erro dizendo o que foi duplicado.
    constructor(descricao) {
        super(`Cadastro duplicado: já existe ${descricao}.`);
    }
}
exports.JogadorDuplicadoError = JogadorDuplicadoError;
// Lançada quando um ID de conta, personagem ou alvo não existe.
class JogadorNaoEncontradoError extends ArenaError {
    // Cria o erro com o ID procurado.
    constructor(identificador) {
        super(`Não encontramos "${identificador}". Confira o ID digitado.`);
    }
}
exports.JogadorNaoEncontradoError = JogadorNaoEncontradoError;

    },
    'habilidades.js': function (module, exports, require) {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.MarteloDoJulgamento = exports.Intocavel = exports.ChamadoSagrado = exports.RaioArcano = exports.ChuvaDeMeteoros = exports.BolaDeFogo = exports.SoproFlamejante = exports.Picada = exports.PancadaSismica = exports.MarcaDaCinza = exports.LaminaEnferrujada = exports.GolpeEsmagador = exports.GolpeDevastador = exports.GritoDeGuerra = exports.GolpeDilacerante = exports.GolpeAtordoante = exports.GolpeTelegrafado = exports.Purificar = exports.CuraEmGrupo = exports.Cura = exports.HabilidadeDeCura = exports.Redemoinho = exports.GolpeBrutal = exports.Frenesi = exports.AtaqueBasico = exports.PassoSombrio = exports.LaminaEnvenenada = exports.GolpePelasCostas = exports.HabilidadeDeDano = exports.Habilidade = void 0;
// Habilidades dos heróis e dos inimigos.
const balanceamento_js_1 = require("./balanceamento.js");
const excecoes_js_1 = require("./excecoes.js");
const efeitos_js_1 = require("./efeitos.js");
// Base abstrata das habilidades, controladas por recarga em turnos (sem energia).
class Habilidade {
    // Cria a habilidade com os dados da ficha.
    constructor(dados, tipoAlvo) {
        this._recargaAtual = 0;
        this._dados = dados;
        this._tipoAlvo = tipoAlvo;
    }
    // Nome exibido no botão.
    get nome() {
        return this._dados.nome;
    }
    // Descrição exibida na tela.
    get descricao() {
        return this._dados.descricao;
    }
    // Dano ou cura base da habilidade.
    get valor() {
        return this._dados.valor;
    }
    // Recarga total, em turnos.
    get recarga() {
        return this._dados.recarga;
    }
    // Turnos que faltam para poder usar de novo.
    get recargaAtual() {
        return this._recargaAtual;
    }
    // Nível mínimo do herói para usar.
    get nivelDeDesbloqueio() {
        return this._dados.nivel;
    }
    // Quem a habilidade atinge.
    get tipoAlvo() {
        return this._tipoAlvo;
    }
    // Categoria para a IA.
    get categoria() {
        return 'dano';
    }
    // Se o jogador precisa escolher um alvo.
    get exigeAlvo() {
        return this._tipoAlvo === 'inimigo' || this._tipoAlvo === 'aliado';
    }
    // Se a recarga já zerou.
    get disponivel() {
        return this._recargaAtual === 0;
    }
    // Usa a habilidade (Template Method).
    executar(usuario, alvo, contexto) {
        this.validar(usuario, alvo, contexto);
        const alvos = this.resolverAlvos(usuario, alvo, contexto);
        if (this._tipoAlvo === 'inimigo' && alvo)
            usuario.definirAlvoAtual(alvo);
        const complemento = this.exigeAlvo && alvo ? ` em ${alvo.nome}` : '';
        contexto.registro.registrar('acao', `${usuario.nome} usa ${this.nome}${complemento}.`);
        this.efetuar(usuario, alvos, contexto);
        this._recargaAtual = this.recarga;
        usuario.aoFinalizarAcao(contexto);
    }
    // Diz se vale a pena usar agora e em quem.
    sugerirAlvo(usuario, contexto) {
        if (!this.exigeAlvo)
            return { alvo: null };
        if (this._tipoAlvo === 'aliado')
            return { alvo: usuario };
        const provocador = usuario.efeitos.provocadorAtual();
        if (provocador && provocador.estaVivo())
            return { alvo: provocador };
        const inimigos = contexto.inimigosDe(usuario);
        if (inimigos.length === 0)
            return null;
        let escolhido = inimigos[0];
        for (let inimigo of inimigos) {
            if (this.categoria === 'dano' && inimigo.vida < escolhido.vida) {
                escolhido = inimigo;
            }
            if (this.categoria !== 'dano' && inimigo.ataque > escolhido.ataque) {
                escolhido = inimigo;
            }
        }
        return { alvo: escolhido };
    }
    // Motivo de a habilidade não poder ser usada agora, para a tela mostrar.
    motivoDeIndisponibilidade(usuario) {
        if (!usuario.estaVivo())
            return `${usuario.nome} foi derrotado.`;
        if (!this.disponivel)
            return `Em recarga: ${this._recargaAtual} turno(s).`;
        return this.motivoProprioDeIndisponibilidade(usuario);
    }
    // Alvos que o jogador pode escolher agora.
    alvosValidos(usuario, contexto) {
        if (this._tipoAlvo === 'aliado')
            return contexto.aliadosDe(usuario);
        if (this._tipoAlvo !== 'inimigo')
            return [];
        const provocador = usuario.efeitos.provocadorAtual();
        return provocador && provocador.estaVivo() ? [provocador] : contexto.inimigosDe(usuario);
    }
    // Passo 1 do turno: a recarga cai 1, sem ficar negativa.
    reduzirRecarga() {
        this._recargaAtual = Math.max(0, this._recargaAtual - 1);
    }
    // Zera a recarga (nova luta).
    reiniciarRecarga() {
        this._recargaAtual = 0;
    }
    // Regra extra de uso da subclasse (ex.: vida mínima do Frenesi).
    motivoProprioDeIndisponibilidade(_usuario) {
        return null;
    }
    // Valida recarga, usuário, alvo, lado do alvo e provocação.
    validar(usuario, alvo, contexto) {
        if (!usuario.estaVivo())
            throw new excecoes_js_1.JogadorDerrotadoError(usuario.nome);
        if (!this.disponivel)
            throw new excecoes_js_1.HabilidadeEmRecargaError(this.nome, this._recargaAtual);
        const motivo = this.motivoProprioDeIndisponibilidade(usuario);
        if (motivo)
            throw new excecoes_js_1.AcaoInvalidaError(motivo);
        if (!this.exigeAlvo)
            return;
        if (!alvo)
            throw new excecoes_js_1.AcaoInvalidaError(`escolha um alvo para ${this.nome}.`);
        if (!alvo.estaVivo())
            throw new excecoes_js_1.JogadorDerrotadoError(alvo.nome);
        const validos = this.alvosValidos(usuario, contexto);
        if (!validos.includes(alvo)) {
            const provocador = usuario.efeitos.provocadorAtual();
            throw new excecoes_js_1.AcaoInvalidaError(provocador && this._tipoAlvo === 'inimigo'
                ? `${usuario.nome} está provocado e só pode atacar ${provocador.nome}.`
                : `${alvo.nome} não é um alvo válido para ${this.nome}.`);
        }
    }
    // Lista os alvos reais conforme o tipo de alvo.
    resolverAlvos(usuario, alvo, contexto) {
        switch (this._tipoAlvo) {
            case 'inimigo':
            case 'aliado':
                return alvo ? [alvo] : [];
            case 'todosInimigos':
                return contexto.inimigosDe(usuario);
            case 'todosAliados':
                return contexto.aliadosDe(usuario);
            case 'proprio':
                return [usuario];
        }
    }
}
exports.Habilidade = Habilidade;
// Habilidade que causa dano em um inimigo ou em todos eles.
class HabilidadeDeDano extends Habilidade {
    // Cria a habilidade de dano.
    constructor(dados, tipoAlvo = 'inimigo', ignoraDefesa = false) {
        super(dados, tipoAlvo);
        this._ignoraDefesa = ignoraDefesa;
    }
    // Ataca cada alvo e, se ele sobreviver, aplica os efeitos da habilidade.
    efetuar(usuario, alvos, contexto) {
        const tipo = this.tipoAlvo === 'todosInimigos' ? 'area' : 'direto';
        for (const alvo of alvos) {
            if (!alvo.estaVivo())
                continue;
            usuario.atacar(alvo, this.danoBase(usuario), contexto, { ignoraDefesa: this._ignoraDefesa, tipo, habilidade: this });
            if (alvo.estaVivo())
                this.aplicarEfeitosNoAlvo(usuario, alvo, contexto);
        }
    }
    // Dano bruto antes das passivas.
    danoBase(_usuario) {
        return this.valor;
    }
    // Status aplicado depois do dano.
    aplicarEfeitosNoAlvo(_usuario, _alvo, _contexto) { }
}
exports.HabilidadeDeDano = HabilidadeDeDano;
// Assassino: dano alto.
class GolpePelasCostas extends HabilidadeDeDano {
    // Cria o Golpe pelas Costas.
    constructor() {
        super(balanceamento_js_1.HABILIDADES.golpePelasCostas);
    }
}
exports.GolpePelasCostas = GolpePelasCostas;
// Assassino: causa dano e aplica uma carga de Veneno.
class LaminaEnvenenada extends HabilidadeDeDano {
    // Cria a Lâmina Envenenada.
    constructor() {
        super(balanceamento_js_1.HABILIDADES.laminaEnvenenada);
    }
    // Aplica o Veneno.
    aplicarEfeitosNoAlvo(usuario, alvo, contexto) {
        alvo.efeitos.aplicar(new efeitos_js_1.Veneno(usuario), contexto);
    }
}
exports.LaminaEnvenenada = LaminaEnvenenada;
// Assassino (nível 2): desvia do próximo ataque direto.
class PassoSombrio extends Habilidade {
    // Cria o Passo Sombrio.
    constructor() {
        super(balanceamento_js_1.HABILIDADES.passoSombrio, 'proprio');
    }
    // Categoria para a IA.
    get categoria() {
        return 'defesa';
    }
    // A IA só usa quando está abaixo da metade da vida.
    sugerirAlvo(usuario) {
        return usuario.fracaoDeVida < 0.5 ? { alvo: null } : null;
    }
    // Aplica a Esquiva.
    efetuar(usuario, _alvos, contexto) {
        usuario.efeitos.aplicar(new efeitos_js_1.Esquiva(usuario), contexto);
    }
}
exports.PassoSombrio = PassoSombrio;
// Ataque básico: sem recarga, dano bruto igual ao Ataque do combatente.
class AtaqueBasico extends HabilidadeDeDano {
    // Cria o ataque básico.
    constructor() {
        super({ nome: 'Ataque básico', descricao: 'Ataque simples, sem recarga.', recarga: 0, valor: 0, nivel: 1 });
    }
    // O dano bruto é o Ataque de quem usa.
    danoBase(usuario) {
        return usuario.ataque;
    }
}
exports.AtaqueBasico = AtaqueBasico;
// Bárbaro: custa 10 de vida e dá +30% de ataque por 2 turnos.
class Frenesi extends Habilidade {
    // Cria o Frenesi.
    constructor() {
        super(balanceamento_js_1.HABILIDADES.frenesi, 'proprio');
    }
    // Categoria para a IA.
    get categoria() {
        return 'bonus';
    }
    // A IA só usa se o custo não deixar o Bárbaro perto de cair.
    sugerirAlvo(usuario) {
        return usuario.vida > balanceamento_js_1.EFEITOS.frenesi.custoDeVida * 3 ? { alvo: null } : null;
    }
    // Paga o custo e entra em frenesi.
    efetuar(usuario, _alvos, contexto) {
        usuario.sacrificarVida(balanceamento_js_1.EFEITOS.frenesi.custoDeVida);
        contexto.registro.registrar('dano', `${usuario.nome} paga ${balanceamento_js_1.EFEITOS.frenesi.custoDeVida} de vida pelo Frenesi.`);
        usuario.efeitos.aplicar(new efeitos_js_1.EfeitoFrenesi(usuario), contexto);
    }
    // O Frenesi nunca mata: com vida igual ou menor que o custo, é recusado.
    motivoProprioDeIndisponibilidade(usuario) {
        return usuario.vida <= balanceamento_js_1.EFEITOS.frenesi.custoDeVida
            ? `Frenesi custa ${balanceamento_js_1.EFEITOS.frenesi.custoDeVida} de vida e ${usuario.nome} tem só ${usuario.vida}.`
            : null;
    }
}
exports.Frenesi = Frenesi;
// Bárbaro: dano alto em um alvo.
class GolpeBrutal extends HabilidadeDeDano {
    // Cria o Golpe Brutal.
    constructor() {
        super(balanceamento_js_1.HABILIDADES.golpeBrutal);
    }
}
exports.GolpeBrutal = GolpeBrutal;
// Bárbaro (nível 2): dano em todos os inimigos.
class Redemoinho extends HabilidadeDeDano {
    // Cria o Redemoinho.
    constructor() {
        super(balanceamento_js_1.HABILIDADES.redemoinho, 'todosInimigos');
    }
}
exports.Redemoinho = Redemoinho;
// Fração de vida abaixo da qual a IA considera que vale curar.
const LIMITE_PARA_CURAR = 0.8;
// Habilidade que cura um aliado ou todos os aliados.
class HabilidadeDeCura extends Habilidade {
    // Cria a habilidade de cura.
    constructor(dados, tipoAlvo) {
        super(dados, tipoAlvo);
    }
    // Categoria para a IA.
    get categoria() {
        return 'cura';
    }
    // Sugere o aliado com menor fração de vida, se ele estiver ferido o bastante.
    sugerirAlvo(usuario, contexto) {
        let maisFerido = null;
        for (let aliado of contexto.aliadosDe(usuario)) {
            if (maisFerido === null || aliado.fracaoDeVida < maisFerido.fracaoDeVida) {
                maisFerido = aliado;
            }
        }
        if (!maisFerido || maisFerido.fracaoDeVida >= LIMITE_PARA_CURAR)
            return null;
        return { alvo: this.exigeAlvo ? maisFerido : null };
    }
    // Cura cada alvo vivo pelo valor da ficha.
    efetuar(usuario, alvos, contexto) {
        alvos.filter((alvo) => alvo.estaVivo()).forEach((alvo) => usuario.curar(alvo, this.valor, contexto));
    }
}
exports.HabilidadeDeCura = HabilidadeDeCura;
// Curandeiro: cura um aliado ou a si mesmo.
class Cura extends HabilidadeDeCura {
    // Cria a Cura.
    constructor() {
        super(balanceamento_js_1.HABILIDADES.cura, 'aliado');
    }
}
exports.Cura = Cura;
// Curandeiro (nível 2): cura todos os aliados.
class CuraEmGrupo extends HabilidadeDeCura {
    // Cria a Cura em Grupo.
    constructor() {
        super(balanceamento_js_1.HABILIDADES.curaEmGrupo, 'todosAliados');
    }
}
exports.CuraEmGrupo = CuraEmGrupo;
// Curandeiro: remove Veneno, Queimadura, Sangramento e a Marca da Cinza.
class Purificar extends Habilidade {
    // Cria o Purificar.
    constructor() {
        super(balanceamento_js_1.HABILIDADES.purificar, 'aliado');
    }
    // Categoria para a IA.
    get categoria() {
        return 'purificacao';
    }
    // Sugere o aliado marcado pela Marca da Cinza; senão, qualquer aliado com efeito removível.
    sugerirAlvo(usuario, contexto) {
        const aliados = contexto.aliadosDe(usuario);
        const marcado = aliados.find((aliado) => aliado.efeitos.possui('Marca da Cinza'));
        const afetado = marcado ?? aliados.find((aliado) => aliado.efeitos.ativos.some((efeito) => efeito.removivelPorPurificar));
        return afetado ? { alvo: afetado } : null;
    }
    // Remove os efeitos e registra o que saiu.
    efetuar(_usuario, alvos, contexto) {
        for (const alvo of alvos) {
            const removidos = alvo.efeitos.purificar();
            const texto = removidos.length > 0 ? removidos.join(', ') : 'nada para remover';
            contexto.registro.registrar('efeito', `Purificar em ${alvo.nome}: ${texto}.`);
        }
    }
}
exports.Purificar = Purificar;
// Golpe forte de chefe: é anunciado no fim do turno anterior e resolvido no turno seguinte.
class GolpeTelegrafado extends HabilidadeDeDano {
    // Cria o golpe telegrafado.
    constructor(dados) {
        super(dados, 'inimigo');
    }
}
exports.GolpeTelegrafado = GolpeTelegrafado;
// Guerreiro: causa dano e atordoa o alvo por 1 turno.
class GolpeAtordoante extends HabilidadeDeDano {
    // Cria o Golpe Atordoante.
    constructor() {
        super(balanceamento_js_1.HABILIDADES.golpeAtordoante);
    }
    // Categoria para a IA.
    get categoria() {
        return 'controle';
    }
    // Aplica o Stun.
    aplicarEfeitosNoAlvo(usuario, alvo, contexto) {
        alvo.efeitos.aplicar(new efeitos_js_1.Atordoamento(usuario), contexto);
    }
}
exports.GolpeAtordoante = GolpeAtordoante;
// Guerreiro (nível 2): causa dano e aplica Sangramento.
class GolpeDilacerante extends HabilidadeDeDano {
    // Cria o Golpe Dilacerante.
    constructor() {
        super(balanceamento_js_1.HABILIDADES.golpeDilacerante);
    }
    // Aplica o Sangramento.
    aplicarEfeitosNoAlvo(usuario, alvo, contexto) {
        alvo.efeitos.aplicar(new efeitos_js_1.Sangramento(usuario), contexto);
    }
}
exports.GolpeDilacerante = GolpeDilacerante;
// Guerreiro: provoca todos os inimigos por 2 turnos e reduz o próprio dano recebido em 15%.
class GritoDeGuerra extends Habilidade {
    // Cria o Grito de Guerra.
    constructor() {
        super(balanceamento_js_1.HABILIDADES.gritoDeGuerra, 'todosInimigos');
    }
    // Categoria para a IA.
    get categoria() {
        return 'provocacao';
    }
    // Provoca cada inimigo e protege o Guerreiro.
    efetuar(usuario, alvos, contexto) {
        alvos.forEach((inimigo) => inimigo.efeitos.aplicar(new efeitos_js_1.Provocacao(usuario), contexto));
        const { percentual, duracao } = balanceamento_js_1.EFEITOS.reducaoGritoDeGuerra;
        usuario.efeitos.aplicar(new efeitos_js_1.ReducaoDeDano(percentual, duracao, usuario), contexto);
    }
}
exports.GritoDeGuerra = GritoDeGuerra;
// Guardião Caído: golpe telegrafado em um alvo.
class GolpeDevastador extends GolpeTelegrafado {
    // Cria o Golpe Devastador.
    constructor() {
        super(balanceamento_js_1.HABILIDADES.golpeDevastador);
    }
}
exports.GolpeDevastador = GolpeDevastador;
// Chefe da Raid: golpe telegrafado em um alvo.
class GolpeEsmagador extends GolpeTelegrafado {
    // Cria o Golpe Esmagador.
    constructor() {
        super(balanceamento_js_1.HABILIDADES.golpeEsmagador);
    }
}
exports.GolpeEsmagador = GolpeEsmagador;
// Esqueleto: ataque que causa Sangramento.
class LaminaEnferrujada extends HabilidadeDeDano {
    // Cria a Lâmina Enferrujada.
    constructor() {
        super(balanceamento_js_1.HABILIDADES.laminaEnferrujada);
    }
    // Aplica o Sangramento.
    aplicarEfeitosNoAlvo(usuario, alvo, contexto) {
        alvo.efeitos.aplicar(new efeitos_js_1.Sangramento(usuario), contexto);
    }
}
exports.LaminaEnferrujada = LaminaEnferrujada;
// Chefe da Raid: marca um herói; se não for purificado em 2 turnos, a marca explode no grupo.
class MarcaDaCinza extends Habilidade {
    // Cria a Marca da Cinza.
    constructor() {
        super(balanceamento_js_1.HABILIDADES.marcaDaCinza, 'inimigo');
    }
    // Categoria para a IA.
    get categoria() {
        return 'controle';
    }
    // Marca o alvo.
    efetuar(usuario, alvos, contexto) {
        alvos.forEach((alvo) => alvo.efeitos.aplicar(new efeitos_js_1.EfeitoMarcaDaCinza(usuario), contexto));
    }
}
exports.MarcaDaCinza = MarcaDaCinza;
// Golem de Pedra: dano em todos os heróis.
class PancadaSismica extends HabilidadeDeDano {
    // Cria a Pancada Sísmica.
    constructor() {
        super(balanceamento_js_1.HABILIDADES.pancadaSismica, 'todosInimigos');
    }
}
exports.PancadaSismica = PancadaSismica;
// Aranha Venenosa: ataque que aplica Veneno.
class Picada extends HabilidadeDeDano {
    // Cria a Picada.
    constructor() {
        super(balanceamento_js_1.HABILIDADES.picada);
    }
    // Aplica o Veneno.
    aplicarEfeitosNoAlvo(usuario, alvo, contexto) {
        alvo.efeitos.aplicar(new efeitos_js_1.Veneno(usuario), contexto);
    }
}
exports.Picada = Picada;
// Chefe da Raid: dano em área e Queimadura.
class SoproFlamejante extends HabilidadeDeDano {
    // Cria o Sopro Flamejante.
    constructor() {
        super(balanceamento_js_1.HABILIDADES.soproFlamejante, 'todosInimigos');
        this._usosAnteriores = 0;
    }
    // Conta o uso depois de atingir todos, para a Brasa Persistente crescer no próximo.
    efetuar(usuario, alvos, contexto) {
        super.efetuar(usuario, alvos, contexto);
        this._usosAnteriores += 1;
    }
    // Aplica a Queimadura com a duração crescente.
    aplicarEfeitosNoAlvo(usuario, alvo, contexto) {
        const duracao = balanceamento_js_1.EFEITOS.queimadura.duracao + this._usosAnteriores;
        alvo.efeitos.aplicar(new efeitos_js_1.Queimadura(usuario, duracao), contexto);
    }
}
exports.SoproFlamejante = SoproFlamejante;
// Mago: causa dano e aplica Queimadura.
class BolaDeFogo extends HabilidadeDeDano {
    // Cria a Bola de Fogo.
    constructor() {
        super(balanceamento_js_1.HABILIDADES.bolaDeFogo);
    }
    // Aplica a Queimadura.
    aplicarEfeitosNoAlvo(usuario, alvo, contexto) {
        alvo.efeitos.aplicar(new efeitos_js_1.Queimadura(usuario), contexto);
    }
}
exports.BolaDeFogo = BolaDeFogo;
// Mago (nível 2): dano em todos os inimigos.
class ChuvaDeMeteoros extends HabilidadeDeDano {
    // Cria a Chuva de Meteoros.
    constructor() {
        super(balanceamento_js_1.HABILIDADES.chuvaDeMeteoros, 'todosInimigos');
    }
}
exports.ChuvaDeMeteoros = ChuvaDeMeteoros;
// Mago: dano simples.
class RaioArcano extends HabilidadeDeDano {
    // Cria o Raio Arcano.
    constructor() {
        super(balanceamento_js_1.HABILIDADES.raioArcano);
    }
}
exports.RaioArcano = RaioArcano;
// Paladino: provoca um inimigo por 2 turnos e reduz o próprio dano recebido em 30%.
class ChamadoSagrado extends Habilidade {
    // Cria o Chamado Sagrado.
    constructor() {
        super(balanceamento_js_1.HABILIDADES.chamadoSagrado, 'inimigo');
    }
    // Categoria para a IA.
    get categoria() {
        return 'provocacao';
    }
    // Provoca o alvo e protege o Paladino.
    efetuar(usuario, alvos, contexto) {
        alvos.forEach((inimigo) => inimigo.efeitos.aplicar(new efeitos_js_1.Provocacao(usuario), contexto));
        const { percentual, duracao } = balanceamento_js_1.EFEITOS.reducaoChamadoSagrado;
        usuario.efeitos.aplicar(new efeitos_js_1.ReducaoDeDano(percentual, duracao, usuario), contexto);
    }
}
exports.ChamadoSagrado = ChamadoSagrado;
// Paladino (nível 2): fica imune a ataques até o fim do próximo turno.
class Intocavel extends Habilidade {
    // Cria o Intocável.
    constructor() {
        super(balanceamento_js_1.HABILIDADES.intocavel, 'proprio');
    }
    // Categoria para a IA.
    get categoria() {
        return 'defesa';
    }
    // A IA só usa quando está abaixo da metade da vida.
    sugerirAlvo(usuario) {
        return usuario.fracaoDeVida < 0.5 ? { alvo: null } : null;
    }
    // Aplica a imunidade.
    efetuar(usuario, _alvos, contexto) {
        usuario.efeitos.aplicar(new efeitos_js_1.EfeitoIntocavel(usuario), contexto);
    }
}
exports.Intocavel = Intocavel;
// Paladino: dano que ignora a defesa do alvo.
class MarteloDoJulgamento extends HabilidadeDeDano {
    // Cria o Martelo do Julgamento.
    constructor() {
        super(balanceamento_js_1.HABILIDADES.marteloDoJulgamento, 'inimigo', true);
    }
}
exports.MarteloDoJulgamento = MarteloDoJulgamento;

    },
    'ia.js': function (module, exports, require) {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.TabelaAmeaca = exports.EstrategiaMenorVida = exports.EstrategiaHeroiAtenta = exports.EstrategiaHeroiIniciante = exports.EstrategiaChefe = exports.EstrategiaPorAmeaca = void 0;
// Inteligência artificial: como a máquina escolhe a ação de cada combatente.
const habilidades_js_1 = require("./habilidades.js");
// IA padrão dos inimigos: usa a primeira habilidade disponível e, senão, o ataque básico.
class EstrategiaPorAmeaca {
    // Cria a IA com a tabela de ameaça do inimigo.
    constructor(ameaca) {
        this._ameaca = ameaca;
    }
    // Escolhe habilidade e alvo do turno.
    decidir(ator, contexto) {
        const alvo = this.escolherAlvo(ator, contexto);
        for (const habilidade of this.habilidadesConsideradas(ator)) {
            if (habilidade.motivoDeIndisponibilidade(ator))
                continue;
            if (habilidade.tipoAlvo === 'inimigo')
                return { habilidade, alvo };
            if (habilidade.tipoAlvo === 'aliado')
                return { habilidade, alvo: ator };
            return { habilidade, alvo: null };
        }
        return { habilidade: ator.ataqueBasico, alvo };
    }
    // Habilidades que a estratégia aceita usar, em ordem de prioridade.
    habilidadesConsideradas(ator) {
        return ator.habilidades;
    }
    // Quem provoca; senão, o alvo preferido da estratégia.
    escolherAlvo(ator, contexto) {
        const provocador = ator.efeitos.provocadorAtual();
        if (provocador && provocador.estaVivo())
            return provocador;
        const herois = contexto.inimigosDe(ator);
        if (herois.length === 0)
            return null;
        return this.alvoPreferido(herois);
    }
    // O herói de maior ameaça; sem ameaça, o primeiro da equipe.
    alvoPreferido(herois) {
        return this._ameaca.maisAmeacador(herois) ?? herois[0];
    }
}
exports.EstrategiaPorAmeaca = EstrategiaPorAmeaca;
// IA dos chefes.
class EstrategiaChefe extends EstrategiaPorAmeaca {
    // Cria a IA do chefe.
    constructor(ameaca, chefe) {
        super(ameaca);
        this._chefe = chefe;
    }
    // Resolve o golpe anunciado ou escolhe outra ação.
    decidir(ator, contexto) {
        const anunciado = this._chefe.consumirGolpeAnunciado();
        if (anunciado) {
            const alvo = this.alvoDoGolpe(anunciado.alvo, contexto);
            if (alvo)
                return { habilidade: anunciado.habilidade, alvo };
        }
        return super.decidir(ator, contexto);
    }
    // O golpe telegrafado nunca é usado sem anúncio.
    habilidadesConsideradas(ator) {
        return ator.habilidades.filter((habilidade) => !(habilidade instanceof habilidades_js_1.GolpeTelegrafado));
    }
    // Quem provoca desvia o golpe; se o alvo anunciado caiu, o chefe escolhe outro.
    alvoDoGolpe(alvoAnunciado, contexto) {
        const provocador = this._chefe.efeitos.provocadorAtual();
        if (provocador && provocador.estaVivo())
            return provocador;
        return alvoAnunciado.estaVivo() ? alvoAnunciado : this._chefe.escolherAlvoDoGolpe(contexto);
    }
}
exports.EstrategiaChefe = EstrategiaChefe;
// Bot iniciante: usa a primeira habilidade disponível que faça sentido.
class EstrategiaHeroiIniciante {
    // Escolhe a ação do turno.
    decidir(ator, contexto) {
        for (const habilidade of ator.habilidades) {
            if (habilidade.motivoDeIndisponibilidade(ator))
                continue;
            const sugestao = habilidade.sugerirAlvo(ator, contexto);
            if (sugestao)
                return { habilidade, alvo: sugestao.alvo };
        }
        return { habilidade: ator.ataqueBasico, alvo: ator.ataqueBasico.sugerirAlvo(ator, contexto)?.alvo ?? null };
    }
}
exports.EstrategiaHeroiIniciante = EstrategiaHeroiIniciante;
// Bot atento para heróis: reage ao que a tela mostra antes de agir como o iniciante.
class EstrategiaHeroiAtenta extends EstrategiaHeroiIniciante {
    // Tenta uma reação; se nenhuma servir, age como o iniciante.
    decidir(ator, contexto) {
        return this.reagirAoGolpeAnunciado(ator, contexto) ?? this.salvarAliadoMarcado(ator, contexto) ?? super.decidir(ator, contexto);
    }
    // Stun no chefe que anunciou; senão, provoca para tirar o golpe de um aliado.
    reagirAoGolpeAnunciado(ator, contexto) {
        const chefe = contexto.inimigosDe(ator).find((inimigo) => inimigo.golpeAnunciado !== null);
        if (!chefe)
            return null;
        const atordoar = this.habilidadePronta(ator, 'controle', chefe, contexto);
        if (atordoar)
            return { habilidade: atordoar, alvo: chefe };
        if (chefe.golpeAnunciado?.alvo === ator)
            return null;
        const provocar = this.habilidadePronta(ator, 'provocacao', chefe, contexto);
        if (!provocar)
            return null;
        return { habilidade: provocar, alvo: provocar.exigeAlvo ? chefe : null };
    }
    // Purifica quem estiver com a Marca da Cinza.
    salvarAliadoMarcado(ator, contexto) {
        const marcado = contexto.aliadosDe(ator).find((aliado) => aliado.efeitos.possui('Marca da Cinza'));
        if (!marcado)
            return null;
        const purificar = this.habilidadePronta(ator, 'purificacao', marcado, contexto);
        return purificar ? { habilidade: purificar, alvo: marcado } : null;
    }
    // Habilidade da categoria, fora de recarga e que aceita o alvo.
    habilidadePronta(ator, categoria, alvo, contexto) {
        return (ator.habilidades.find((habilidade) => habilidade.categoria === categoria &&
            !habilidade.motivoDeIndisponibilidade(ator) &&
            (!habilidade.exigeAlvo || habilidade.alvosValidos(ator, contexto).includes(alvo))) ?? null);
    }
}
exports.EstrategiaHeroiAtenta = EstrategiaHeroiAtenta;
// IA da Aranha Venenosa: ignora a ameaça e foca o herói com menos vida (provocação ainda vale).
class EstrategiaMenorVida extends EstrategiaPorAmeaca {
    // O herói com menos vida.
    alvoPreferido(herois) {
        let menorVida = herois[0];
        for (let heroi of herois) {
            if (heroi.vida < menorVida.vida) {
                menorVida = heroi;
            }
        }
        return menorVida;
    }
}
exports.EstrategiaMenorVida = EstrategiaMenorVida;
// Lista invisível de ameaça de um inimigo: cada herói acumula pontos ao causar dano ou curar.
class TabelaAmeaca {
    constructor() {
        this._pontos = new Map();
    }
    // Soma pontos de ameaça a um combatente.
    registrar(combatente, pontos) {
        this._pontos.set(combatente, this.pontosDe(combatente) + pontos);
    }
    // Pontos de ameaça acumulados pelo combatente.
    pontosDe(combatente) {
        return this._pontos.get(combatente) ?? 0;
    }
    // O candidato com mais ameaça.
    maisAmeacador(candidatos) {
        let escolhido = null;
        for (const candidato of candidatos) {
            if (this.pontosDe(candidato) > (escolhido ? this.pontosDe(escolhido) : 0))
                escolhido = candidato;
        }
        return escolhido;
    }
}
exports.TabelaAmeaca = TabelaAmeaca;

    },
    'jogo.js': function (module, exports, require) {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Jogo = exports.ConversorParaTela = exports.RepositorioLocalStorage = exports.RepositorioEmMemoria = exports.FabricaDePersonagens = exports.Conta = exports.Progressao = void 0;
// Porta de entrada da tela: contas, início das batalhas e turnos.
const balanceamento_js_1 = require("./balanceamento.js");
const excecoes_js_1 = require("./excecoes.js");
const ia_js_1 = require("./ia.js");
const personagens_js_1 = require("./personagens.js");
const batalha_js_1 = require("./batalha.js");
// Regras de progressão: converte XP acumulado em nível.
class Progressao {
    // Nível correspondente ao XP acumulado.
    static nivelPorXp(xp) {
        let nivel = 1;
        balanceamento_js_1.PROGRESSAO.xpPorNivel.forEach((minimo, indice) => {
            if (xp >= minimo)
                nivel = indice + 1;
        });
        return nivel;
    }
}
exports.Progressao = Progressao;
// Conta de jogador, identificada pelo ID digitado.
class Conta {
    // Cria a conta com o ID digitado.
    constructor(id, personagens = []) {
        const idLimpo = id.trim();
        if (!idLimpo)
            throw new excecoes_js_1.AcaoInvalidaError('informe um ID para a conta.');
        this._id = idLimpo;
        this._personagens = new Map(personagens.map((dados) => [dados.classe, { ...dados }]));
    }
    // Recria uma conta a partir dos dados salvos.
    static deDados(dados) {
        return new Conta(dados.id, dados.personagens);
    }
    // ID da conta.
    get id() {
        return this._id;
    }
    // Personagens da conta, na ordem em que foram cadastrados.
    get personagens() {
        return [...this._personagens.values()].map((dados) => ({ ...dados }));
    }
    // Cadastra um personagem.
    adicionarPersonagem(classe, nome) {
        if (this._personagens.has(classe))
            throw new excecoes_js_1.JogadorDuplicadoError(`um ${balanceamento_js_1.CLASSES[classe].nomeExibicao} na conta ${this._id}`);
        const nomeLimpo = nome.trim() || balanceamento_js_1.CLASSES[classe].nomeExibicao;
        this._personagens.set(classe, { classe, nome: nomeLimpo, xp: 0 });
    }
    // Dados de um personagem da conta.
    buscarPersonagem(classe) {
        const dados = this._personagens.get(classe);
        if (!dados)
            throw new excecoes_js_1.JogadorNaoEncontradoError(`${balanceamento_js_1.CLASSES[classe].nomeExibicao} da conta ${this._id}`);
        return { ...dados };
    }
    // Nível atual do personagem, derivado do XP.
    nivelDe(classe) {
        return Progressao.nivelPorXp(this.buscarPersonagem(classe).xp);
    }
    // Soma XP a um personagem.
    adicionarXp(classe, xp) {
        const dados = this._personagens.get(classe);
        if (!dados)
            throw new excecoes_js_1.JogadorNaoEncontradoError(`${balanceamento_js_1.CLASSES[classe].nomeExibicao} da conta ${this._id}`);
        dados.xp += xp;
    }
    // Dados para salvar.
    paraDados() {
        return { id: this._id, personagens: this.personagens };
    }
}
exports.Conta = Conta;
// Cria o herói certo a partir da classe salva na conta.
class FabricaDePersonagens {
    // Cria um herói.
    static criar(classe, id, nome, nivel) {
        switch (classe) {
            case 'Guerreiro':
                return new personagens_js_1.Guerreiro(id, nome, nivel);
            case 'Paladino':
                return new personagens_js_1.Paladino(id, nome, nivel);
            case 'Curandeiro':
                return new personagens_js_1.Curandeiro(id, nome, nivel);
            case 'Mago':
                return new personagens_js_1.Mago(id, nome, nivel);
            case 'Barbaro':
                return new personagens_js_1.Barbaro(id, nome, nivel);
            case 'Assassino':
                return new personagens_js_1.Assassino(id, nome, nivel);
        }
    }
}
exports.FabricaDePersonagens = FabricaDePersonagens;
// Repositório em memória, para testes.
class RepositorioEmMemoria {
    constructor() {
        this._dados = new Map();
    }
    // Busca a conta pelo ID.
    buscar(id) {
        const dados = this._dados.get(id.trim());
        return dados ? Conta.deDados(JSON.parse(dados)) : null;
    }
    // Salva uma cópia da conta.
    salvar(conta) {
        this._dados.set(conta.id, JSON.stringify(conta.paraDados()));
    }
}
exports.RepositorioEmMemoria = RepositorioEmMemoria;
// Repositório que salva as contas no `localStorage` do navegador.
class RepositorioLocalStorage {
    // Cria o repositório no localStorage.
    constructor(armazenamento = globalThis.localStorage, chave = 'abismo-de-eldrath:contas') {
        this._armazenamento = armazenamento;
        this._chave = chave;
    }
    // Busca a conta pelo ID.
    buscar(id) {
        const dados = this.lerTodas()[id.trim()];
        return dados ? Conta.deDados(dados) : null;
    }
    // Salva ou atualiza a conta.
    salvar(conta) {
        const todas = this.lerTodas();
        todas[conta.id] = conta.paraDados();
        this._armazenamento.setItem(this._chave, JSON.stringify(todas));
    }
    // Lê todas as contas salvas.
    lerTodas() {
        try {
            return JSON.parse(this._armazenamento.getItem(this._chave) ?? '{}');
        }
        catch {
            return {};
        }
    }
}
exports.RepositorioLocalStorage = RepositorioLocalStorage;
// Converte objetos do domínio nos formatos simples de `EstadoParaTela`.
class ConversorParaTela {
    // Ficha de uma classe para o cadastro, com todas as habilidades (inclusive as de nível 2).
    static classe(classe) {
        const ficha = balanceamento_js_1.CLASSES[classe];
        const exemplo = FabricaDePersonagens.criar(classe, 'exemplo', ficha.nomeExibicao, balanceamento_js_1.PROGRESSAO.nivelDoDuelo);
        return {
            classe,
            nome: ficha.nomeExibicao,
            papel: ficha.papel,
            vida: ficha.vida,
            ataque: ficha.ataque,
            defesa: ficha.defesa,
            velocidade: ficha.velocidade,
            habilidades: exemplo.habilidades.map((habilidade) => ({
                nome: habilidade.nome,
                descricao: habilidade.descricao,
                recarga: habilidade.recarga,
                nivelDeDesbloqueio: habilidade.nivelDeDesbloqueio,
            })),
        };
    }
    // Resumo da conta com nível e XP de cada personagem.
    static conta(conta) {
        return {
            id: conta.id,
            personagens: conta.personagens.map((dados) => {
                const nivel = conta.nivelDe(dados.classe);
                return { classe: dados.classe, nome: dados.nome, nivel, xp: dados.xp, xpProximoNivel: balanceamento_js_1.PROGRESSAO.xpPorNivel[nivel] ?? null };
            }),
        };
    }
    // Estado completo da arena.
    static estado(modo) {
        const motor = modo.motor;
        const [equipeA, equipeB] = motor.equipes;
        const resultado = modo.resultadoFinal;
        return {
            modo: modo.nome,
            ambiente: { nome: modo.cenario.nome, descricao: modo.cenario.descricao },
            rodada: motor.rodada,
            filaDeTurnos: motor.filaDaRodada.map((combatente) => combatente.id),
            idDaVez: motor.combatenteDaVez?.id ?? null,
            aguardandoJogador: !modo.terminou && motor.aguardandoJogador,
            equipes: [ConversorParaTela.equipe(equipeA, motor), ConversorParaTela.equipe(equipeB, motor)],
            avisos: ConversorParaTela.avisos(modo, [...equipeA.membros, ...equipeB.membros]),
            estagio: modo instanceof batalha_js_1.Masmorra ? { atual: modo.estagioAtual, total: modo.totalDeEstagios } : null,
            resultado: resultado ? { vencedor: resultado.vencedora?.nome ?? null, motivo: resultado.motivo } : null,
        };
    }
    // Ações do combatente da vez: ataque básico primeiro, depois as habilidades liberadas.
    static acoes(motor) {
        const ator = motor.combatenteDaVez;
        if (!ator)
            return [];
        return [ator.ataqueBasico, ...ator.habilidades].map((habilidade) => ConversorParaTela.acao(habilidade, ator, motor));
    }
    // Uma ação com disponibilidade e alvos válidos.
    static acao(habilidade, ator, motor) {
        const motivo = habilidade.motivoDeIndisponibilidade(ator);
        return {
            nome: habilidade.nome,
            descricao: habilidade.descricao,
            disponivel: motivo === null,
            motivo,
            recargaRestante: habilidade.recargaAtual,
            tipoAlvo: habilidade.tipoAlvo,
            alvosValidos: habilidade.alvosValidos(ator, motor).map((alvo) => ({ id: alvo.id, nome: alvo.nome })),
        };
    }
    // Um lado da arena.
    static equipe(equipe, motor) {
        const primeiro = equipe.membros[0];
        return {
            nome: equipe.nome,
            controladaPeloJogador: primeiro !== undefined && equipe.estrategiaDe(primeiro) === null,
            membros: equipe.membros.map((membro) => ConversorParaTela.combatente(membro, motor)),
        };
    }
    // Um combatente com vida e status.
    static combatente(combatente, motor) {
        return {
            id: combatente.id,
            nome: combatente.nome,
            tipo: combatente.tipo,
            vida: combatente.vida,
            vidaMaxima: combatente.vidaMaxima,
            estaVivo: combatente.estaVivo(),
            ehDaVez: motor.combatenteDaVez === combatente,
            efeitos: combatente.efeitos.ativos.map((efeito) => ({
                nome: efeito.nome,
                turnosRestantes: efeito.duracao,
                cargas: efeito.cargas,
                aplicadoPor: efeito.aplicador?.nome ?? null,
            })),
        };
    }
    // Textos da faixa de aviso: evento do ambiente, golpes anunciados e Marcas da Cinza.
    static avisos(modo, combatentes) {
        const avisos = [];
        const avisoDoAmbiente = modo.cenario.avisoAtual(modo.motor.rodada);
        if (avisoDoAmbiente)
            avisos.push(avisoDoAmbiente);
        for (const combatente of combatentes.filter((c) => c.estaVivo())) {
            const golpe = combatente.golpeAnunciado;
            if (golpe)
                avisos.push(`${combatente.nome} vai usar ${golpe.habilidade.nome} em ${golpe.alvo.nome} (${golpe.habilidade.valor} de dano).`);
            const marca = combatente.efeitos.buscar('Marca da Cinza');
            if (marca)
                avisos.push(`Marca da Cinza em ${combatente.nome}: explode em ${marca.duracao} turno(s). Use Purificar!`);
        }
        return avisos;
    }
}
exports.ConversorParaTela = ConversorParaTela;
// Porta de entrada do jogo: a única classe que a tela precisa usar.
class Jogo {
    // Cria o jogo com o repositório de contas.
    constructor(repositorio) {
        this._ouvintes = [];
        this._modo = null;
        this._repositorio = repositorio;
    }
    // ---------- Cadastro ----------
    // Classes disponíveis, com atributos e habilidades, para a tela de cadastro.
    listarClasses() {
        return Object.keys(balanceamento_js_1.CLASSES).map((classe) => ConversorParaTela.classe(classe));
    }
    // Cria uma conta nova.
    criarConta(id) {
        const conta = new Conta(id);
        if (this._repositorio.buscar(conta.id))
            throw new excecoes_js_1.JogadorDuplicadoError(`a conta "${conta.id}"`);
        this._repositorio.salvar(conta);
        return ConversorParaTela.conta(conta);
    }
    // Abre uma conta existente.
    abrirConta(id) {
        return ConversorParaTela.conta(this.buscarConta(id));
    }
    // Cadastra um personagem na conta (no máximo um por classe).
    cadastrarPersonagem(idConta, classe, nome) {
        const conta = this.buscarConta(idConta);
        conta.adicionarPersonagem(Jogo.validarClasse(classe), nome);
        this._repositorio.salvar(conta);
        return ConversorParaTela.conta(conta);
    }
    // ---------- Início das batalhas ----------
    // Começa um Duelo.
    iniciarDuelo(desafiante, desafiado, controleDesafiado = 'ia-atenta', controleDesafiante = 'jogador') {
        const registro = this.novoRegistro();
        const heroiA = this.criarHeroi(desafiante, balanceamento_js_1.PROGRESSAO.nivelDoDuelo);
        const heroiB = this.criarHeroi(desafiado, balanceamento_js_1.PROGRESSAO.nivelDoDuelo);
        const duelo = new batalha_js_1.Duelo(heroiA, heroiB, registro, Jogo.estrategia(controleDesafiado), Jogo.estrategia(controleDesafiante));
        return this.comecar(duelo);
    }
    // Começa uma Raid com 4 heróis da conta.
    iniciarRaid(idConta, classes, controle = 'jogador') {
        const herois = this.heroisDaConta(idConta, classes);
        return this.comecar(new batalha_js_1.Raid(herois, this.novoRegistro(), this.salvarXp(idConta), Jogo.estrategia(controle)));
    }
    // Começa uma Masmorra com 2 heróis da conta.
    iniciarMasmorra(idConta, classes, controle = 'jogador') {
        const herois = this.heroisDaConta(idConta, classes);
        return this.comecar(new batalha_js_1.Masmorra(herois, this.novoRegistro(), this.salvarXp(idConta), Jogo.estrategia(controle)));
    }
    // ---------- Turnos ----------
    // Estado atual da arena.
    estadoDaBatalha() {
        return ConversorParaTela.estado(this.modoAtual());
    }
    // Ações do combatente da vez, com motivo de bloqueio e alvos válidos.
    acoesDisponiveis() {
        return ConversorParaTela.acoes(this.modoAtual().motor);
    }
    // Executa a ação do jogador.
    executarAcao(nomeHabilidade, idAlvo = null) {
        const motor = this.modoAtual().motor;
        const ator = motor.combatenteDaVez;
        if (!ator || !motor.aguardandoJogador)
            throw new excecoes_js_1.AcaoInvalidaError('não é a vez do jogador.');
        const habilidade = [ator.ataqueBasico, ...ator.habilidades].find((h) => h.nome === nomeHabilidade);
        if (!habilidade)
            throw new excecoes_js_1.JogadorNaoEncontradoError(nomeHabilidade);
        const alvo = idAlvo === null ? null : this.buscarCombatente(idAlvo);
        motor.executarAcao({ habilidade, alvo });
        return this.estadoDaBatalha();
    }
    // Executa um turno da máquina.
    avancarTurnoIA() {
        this.modoAtual().motor.avancarTurnoIA();
        return this.estadoDaBatalha();
    }
    // Executa turnos da máquina até ser a vez do jogador ou a partida acabar.
    avancarAteVezDoJogador() {
        const modo = this.modoAtual();
        while (!modo.terminou && !modo.motor.aguardandoJogador)
            modo.motor.avancarTurnoIA();
        return this.estadoDaBatalha();
    }
    // Ouve os eventos do registro de combate (log da tela).
    aoRegistrarEvento(ouvinte) {
        this._ouvintes.push(ouvinte);
        return () => {
            const indice = this._ouvintes.indexOf(ouvinte);
            if (indice >= 0)
                this._ouvintes.splice(indice, 1);
        };
    }
    // ---------- Apoio ----------
    // Inicia o modo e devolve o primeiro estado.
    comecar(modo) {
        modo.iniciar();
        this._modo = modo;
        return this.estadoDaBatalha();
    }
    // Registro novo que repassa os eventos para os ouvintes do jogo.
    novoRegistro() {
        const registro = new batalha_js_1.RegistroDeCombate();
        registro.assinar((evento) => this._ouvintes.forEach((ouvinte) => ouvinte(evento)));
        return registro;
    }
    // Modo em andamento.
    modoAtual() {
        if (!this._modo)
            throw new excecoes_js_1.AcaoInvalidaError('nenhuma batalha em andamento.');
        return this._modo;
    }
    // Conta pelo ID ou erro.
    buscarConta(id) {
        const conta = this._repositorio.buscar(id);
        if (!conta)
            throw new excecoes_js_1.JogadorNaoEncontradoError(`conta ${id}`);
        return conta;
    }
    // Cria o herói salvo na conta, no nível indicado.
    criarHeroi(escolha, nivel) {
        const conta = this.buscarConta(escolha.idConta);
        const dados = conta.buscarPersonagem(Jogo.validarClasse(escolha.classe));
        return FabricaDePersonagens.criar(dados.classe, `${conta.id}:${dados.classe}`, dados.nome, nivel);
    }
    // Cria os heróis da conta, cada um no nível salvo.
    heroisDaConta(idConta, classes) {
        const conta = this.buscarConta(idConta);
        return classes.map((classe) => this.criarHeroi({ idConta, classe }, conta.nivelDe(Jogo.validarClasse(classe))));
    }
    // Função que soma o XP ganho e salva a conta no fim do encontro.
    salvarXp(idConta) {
        return (xpGanho, herois) => {
            if (xpGanho <= 0)
                return;
            const conta = this.buscarConta(idConta);
            herois.forEach((heroi) => conta.adicionarXp(heroi.classe, xpGanho));
            this._repositorio.salvar(conta);
        };
    }
    // Busca um combatente da luta atual pelo ID.
    buscarCombatente(id) {
        const [equipeA, equipeB] = this.modoAtual().motor.equipes;
        const combatente = [...equipeA.membros, ...equipeB.membros].find((membro) => membro.id === id);
        if (!combatente)
            throw new excecoes_js_1.JogadorNaoEncontradoError(id);
        return combatente;
    }
    // Garante que a classe vinda da tela existe.
    static validarClasse(classe) {
        if (!(classe in balanceamento_js_1.CLASSES))
            throw new excecoes_js_1.AcaoInvalidaError(`a classe "${classe}" não existe.`);
        return classe;
    }
    // Estratégia correspondente ao controle escolhido.
    static estrategia(controle) {
        if (controle === 'ia-iniciante')
            return new ia_js_1.EstrategiaHeroiIniciante();
        if (controle === 'ia-atenta')
            return new ia_js_1.EstrategiaHeroiAtenta();
        return null;
    }
}
exports.Jogo = Jogo;

    },
    'personagens.js': function (module, exports, require) {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.GuardiaoCaido = exports.GolemDePedra = exports.Esqueleto = exports.ChefeDaRaid = exports.Chefe = exports.AranhaVenenosa = exports.Inimigo = exports.Paladino = exports.Mago = exports.Guerreiro = exports.Curandeiro = exports.Barbaro = exports.Assassino = exports.Personagem = exports.Jogador = void 0;
// Jogadores da arena: heróis e inimigos.
const balanceamento_js_1 = require("./balanceamento.js");
const excecoes_js_1 = require("./excecoes.js");
const efeitos_js_1 = require("./efeitos.js");
const habilidades_js_1 = require("./habilidades.js");
const ia_js_1 = require("./ia.js");
// Base abstrata de tudo que luta: heróis e inimigos.
class Jogador {
    // Cria o combatente com seus atributos.
    constructor(id, nome, atributos) {
        this._ataqueBasico = new habilidades_js_1.AtaqueBasico();
        this._habilidades = [];
        this._alvoAtual = null;
        this._id = id;
        this._nome = nome;
        this._vidaMaxima = atributos.vida;
        this._vida = atributos.vida;
        this._ataque = atributos.ataque;
        this._defesa = atributos.defesa;
        this._velocidade = atributos.velocidade;
        this._efeitos = new efeitos_js_1.GerenciadorDeEfeitos(this);
    }
    // Identificador único na batalha.
    get id() {
        return this._id;
    }
    // Nome exibido.
    get nome() {
        return this._nome;
    }
    // Vida atual.
    get vida() {
        return this._vida;
    }
    // Vida máxima.
    get vidaMaxima() {
        return this._vidaMaxima;
    }
    // Ataque base.
    get ataque() {
        return this._ataque;
    }
    // Defesa, subtraída do dano bruto recebido.
    get defesa() {
        return this._defesa;
    }
    // Velocidade, base da iniciativa.
    get velocidade() {
        return this._velocidade;
    }
    // Se ainda está de pé.
    estaVivo() {
        return this._vida > 0;
    }
    // Vida atual como fração da máxima (0 a 1).
    get fracaoDeVida() {
        return this._vida / this._vidaMaxima;
    }
    // Efeitos ativos sobre o combatente.
    get efeitos() {
        return this._efeitos;
    }
    // Ataque básico, sem recarga.
    get ataqueBasico() {
        return this._ataqueBasico;
    }
    // Habilidades que o combatente pode usar (sem o ataque básico).
    get habilidades() {
        return [...this._habilidades];
    }
    // Último alvo de ataque de alvo único.
    get alvoAtual() {
        return this._alvoAtual;
    }
    // Golpe anunciado para o próximo turno.
    get golpeAnunciado() {
        return null;
    }
    // Atualiza o alvo atual.
    definirAlvoAtual(alvo) {
        this._alvoAtual = alvo;
    }
    // Iniciativa na rodada; a ordem do turno usa este método.
    iniciativa(_rodada) {
        return this._velocidade;
    }
    // Ataca um alvo (Template Method).
    atacar(alvo, danoBase, contexto, opcoes = {}) {
        if (!this.estaVivo())
            throw new excecoes_js_1.JogadorDerrotadoError(this.nome);
        if (!alvo.estaVivo())
            throw new excecoes_js_1.JogadorDerrotadoError(alvo.nome);
        let dano = this.calcularDano(danoBase, alvo, contexto, opcoes.habilidade);
        dano = contexto.cenario.ajustarDano(this, dano);
        if (!opcoes.ignoraDefesa)
            dano = Math.max(balanceamento_js_1.REGRAS.danoMinimo, dano - alvo.defesa);
        return alvo.receberDano(dano, this, contexto, opcoes.tipo ?? 'direto');
    }
    // Dano bruto do ataque, antes do ambiente e da defesa.
    calcularDano(danoBase, _alvo, _contexto, _habilidade) {
        return danoBase * (1 + this._efeitos.bonusDeAtaque());
    }
    // Recebe dano já descontada a defesa.
    receberDano(dano, _agressor, contexto, tipo) {
        if (!this.estaVivo())
            return 0;
        const ehAtaque = tipo === 'direto' || tipo === 'area';
        if (ehAtaque && this._efeitos.possui('Intocável')) {
            contexto.registro.registrar('efeito', `${this.nome} está Intocável e não sofre dano.`);
            return 0;
        }
        if (tipo === 'direto' && this._efeitos.possui('Esquiva')) {
            this._efeitos.remover('Esquiva');
            contexto.registro.registrar('efeito', `${this.nome} desvia do ataque.`);
            return 0;
        }
        const reducao = ehAtaque ? this.reducaoTotal(contexto) : 0;
        const sofrido = Math.ceil(dano * (1 - reducao));
        this._vida = Math.max(0, this._vida - sofrido);
        contexto.registro.registrar('dano', `${this.nome} sofre ${sofrido} de dano (${this._vida}/${this._vidaMaxima}).`);
        if (!this.estaVivo())
            contexto.registro.registrar('derrota', `${this.nome} foi derrotado.`);
        return sofrido;
    }
    // Cura um aliado (ou a si mesmo) e avisa os inimigos, que ganham ameaça.
    curar(alvo, valor, contexto) {
        const curado = alvo.receberCura(valor, contexto);
        contexto.notificarCura(this, curado);
        return curado;
    }
    // Recebe cura.
    receberCura(valor, contexto) {
        if (!this.estaVivo())
            throw new excecoes_js_1.JogadorDerrotadoError(this.nome);
        const ajustado = Math.ceil(valor * this._efeitos.modificadorDeCura());
        const curado = Math.min(ajustado, this._vidaMaxima - this._vida);
        this._vida += curado;
        contexto.registro.registrar('cura', `${this.nome} recupera ${curado} de vida (${this._vida}/${this._vidaMaxima}).`);
        return curado;
    }
    // Perde vida por custo de habilidade (Frenesi).
    sacrificarVida(quantidade) {
        this._vida = Math.max(1, this._vida - quantidade);
    }
    // Redução de dano que este combatente concede aos aliados vivos (aura).
    reducaoConcedidaAosAliados() {
        return 0;
    }
    // Se o combatente aceita o efeito.
    podeReceber(_efeito) {
        return true;
    }
    // Estratégia própria da IA, para inimigos.
    estrategiaPropria() {
        return null;
    }
    // Reage a uma cura feita por um adversário.
    perceberCura(_curador, _quantidade) { }
    // Chamado depois que uma habilidade termina de agir.
    aoFinalizarAcao(_contexto) { }
    // Chamado no fim do próprio turno (passo 6).
    aoFimDoTurno(_contexto) { }
    // Chamado quando o combatente perde o turno por estar atordoado (passo 3).
    aoPerderTurnoPorAtordoamento(_contexto) { }
    // Passo 1 do turno: todas as recargas caem 1.
    reduzirRecargas() {
        this._habilidades.forEach((habilidade) => habilidade.reduzirRecarga());
    }
    // Limpa efeitos, recargas e alvo antes de uma nova luta.
    prepararNovaLuta() {
        this._efeitos.limpar();
        this._habilidades.forEach((habilidade) => habilidade.reiniciarRecarga());
        this._alvoAtual = null;
    }
    // Recupera uma fração da vida máxima sem passar dela (entre estágios da Masmorra).
    recuperarFracaoDaVida(fracao) {
        this._vida = Math.min(this._vidaMaxima, this._vida + Math.ceil(this._vidaMaxima * fracao));
    }
    // Registra as habilidades do combatente.
    registrarHabilidades(...habilidades) {
        this._habilidades = habilidades;
    }
    // Todas as habilidades registradas, mesmo as ainda bloqueadas por nível.
    get habilidadesRegistradas() {
        return [...this._habilidades];
    }
    // Define a vida diretamente, dentro de 0 e da vida máxima.
    definirVida(vida) {
        this._vida = Math.max(0, Math.min(this._vidaMaxima, vida));
    }
    // Soma das reduções: efeitos próprios mais auras de aliados vivos.
    reducaoTotal(contexto) {
        let auras = 0;
        for (let aliado of contexto.aliadosDe(this)) {
            if (aliado !== this) {
                auras += aliado.reducaoConcedidaAosAliados();
            }
        }
        return Math.min(1, this._efeitos.reducaoDeDano() + auras);
    }
}
exports.Jogador = Jogador;
// Base abstrata dos heróis jogáveis.
class Personagem extends Jogador {
    // Cria o herói com classe e nível.
    constructor(id, nome, classe, nivel) {
        super(id, nome, balanceamento_js_1.CLASSES[classe]);
        this._classe = classe;
        this._nivel = Personagem.validarNivel(nivel);
    }
    // Nível máximo que a progressão alcança.
    static get nivelMaximo() {
        return balanceamento_js_1.PROGRESSAO.xpPorNivel.length;
    }
    // Classe do herói.
    get classe() {
        return this._classe;
    }
    // Nome da classe para exibição e para os ambientes.
    get tipo() {
        return balanceamento_js_1.CLASSES[this._classe].nomeExibicao;
    }
    // Papel na equipe (tanque, suporte ou dano).
    get papel() {
        return balanceamento_js_1.CLASSES[this._classe].papel;
    }
    // Nível atual.
    get nivel() {
        return this._nivel;
    }
    // Muda o nível, dentro dos limites da progressão.
    set nivel(nivel) {
        this._nivel = Personagem.validarNivel(nivel);
    }
    // Só as habilidades liberadas no nível atual.
    get habilidades() {
        return this.habilidadesRegistradas.filter((habilidade) => habilidade.nivelDeDesbloqueio <= this._nivel);
    }
    // Habilidades ainda bloqueadas por nível, para a tela mostrar o que vem pela frente.
    get habilidadesBloqueadas() {
        return this.habilidadesRegistradas.filter((habilidade) => habilidade.nivelDeDesbloqueio > this._nivel);
    }
    // Garante que o nível está entre 1 e o máximo.
    static validarNivel(nivel) {
        if (!Number.isInteger(nivel) || nivel < 1 || nivel > Personagem.nivelMaximo) {
            throw new excecoes_js_1.AcaoInvalidaError(`nível ${nivel} não existe (use de 1 a ${Personagem.nivelMaximo}).`);
        }
        return nivel;
    }
}
exports.Personagem = Personagem;
// Assassino: dano explosivo. Passivas: Emboscada e Pelas Costas.
class Assassino extends Personagem {
    // Cria o Assassino.
    constructor(id, nome, nivel) {
        super(id, nome, 'Assassino', nivel);
        this.registrarHabilidades(new habilidades_js_1.GolpePelasCostas(), new habilidades_js_1.LaminaEnvenenada(), new habilidades_js_1.PassoSombrio());
    }
    // Emboscada na primeira rodada.
    iniciativa(rodada) {
        return rodada === 1 ? super.iniciativa(rodada) + balanceamento_js_1.PASSIVAS.emboscada : super.iniciativa(rodada);
    }
    // Aplica o bônus Pelas Costas no Golpe pelas Costas.
    calcularDano(danoBase, alvo, contexto, habilidade) {
        const dano = super.calcularDano(danoBase, alvo, contexto, habilidade);
        if (!(habilidade instanceof habilidades_js_1.GolpePelasCostas) || !this.alvoExpostoAsCostas(alvo))
            return dano;
        contexto.registro.registrar('acao', `Pelas Costas: ${alvo.nome} está exposto!`);
        return dano * balanceamento_js_1.PASSIVAS.pelasCostas;
    }
    // O alvo está atordoado ou atacando outro herói.
    alvoExpostoAsCostas(alvo) {
        const focadoEmOutro = alvo.alvoAtual !== null && alvo.alvoAtual !== this;
        return alvo.efeitos.possui('Atordoado') || focadoEmOutro;
    }
}
exports.Assassino = Assassino;
// Bárbaro: dano físico. Passiva Dor é Poder: dano sofrido reforça o próximo ataque.
class Barbaro extends Personagem {
    // Cria o Bárbaro.
    constructor(id, nome, nivel) {
        super(id, nome, 'Barbaro', nivel);
        this._carga = 0;
        this._cargaUsadaNaAcao = false;
        this.registrarHabilidades(new habilidades_js_1.GolpeBrutal(), new habilidades_js_1.Frenesi(), new habilidades_js_1.Redemoinho());
    }
    // Carga acumulada do Dor é Poder.
    get carga() {
        return this._carga;
    }
    // Sofre o dano e o transforma em carga.
    receberDano(dano, agressor, contexto, tipo) {
        const sofrido = super.receberDano(dano, agressor, contexto, tipo);
        this._carga = Math.min(balanceamento_js_1.PASSIVAS.dorEPoderCargaMaxima, this._carga + sofrido);
        return sofrido;
    }
    // Reforça o ataque com a carga.
    calcularDano(danoBase, alvo, contexto, habilidade) {
        const dano = super.calcularDano(danoBase, alvo, contexto, habilidade);
        if (this._carga === 0)
            return dano;
        this._cargaUsadaNaAcao = true;
        const bonus = balanceamento_js_1.PASSIVAS.dorEPoderBonusMaximo * (this._carga / balanceamento_js_1.PASSIVAS.dorEPoderCargaMaxima);
        return dano * (1 + bonus);
    }
    // Gasta a carga depois de uma ação que causou dano.
    aoFinalizarAcao(contexto) {
        super.aoFinalizarAcao(contexto);
        if (!this._cargaUsadaNaAcao)
            return;
        this._carga = 0;
        this._cargaUsadaNaAcao = false;
    }
    // A carga não passa de uma luta para outra.
    prepararNovaLuta() {
        super.prepararNovaLuta();
        this._carga = 0;
    }
}
exports.Barbaro = Barbaro;
// Curandeiro: suporte. Passiva Esperança: cura mais quem está com pouca vida.
class Curandeiro extends Personagem {
    // Cria o Curandeiro.
    constructor(id, nome, nivel) {
        super(id, nome, 'Curandeiro', nivel);
        this.registrarHabilidades(new habilidades_js_1.Cura(), new habilidades_js_1.Purificar(), new habilidades_js_1.CuraEmGrupo());
    }
    // Aplica a Esperança antes de curar.
    curar(alvo, valor, contexto) {
        if (alvo.fracaoDeVida < balanceamento_js_1.PASSIVAS.esperancaLimiteVida) {
            contexto.registro.registrar('cura', `Esperança: ${alvo.nome} recebe cura reforçada.`);
            return super.curar(alvo, valor * balanceamento_js_1.PASSIVAS.esperancaMultiplicador, contexto);
        }
        return super.curar(alvo, valor, contexto);
    }
}
exports.Curandeiro = Curandeiro;
// Guerreiro: tanque. Passiva Contra-ataque: revida enquanto provoca.
class Guerreiro extends Personagem {
    // Cria o Guerreiro.
    constructor(id, nome, nivel) {
        super(id, nome, 'Guerreiro', nivel);
        this.registrarHabilidades(new habilidades_js_1.GritoDeGuerra(), new habilidades_js_1.GolpeAtordoante(), new habilidades_js_1.GolpeDilacerante());
    }
    // Sofre o dano normalmente e, se estiver provocando, contra-ataca.
    receberDano(dano, agressor, contexto, tipo) {
        const sofrido = super.receberDano(dano, agressor, contexto, tipo);
        const foiAtaque = tipo === 'direto' || tipo === 'area';
        if (foiAtaque && agressor && agressor.estaVivo() && this.estaVivo() && this.estaProvocando(contexto)) {
            contexto.registro.registrar('acao', `Contra-ataque de ${this.nome} em ${agressor.nome}.`);
            agressor.receberDano(agressor.ataque * balanceamento_js_1.PASSIVAS.contraAtaque, this, contexto, 'reflexo');
        }
        return sofrido;
    }
    // Se algum inimigo vivo está provocado por este Guerreiro.
    estaProvocando(contexto) {
        return contexto.inimigosDe(this).some((inimigo) => inimigo.efeitos.provocadorAtual() === this);
    }
}
exports.Guerreiro = Guerreiro;
// Mago: dano mágico. Passiva Pavio Curto: Raio Arcano detona a Queimadura.
class Mago extends Personagem {
    // Cria o Mago.
    constructor(id, nome, nivel) {
        super(id, nome, 'Mago', nivel);
        this.registrarHabilidades(new habilidades_js_1.BolaDeFogo(), new habilidades_js_1.RaioArcano(), new habilidades_js_1.ChuvaDeMeteoros());
    }
    // Soma ao Raio Arcano o dano restante da Queimadura do alvo.
    calcularDano(danoBase, alvo, contexto, habilidade) {
        const dano = super.calcularDano(danoBase, alvo, contexto, habilidade);
        const queimadura = alvo.efeitos.buscar('Queimadura');
        if (!(habilidade instanceof habilidades_js_1.RaioArcano) || !queimadura)
            return dano;
        alvo.efeitos.remover('Queimadura');
        const restante = queimadura.duracao * balanceamento_js_1.EFEITOS.queimadura.dano * (1 + balanceamento_js_1.PASSIVAS.pavioCurtoBonus);
        contexto.registro.registrar('acao', `Pavio Curto: ${this.nome} detona a Queimadura de ${alvo.nome}.`);
        return dano + restante;
    }
}
exports.Mago = Mago;
// Paladino: tanque. Passiva Baluarte: aliados recebem menos dano.
class Paladino extends Personagem {
    // Cria o Paladino.
    constructor(id, nome, nivel) {
        super(id, nome, 'Paladino', nivel);
        this.registrarHabilidades(new habilidades_js_1.ChamadoSagrado(), new habilidades_js_1.MarteloDoJulgamento(), new habilidades_js_1.Intocavel());
    }
    // Baluarte: aura de redução de dano para os aliados.
    reducaoConcedidaAosAliados() {
        return this.estaVivo() ? balanceamento_js_1.PASSIVAS.baluarte : 0;
    }
}
exports.Paladino = Paladino;
// Base abstrata dos inimigos, controlados pela máquina.
class Inimigo extends Jogador {
    // Cria o inimigo com os dados da ficha.
    constructor(id, dados, sufixo = '') {
        super(id, sufixo ? `${dados.nome} ${sufixo}` : dados.nome, dados);
        this._ameaca = new ia_js_1.TabelaAmeaca();
        this._especie = dados.nome;
        this._iniciativa = dados.iniciativa;
        this._estrategia = this.criarEstrategia(this._ameaca);
    }
    // Espécie do inimigo.
    get tipo() {
        return this._especie;
    }
    // Tabela de ameaça deste inimigo.
    get ameaca() {
        return this._ameaca;
    }
    // Iniciativa fixa da ficha.
    iniciativa(_rodada) {
        return this._iniciativa;
    }
    // A IA deste inimigo.
    estrategiaPropria() {
        return this._estrategia;
    }
    // Sofre o dano e anota a ameaça de quem causou.
    receberDano(dano, agressor, contexto, tipo) {
        const sofrido = super.receberDano(dano, agressor, contexto, tipo);
        if (agressor && sofrido > 0)
            this._ameaca.registrar(agressor, sofrido * balanceamento_js_1.AMEACA.porPontoDeDano);
        return sofrido;
    }
    // Curas dos heróis geram ameaça extra.
    perceberCura(curador, quantidade) {
        this._ameaca.registrar(curador, quantidade * balanceamento_js_1.AMEACA.porPontoDeCura);
    }
    // Cria a IA do inimigo.
    criarEstrategia(ameaca) {
        return new ia_js_1.EstrategiaPorAmeaca(ameaca);
    }
}
exports.Inimigo = Inimigo;
// Aranha Venenosa: ignora a ameaça e foca o herói com menos vida.
class AranhaVenenosa extends Inimigo {
    // Cria a aranha.
    constructor(id, sufixo = '') {
        super(id, balanceamento_js_1.INIMIGOS.aranhaVenenosa, sufixo);
        this.registrarHabilidades(new habilidades_js_1.Picada());
    }
    // IA que mira o herói mais fraco.
    criarEstrategia(ameaca) {
        return new ia_js_1.EstrategiaMenorVida(ameaca);
    }
}
exports.AranhaVenenosa = AranhaVenenosa;
// Base dos chefes: golpe anunciado, imunidade ao Stun e Fase de Ira.
class Chefe extends Inimigo {
    // Cria o chefe com os dados da ficha.
    constructor(id, dados) {
        super(id, dados);
        this._golpeAnunciado = null;
        this._turnosImuneAoStun = 0;
        this._atordoadoNesteTurno = false;
    }
    // Golpe anunciado para o próximo turno, se houver.
    get golpeAnunciado() {
        return this._golpeAnunciado;
    }
    // Turnos restantes de imunidade ao Stun.
    get turnosImuneAoStun() {
        return this._turnosImuneAoStun;
    }
    // Entrega o golpe anunciado para ser resolvido e limpa o anúncio.
    consumirGolpeAnunciado() {
        const golpe = this._golpeAnunciado;
        this._golpeAnunciado = null;
        return golpe;
    }
    // Alvo do golpe telegrafado: quem provoca; senão, o de maior ameaça; senão, o primeiro herói.
    escolherAlvoDoGolpe(contexto) {
        const provocador = this.efeitos.provocadorAtual();
        if (provocador && provocador.estaVivo())
            return provocador;
        const herois = contexto.inimigosDe(this);
        return this.ameaca.maisAmeacador(herois) ?? herois[0] ?? null;
    }
    // Fase de Ira: mais dano com pouca vida.
    calcularDano(danoBase, alvo, contexto, habilidade) {
        const dano = super.calcularDano(danoBase, alvo, contexto, habilidade);
        return this.fracaoDeVida < balanceamento_js_1.CHEFES.faseDeIraLimiteVida ? dano * (1 + balanceamento_js_1.CHEFES.faseDeIraBonus) : dano;
    }
    // Recusa o Stun durante a imunidade.
    podeReceber(efeito) {
        if (efeito.nome === 'Atordoado' && this._turnosImuneAoStun > 0)
            return false;
        return super.podeReceber(efeito);
    }
    // O Stun faz o chefe perder o turno, adiando o golpe anunciado em 1 turno e iniciando a imunidade.
    aoPerderTurnoPorAtordoamento(contexto) {
        super.aoPerderTurnoPorAtordoamento(contexto);
        if (this._golpeAnunciado) {
            contexto.registro.registrar('aviso', `${this._golpeAnunciado.habilidade.nome} foi adiado em 1 turno pelo Stun!`);
        }
        this._turnosImuneAoStun = balanceamento_js_1.EFEITOS.atordoamento.imunidadeDoChefe;
        this._atordoadoNesteTurno = true;
    }
    // No fim do turno: conta a imunidade e anuncia o próximo golpe, se ele estará pronto.
    aoFimDoTurno(contexto) {
        super.aoFimDoTurno(contexto);
        if (!this._atordoadoNesteTurno && this._turnosImuneAoStun > 0)
            this._turnosImuneAoStun -= 1;
        this._atordoadoNesteTurno = false;
        this.anunciarGolpeSePronto(contexto);
    }
    // Limpa anúncio e imunidade entre lutas.
    prepararNovaLuta() {
        super.prepararNovaLuta();
        this._golpeAnunciado = null;
        this._turnosImuneAoStun = 0;
    }
    // IA de chefe, que resolve o golpe anunciado antes de tudo.
    criarEstrategia(ameaca) {
        return new ia_js_1.EstrategiaChefe(ameaca, this);
    }
    // Anuncia o golpe se ele estiver pronto no próximo turno do chefe.
    anunciarGolpeSePronto(contexto) {
        const golpe = this.golpeTelegrafado;
        if (!this.estaVivo() || this._golpeAnunciado || golpe.recargaAtual > 1)
            return;
        const alvo = this.escolherAlvoDoGolpe(contexto);
        if (!alvo)
            return;
        this._golpeAnunciado = { habilidade: golpe, alvo };
        contexto.registro.registrar('aviso', `${this.nome} prepara ${golpe.nome} contra ${alvo.nome} (${golpe.valor} de dano)!`);
    }
}
exports.Chefe = Chefe;
// Chefe da Raid: Sopro Flamejante, Golpe Esmagador e Marca da Cinza.
class ChefeDaRaid extends Chefe {
    // Cria o Chefe da Raid.
    constructor(id) {
        super(id, balanceamento_js_1.INIMIGOS.chefeDaRaid);
        this._golpeEsmagador = new habilidades_js_1.GolpeEsmagador();
        this.registrarHabilidades(new habilidades_js_1.SoproFlamejante(), this._golpeEsmagador, new habilidades_js_1.MarcaDaCinza());
    }
    // O Golpe Esmagador.
    get golpeTelegrafado() {
        return this._golpeEsmagador;
    }
}
exports.ChefeDaRaid = ChefeDaRaid;
// Esqueleto: volta uma vez com 30% da vida (Reagrupar).
class Esqueleto extends Inimigo {
    // Cria o esqueleto.
    constructor(id, sufixo = '') {
        super(id, balanceamento_js_1.INIMIGOS.esqueleto, sufixo);
        this._jaReagrupou = false;
        this.registrarHabilidades(new habilidades_js_1.LaminaEnferrujada());
    }
    // Sofre o dano e, se cair pela primeira vez, se reagrupa.
    receberDano(dano, agressor, contexto, tipo) {
        const sofrido = super.receberDano(dano, agressor, contexto, tipo);
        if (!this.estaVivo() && !this._jaReagrupou) {
            this._jaReagrupou = true;
            this.definirVida(Math.ceil(this.vidaMaxima * balanceamento_js_1.INIMIGOS.esqueleto.vidaAoReagrupar));
            contexto.registro.registrar('aviso', `${this.nome} se reagrupa com ${this.vida} de vida!`);
        }
        return sofrido;
    }
}
exports.Esqueleto = Esqueleto;
// Golem de Pedra: imune a Veneno, Queimadura e Sangramento.
class GolemDePedra extends Inimigo {
    // Cria o golem.
    constructor(id, sufixo = '') {
        super(id, balanceamento_js_1.INIMIGOS.golemDePedra, sufixo);
        this.registrarHabilidades(new habilidades_js_1.PancadaSismica());
    }
    // Recusa qualquer dano contínuo.
    podeReceber(efeito) {
        return !efeito.ehDanoContinuo;
    }
}
exports.GolemDePedra = GolemDePedra;
// Guardião Caído, chefe da Masmorra.
class GuardiaoCaido extends Chefe {
    // Cria o Guardião Caído.
    constructor(id) {
        super(id, balanceamento_js_1.INIMIGOS.guardiaoCaido);
        this._golpeDevastador = new habilidades_js_1.GolpeDevastador();
        this.registrarHabilidades(this._golpeDevastador);
    }
    // O Golpe Devastador.
    get golpeTelegrafado() {
        return this._golpeDevastador;
    }
    // Mira o herói de maior ataque quando ninguém provoca.
    escolherAlvoDoGolpe(contexto) {
        const provocador = this.efeitos.provocadorAtual();
        if (provocador && provocador.estaVivo())
            return provocador;
        let maisForte = null;
        for (let heroi of contexto.inimigosDe(this)) {
            if (maisForte === null || heroi.ataque > maisForte.ataque) {
                maisForte = heroi;
            }
        }
        return maisForte;
    }
}
exports.GuardiaoCaido = GuardiaoCaido;

    },
    'game-data.js': function (module, exports, require) {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
(function () {
    "use strict";
    const characters = [
        {
            id: "guerreiro", name: "Guerreiro", role: "Tanque e controle", roleType: "tank",
            sprite: "assets/characters/guerreiro.png", spriteCols: 12, spriteRows: 8,
            stats: { hp: 110, atk: 16, def: 6, speed: 5 },
            lore: "Blindado em aço prateado com escudo carmesim. Controla multidões e cancela golpes telegrafados.",
            passive: "Contra-ataque: enquanto provoca inimigos, ao sofrer dano devolve 30% do ataque dele ao agressor.",
            skills: [
                { name: "Grito de Guerra", unlock: "Inicial", cooldown: 6, value: "Provocação", target: "Todos os inimigos", effect: "Provocado por 2 turnos e dano recebido -15%.", note: "Atrai o boss e os mobs ao redor para o Guerreiro." },
                { name: "Golpe Atordoante", unlock: "Inicial", cooldown: 5, value: "20 de dano", target: "Inimigo", effect: "Stun por 1 turno.", note: "O boss fica imune por 2 turnos depois." },
                { name: "Golpe Dilacerante", unlock: "Nível 2", cooldown: 3, value: "14 de dano", target: "Inimigo", effect: "Sangramento por 3 turnos.", note: "O Sangramento reduz a cura recebida pela metade." },
                { name: "Muralha", unlock: "Nível 3 (se disponível)", cooldown: 7, value: "Defesa", target: "Si mesmo", effect: "Dano recebido -35% por 2 turnos.", note: "" }
            ]
        },
        {
            id: "mago", name: "Mago", role: "Dano mágico", roleType: "damage",
            sprite: "assets/characters/mago.png", spriteCols: 6, spriteRows: 8,
            stats: { hp: 85, atk: 12, def: 3, speed: 6 },
            lore: "Arcanista de manto sombrio e orbes flutuantes. O Covil de Brasas favorece o dano do Mago.",
            passive: "Pavio Curto: Raio Arcano em alvo queimado consome a Queimadura e causa o dano restante de uma vez, com +25%.",
            skills: [
                { name: "Bola de Fogo", unlock: "Inicial", cooldown: 3, value: "32 de dano", target: "Inimigo", effect: "Queimadura por 2 turnos.", note: "" },
                { name: "Raio Arcano", unlock: "Inicial", cooldown: 2, value: "22 de dano", target: "Inimigo", effect: "Dano mágico.", note: "" },
                { name: "Chuva de Meteoros", unlock: "Nível 2", cooldown: 5, value: "15 de dano", target: "Todos os inimigos", effect: "Dano em área.", note: "Útil no Raid e na Masmorra." },
                { name: "Raio de Gelo", unlock: "Nível 3 (se disponível)", cooldown: 4, value: "20 de dano", target: "Inimigo", effect: "Congelado por 1 turno.", note: "Só entra se o status Congelado entrar." }
            ]
        },
        {
            id: "curandeiro", name: "Curandeiro", role: "Suporte", roleType: "healer",
            sprite: "assets/characters/curandeiro.png", spriteCols: 6, spriteRows: 8,
            stats: { hp: 95, atk: 12, def: 4, speed: 5 },
            lore: "Guardião das vestes esmeralda e cajado ancestral. Indispensável para purificar maldições nas incursões.",
            passive: "Esperança: aliados com menos de 30% da vida máxima recebem 50% a mais de cura. Vale só para aliados.",
            skills: [
                { name: "Cura", unlock: "Inicial", cooldown: 3, value: "25 de cura", target: "Aliado ou si mesmo", effect: "A vida não passa do máximo.", note: "Sangramento reduz a cura pela metade." },
                { name: "Purificar", unlock: "Inicial", cooldown: 3, value: "Remove status", target: "Aliado ou si mesmo", effect: "Remove Veneno, Queimadura e Sangramento.", note: "O ciclo de turno mantém Stun e Provocado até expirarem." },
                { name: "Cura em Grupo", unlock: "Nível 2", cooldown: 5, value: "12 de cura", target: "Todos os aliados", effect: "Cura em área.", note: "" },
                { name: "Luz Sagrada", unlock: "Nível 3 (se disponível)", cooldown: 3, value: "20 de dano", target: "Inimigo", effect: "Dano.", note: "Ataque para o Curandeiro não ficar inútil sozinho." }
            ]
        },
        {
            id: "paladino", name: "Paladino", role: "Tanque e dano sagrado", roleType: "tank",
            sprite: "assets/characters/paladino.png", spriteCols: 6, spriteRows: 8,
            stats: { hp: 115, atk: 17, def: 7, speed: 3 },
            lore: "Cavaleiro de armadura dourada. Sustenta a equipe mesmo agindo por último, com velocidade 3.",
            passive: "Baluarte: enquanto estiver vivo, os aliados recebem 10% menos dano. O Martelo do Julgamento ignora defesa.",
            skills: [
                { name: "Chamado Sagrado", unlock: "Inicial", cooldown: 5, value: "Provocação", target: "1 inimigo", effect: "Provocado por 2 turnos e dano recebido -30%.", note: "Foca um inimigo só, como o boss." },
                { name: "Martelo do Julgamento", unlock: "Inicial", cooldown: 4, value: "24 de dano", target: "Inimigo", effect: "Ignora a defesa do alvo.", note: "Substitui a Imposição de Mãos." },
                { name: "Intocável", unlock: "Nível 2", cooldown: 7, value: "Defesa", target: "Si mesmo", effect: "Imune a dano durante 1 ação do inimigo.", note: "" },
                { name: "Aura Protetora", unlock: "Nível 3 (se disponível)", cooldown: 7, value: "Defesa em grupo", target: "Todos os aliados", effect: "Dano recebido -15% por 2 turnos.", note: "" }
            ]
        },
        {
            id: "barbaro", name: "Bárbaro", role: "Dano físico", roleType: "damage",
            sprite: "assets/characters/barbaro.png", spriteCols: 6, spriteRows: 8,
            stats: { hp: 95, atk: 16, def: 4, speed: 5 },
            lore: "Guerreiro de elmo com chifres e machado pesado que converte ferimentos em força devastadora.",
            passive: "Dor é Poder: dano sofrido vira carga (máximo 15); o próximo ataque recebe 15% da carga. A Fúria chega a +50%.",
            skills: [
                { name: "Golpe Brutal", unlock: "Inicial", cooldown: 2, value: "28 de dano", target: "Inimigo", effect: "Dano físico.", note: "" },
                { name: "Frenesi", unlock: "Inicial", cooldown: 5, value: "Bônus", target: "Si mesmo", effect: "Ataque +30% por 2 turnos.", note: "Custa 10 de vida ao usar." },
                { name: "Redemoinho", unlock: "Nível 2", cooldown: 4, value: "16 de dano", target: "Todos os inimigos", effect: "Dano em área.", note: "" },
                { name: "Investida Selvagem", unlock: "Nível 3 (se disponível)", cooldown: 5, value: "34 de dano", target: "Inimigo", effect: "Dano.", note: "O Bárbaro sofre 10% do dano causado." }
            ]
        },
        {
            id: "assassino", name: "Assassino", role: "Dano explosivo", roleType: "damage",
            sprite: "assets/characters/assassino.png", spriteCols: 6, spriteRows: 8,
            stats: { hp: 90, atk: 19, def: 3, speed: 9 },
            lore: "Figura encapuzada de olhar escarlate e adagas gêmeas. Na Cripta Sombria, recebe +10% de dano.",
            passive: "Pelas costas: dano x1,5 contra alvo atordoado ou focado em outro herói. Emboscada: +3 de iniciativa na rodada 1.",
            skills: [
                { name: "Golpe pelas Costas", unlock: "Inicial", cooldown: 2, value: "34 de dano", target: "Inimigo", effect: "Dano x1,5 se o alvo estiver atordoado ou focado em outro herói.", note: "" },
                { name: "Lâmina Envenenada", unlock: "Inicial", cooldown: 3, value: "16 de dano", target: "Inimigo", effect: "Veneno por 3 turnos, até 3 cargas.", note: "" },
                { name: "Passo Sombrio", unlock: "Nível 2", cooldown: 5, value: "Esquiva", target: "Si mesmo", effect: "Desvia do próximo ataque recebido.", note: "" },
                { name: "Execução", unlock: "Nível 3 (se disponível)", cooldown: 6, value: "30 de dano", target: "Inimigo", effect: "Dano x2 se o alvo tiver menos de 25% de vida.", note: "" }
            ]
        }
    ];
    const enemies = [
        {
            id: "esqueleto", name: "Esqueleto", type: "Mob da Cripta", sprite: "assets/monsters/esqueleto.png", spriteCols: 12, spriteRows: 16,
            stats: { hp: 60, atk: 13, def: 4, speed: 5 },
            lore: "Sentinela reanimado das catacumbas. Suas lâminas oxidadas causam hemorragias persistentes.",
            ability: "Lâmina Enferrujada: recarga 3; causa Sangramento por 3 turnos.",
            behavior: "Ressurge uma vez com 30% da vida. Usa a lâmina quando disponível; caso contrário, ataca o herói da frente."
        },
        {
            id: "aranha", name: "Aranha Venenosa", type: "Mob da Cripta", sprite: "assets/monsters/aranha.png", spriteCols: 6, spriteRows: 8,
            stats: { hp: 45, atk: 11, def: 2, speed: 8 },
            lore: "Aracnídeo gigante que espreita nas teias superiores da cripta e injeta toxina cumulativa.",
            ability: "Picada: recarga 3; causa Veneno.",
            behavior: "Foca o herói com menos vida. O Veneno causa 5 de dano por carga, até 3 cargas."
        },
        {
            id: "golem", name: "Golem de Pedra", type: "Mob da Cripta", sprite: "assets/monsters/golem.png", spriteCols: 6, spriteRows: 8,
            stats: { hp: 100, atk: 14, def: 8, speed: 2 },
            lore: "Colosso rúnico talhado nas rochas abissais. Sua carapaça exige efeitos contínuos ou magia.",
            ability: "Pancada Sísmica: recarga 4; causa 10 de dano em área.",
            behavior: "Imune a Veneno, Queimadura e Sangramento; usa a Pancada Sísmica quando disponível."
        },
        {
            id: "guardiao", name: "Guardião Caído", type: "Chefe da Cripta", sprite: "assets/monsters/guardiao.png", spriteCols: 6, spriteRows: 8,
            stats: { hp: 220, atk: 18, def: 6, speed: 4, initiative: 10 },
            lore: "Um antigo guardião que teve sua alma consumida pela escuridão. Sua força devastadora representa o último obstáculo para aqueles que desejam conquistar a Cripta Sombria.",
            ability: "Golpe Devastador: recarga 3; causa 40 de dano em um alvo e é anunciado antes de ser executado.",
            behavior: "O anúncio dá uma rodada para preparar a defesa. Stun cancela o golpe; o alvo é provocado ou, sem provocação, o herói de maior ataque."
        },
        {
            id: "eldrath", name: "Eldrath, o Devorador", type: "Chefe da Raid", sprite: "assets/monsters/eldrath.png", spriteCols: 6, spriteRows: 8,
            stats: { hp: 400, atk: 20, def: 7, speed: 10, initiative: 10 },
            lore: "Uma criatura ancestral que domina o Covil de Brasas. Eldrath possui ataques devastadores e utiliza o poder das chamas para consumir seus adversários.",
            ability: "Esmagador: ataque anunciado com antecedência, indicando alvo e dano.",
            behavior: "Marca da Cinza tem contagem de 2 turnos; Crias atacam os heróis mais vulneráveis; Sopro Flamejante causa dano em área e Queimadura."
        }
    ];
    const maps = {
        arena: {
            id: "arena", name: "Arena de Areia Negra", image: "assets/dungeons/Arena_1x1_Arena de Areia Negra.png", available: true,
            description: "Uma arena de combate neutra onde dois campeões se enfrentam em um duelo individual. Aqui, somente a habilidade e a estratégia determinam o vencedor."
        },
        covil: {
            id: "covil", name: "Covil de Brasas", image: "assets/dungeons/RAID covil-de-brasas.png", available: true,
            description: "Nas profundezas de um covil tomado pelo fogo e pelas brasas, Eldrath, o Devorador, aguarda aqueles que ousam desafiar seu poder. Apenas uma equipe preparada conseguirá sobreviver."
        },
        cripta: {
            id: "cripta", name: "Cripta Sombria", image: "assets/dungeons/Masmorras cripta-sombria.png", available: true,
            description: "Uma antiga cripta esquecida, repleta de criaturas que vagam entre as sombras. Aventure-se por seus corredores, enfrente os guardiões e descubra os perigos que aguardam nas profundezas."
        },
        emBreve: {
            id: "emBreve", name: "Em breve", image: "", available: false,
            description: "Uma nova região aguarda para ser descoberta. Novos inimigos e desafios serão revelados em futuras atualizações."
        }
    };
    const stages = [
        { id: "1-1", title: "Primeiro contato", enemyIds: ["esqueleto", "aranha"] },
        { id: "1-2", title: "Profundezas da cripta", enemyIds: ["golem", "esqueleto"] },
        { id: "1-3", title: "Chefe final", enemyIds: ["guardiao"] }
    ];
    // Para adicionar uma masmorra: inclua seu mapa, estágios e este registro.
    const dungeons = [
        { mapId: "cripta", title: "Mapa 1 · Cripta Sombria", available: true, stageIds: ["1-1", "1-2", "1-3"] },
        { mapId: "emBreve", title: "Mapa 2 · Em breve", available: false, stageIds: [] }
    ];
    const modes = {
        duelo: {
            id: "duelo", name: "Duelo 1v1", mapId: "arena", slots: 2,
            description: "Entre em uma batalha individual contra outro campeão. Escolha seu personagem e enfrente um adversário em uma disputa onde apenas um sairá vitorioso.",
            details: ["Dois personagens diferentes", "Um jogador contra outro jogador ou bot", "Vence quem derrotar o adversário", "Limite de 30 rodadas", "Não concede XP", "Cenário: Arena de Areia Negra"],
            victory: "Derrote o outro campeão.", defeat: "Seja derrotado; o limite é de 30 rodadas.",
            hazard: "Arena neutra: sem alteração de status ou dano."
        },
        raid: {
            id: "raid", name: "Raid", mapId: "covil", slots: 4,
            description: "Reúna uma equipe de quatro campeões e enfrente uma criatura extremamente poderosa. Trabalhe em equipe, combine habilidades e sobreviva aos ataques devastadores do chefe.",
            details: ["Quatro personagens diferentes", "Necessário 1 Tank, 1 Curandeiro e 2 personagens de dano", "Chefe principal: Eldrath, o Devorador", "Limite de 30 rodadas", "Concede XP em caso de vitória", "Cenário: Covil de Brasas"],
            victory: "Derrote Eldrath.", defeat: "A equipe cai ou o combate atinge 30 rodadas.",
            hazard: "Queimadura dura +1 turno; Mago recebe +10% de dano no Covil de Brasas."
        },
        masmorra: {
            id: "masmorra", name: "Masmorra", mapId: "cripta", slots: 2,
            description: "Explore masmorras perigosas, enfrente grupos de monstros e sobreviva a diferentes estágios até encontrar o chefe final. Sua equipe precisará trabalhar em conjunto para concluir a campanha.",
            details: ["Dois personagens diferentes", "Três estágios na Cripta Sombria", "Vida mantida entre estágios", "Caídos retornam com 25% da vida; sobreviventes recuperam 15% da vida máxima", "Limite de 30 rodadas por estágio", "Concede XP conforme a progressão"],
            victory: "Conclua os três estágios e derrote o Guardião Caído.", defeat: "Os dois heróis caem no mesmo estágio ou o estágio atinge 30 rodadas.",
            hazard: "Sangramento dura +1 turno; Assassino recebe +10% de dano na Cripta Sombria."
        }
    };
    function validateRoster(modeId, characterIds) {
        const mode = modes[modeId];
        if (!mode)
            return { valid: false, message: "Escolha um modo para continuar." };
        if (new Set(characterIds).size !== characterIds.length)
            return { valid: false, message: "Não é permitido repetir personagens." };
        if (characterIds.some(function (id) { return !characters.some(function (hero) { return hero.id === id; }); })) {
            return { valid: false, message: "A equipe contém um personagem desconhecido." };
        }
        if (characterIds.length < mode.slots)
            return { valid: false, message: "Escolha " + (mode.slots - characterIds.length) + " personagem(ns) para completar a equipe." };
        if (characterIds.length !== mode.slots)
            return { valid: false, message: "Este modo aceita exatamente " + mode.slots + " personagem(ns)." };
        if (mode.id === "raid") {
            const party = characterIds.map(function (id) { return characters.find(function (hero) { return hero.id === id; }); });
            const tanks = party.filter(function (hero) { return hero.roleType === "tank"; }).length;
            const healers = party.filter(function (hero) { return hero.roleType === "healer"; }).length;
            const damage = party.filter(function (hero) { return hero.roleType === "damage"; }).length;
            if (tanks !== 1)
                return { valid: false, message: "A Raid exige exatamente 1 Tank. A equipe tem " + tanks + "." };
            if (healers !== 1)
                return { valid: false, message: "A Raid exige exatamente 1 Curandeiro. A equipe tem " + healers + "." };
            if (damage !== 2)
                return { valid: false, message: "A Raid exige exatamente 2 personagens de dano. A equipe tem " + damage + "." };
        }
        if (mode.id === "masmorra") {
            const party = characterIds.map(function (id) { return characters.find(function (hero) { return hero.id === id; }); });
            const tanks = party.filter(function (hero) { return hero.roleType === "tank"; }).length;
            if (tanks !== 1)
                return { valid: false, message: "A Masmorra exige exatamente 1 Tank. A equipe tem " + tanks + "." };
            if (!party.some(function (hero) { return hero.id === "curandeiro"; }))
                return { valid: false, message: "A Masmorra exige um Curandeiro na equipe." };
        }
        return { valid: true, message: mode.id === "raid" ? "Composição válida: 1 Tank, 1 Curandeiro e 2 personagens de dano." : "Equipe válida para este modo." };
    }
    window.EldrathGameData = { characters: characters, enemies: enemies, maps: maps, stages: stages, dungeons: dungeons, modes: modes, validateRoster: validateRoster };
}());

    },
    'game-engine.js': function (module, exports, require) {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const balanceamento_js_1 = require("./balanceamento.js");
const jogo_js_1 = require("./jogo.js");
const CLASSE_POR_ID = {
    guerreiro: 'Guerreiro',
    paladino: 'Paladino',
    curandeiro: 'Curandeiro',
    mago: 'Mago',
    barbaro: 'Barbaro',
    assassino: 'Assassino',
};
const ID_DA_CONTA = 'abismo-de-eldrath-local';
let repositorio;
try {
    repositorio = new jogo_js_1.RepositorioLocalStorage(window.localStorage, 'abismo-de-eldrath:contas');
    repositorio.buscar('__teste_de_armazenamento__');
}
catch {
    repositorio = new jogo_js_1.RepositorioEmMemoria();
}
const jogo = new jogo_js_1.Jogo(repositorio);
const eventos = [];
jogo.aoRegistrarEvento((evento) => eventos.push(evento));
function classeDoPersonagem(id) {
    const classe = CLASSE_POR_ID[id];
    if (!classe)
        throw new Error('Classe desconhecida: ' + id);
    return classe;
}
function garantirConta(personagens) {
    let conta;
    try {
        conta = jogo.abrirConta(ID_DA_CONTA);
    }
    catch {
        conta = jogo.criarConta(ID_DA_CONTA);
    }
    const cadastrados = new Set(conta.personagens.map((personagem) => personagem.classe));
    personagens.forEach((personagem) => {
        const classe = classeDoPersonagem(personagem.id);
        if (!cadastrados.has(classe))
            jogo.cadastrarPersonagem(ID_DA_CONTA, classe, personagem.name);
    });
}
function sincronizarCatalogo() {
    const dados = window.EldrathGameData;
    if (!dados)
        return;
    const classes = jogo.listarClasses();
    dados.characters.forEach((personagem) => {
        const ficha = classes.find((item) => item.classe === CLASSE_POR_ID[personagem.id]);
        if (!ficha)
            return;
        personagem.stats = { hp: ficha.vida, atk: ficha.ataque, def: ficha.defesa, speed: ficha.velocidade };
        personagem.skills = ficha.habilidades.map((habilidade) => {
            const anterior = personagem.skills.find((item) => item.name === habilidade.nome) || {};
            const dadosHabilidade = Object.values(balanceamento_js_1.HABILIDADES).find((item) => item.nome === habilidade.nome);
            let valor = anterior.value || 'Conforme habilidade';
            if (dadosHabilidade) {
                valor = !dadosHabilidade.valor ? 'Efeito de estado' :
                    (/cura/i.test(dadosHabilidade.descricao) ? dadosHabilidade.valor + ' de cura' : dadosHabilidade.valor + ' de dano');
            }
            return {
                name: habilidade.nome,
                unlock: habilidade.nivelDeDesbloqueio <= 1 ? 'Inicial' : 'Nível ' + habilidade.nivelDeDesbloqueio,
                cooldown: habilidade.recarga,
                value: valor,
                target: anterior.target || 'Conforme descrição',
                effect: habilidade.descricao,
                note: anterior.note || '',
            };
        });
    });
    Object.keys(balanceamento_js_1.INIMIGOS).forEach((key) => {
        const inimigo = balanceamento_js_1.INIMIGOS[key];
        const ficha = dados.enemies.find((item) => item.name === inimigo.nome || (key === 'chefeDaRaid' && item.id === 'eldrath'));
        if (ficha)
            ficha.stats = { ...ficha.stats, hp: inimigo.vida, atk: inimigo.ataque, def: inimigo.defesa, speed: inimigo.velocidade };
    });
}
function iniciarBatalha(config) {
    const personagens = config.characters || [];
    garantirConta(personagens);
    eventos.length = 0;
    const selecionados = personagens.map((personagem) => ({ idConta: ID_DA_CONTA, classe: classeDoPersonagem(personagem.id) }));
    if (config.mode === 'duelo') {
        if (selecionados.length !== 2)
            throw new Error('O Duelo precisa de dois personagens.');
        return jogo.iniciarDuelo(selecionados[0], selecionados[1], 'ia-atenta', 'jogador');
    }
    if (config.mode === 'raid')
        return jogo.iniciarRaid(ID_DA_CONTA, selecionados.map((item) => item.classe), 'jogador');
    if (config.mode === 'masmorra')
        return jogo.iniciarMasmorra(ID_DA_CONTA, selecionados.map((item) => item.classe), 'jogador');
    throw new Error('Modo de batalha desconhecido.');
}
const runtime = {
    balance: { classes: jogo.listarClasses(), habilidades: balanceamento_js_1.HABILIDADES, inimigos: balanceamento_js_1.INIMIGOS },
    classes: () => jogo.listarClasses(),
    getState: () => jogo.estadoDaBatalha(),
    getActions: () => jogo.acoesDisponiveis(),
    getEvents: () => eventos.slice(),
    execute: (nome, alvoId) => jogo.executarAcao(nome, alvoId || null),
    advanceAI: () => jogo.avancarTurnoIA(),
    start: iniciarBatalha,
    synchronizeCatalog: sincronizarCatalogo,
};
sincronizarCatalogo();
window.EldrathGameRuntime = runtime;
window.addEventListener('eldrath:battle:requested', (event) => {
    try {
        const config = event.detail;
        const estado = iniciarBatalha(config);
        window.dispatchEvent(new CustomEvent('eldrath:battle:started', { detail: { state: estado } }));
    }
    catch (error) {
        const message = error instanceof Error ? error.message : String(error);
        window.dispatchEvent(new CustomEvent('eldrath:battle:error', { detail: { message } }));
    }
});

    },
    'combat-animations.js': function (module, exports, require) {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
(function () {
    "use strict";
    const DATA = window.EldrathGameData;
    const byId = Object.fromEntries(DATA.characters.map(function (hero) { return [hero.id, hero]; }));
    function setFrame(node, hero, row, column) {
        const cols = hero.spriteCols || 6;
        const rows = hero.spriteRows || 8;
        node.style.backgroundImage = "url('" + encodeURI(hero.sprite) + "')";
        node.style.backgroundSize = (cols * 100) + "% " + (rows * 100) + "%";
        node.style.backgroundPosition = (cols === 1 ? 0 : column / (cols - 1) * 100) + "% " + (rows === 1 ? 0 : row / (rows - 1) * 100) + "%";
    }
    function animateFrames(node, hero, row, count, interval) {
        let frame = 0;
        setFrame(node, hero, row, frame);
        const timer = window.setInterval(function () {
            frame = (frame + 1) % Math.max(1, count);
            setFrame(node, hero, row, frame);
        }, interval || 90);
        return function () {
            window.clearInterval(timer);
            setFrame(node, hero, 0, 0);
        };
    }
    function getStage(source, target) {
        return (source && source.closest(".flow-animation-scene, .flow-battle-board")) ||
            (target && target.closest(".flow-animation-scene, .flow-battle-board"));
    }
    function placeEffect(stage, target, className) {
        if (!stage || !target)
            return null;
        const stageRect = stage.getBoundingClientRect();
        const targetRect = target.getBoundingClientRect();
        const effect = document.createElement("span");
        effect.className = className;
        effect.style.left = (targetRect.left - stageRect.left + targetRect.width / 2 - 30) + "px";
        effect.style.top = (targetRect.top - stageRect.top + targetRect.height / 2 - 30) + "px";
        stage.appendChild(effect);
        window.setTimeout(function () { effect.remove(); }, 1100);
        return effect;
    }
    function animateProjectile(stage, source, target) {
        return new Promise(function (resolve) {
            if (!stage || !source || !target) {
                resolve();
                return;
            }
            const stageRect = stage.getBoundingClientRect();
            const fromRect = source.getBoundingClientRect();
            const toRect = target.getBoundingClientRect();
            const fromX = fromRect.left - stageRect.left + fromRect.width * 0.68;
            const fromY = fromRect.top - stageRect.top + fromRect.height * 0.36;
            const toX = toRect.left - stageRect.left + toRect.width * 0.47;
            const toY = toRect.top - stageRect.top + toRect.height * 0.43;
            const fireball = document.createElement("span");
            fireball.className = "effect-fireball";
            fireball.style.left = (fromX - 12) + "px";
            fireball.style.top = (fromY - 12) + "px";
            stage.appendChild(fireball);
            const movement = fireball.animate([
                { transform: "translate(0, 0) scale(.72)" },
                { transform: "translate(" + (toX - fromX) + "px, " + (toY - fromY) + "px) scale(1.2)" }
            ], { duration: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 350 : 760, easing: "linear", fill: "forwards" });
            movement.onfinish = function () {
                fireball.remove();
                placeEffect(stage, target, "effect-impact");
                resolve();
            };
            movement.oncancel = function () { fireball.remove(); resolve(); };
        });
    }
    async function play(heroId, source, target) {
        const hero = byId[heroId];
        if (!hero || !source)
            return false;
        const stage = getStage(source, target);
        const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        const duration = reduced ? 350 : 880;
        if (hero.id === "mago") {
            const stopFrames = animateFrames(source, hero, 2, Math.min(6, hero.spriteCols), 95);
            await new Promise(function (resolve) { window.setTimeout(resolve, reduced ? 90 : 230); });
            await animateProjectile(stage, source, target);
            stopFrames();
            return true;
        }
        if (hero.id === "curandeiro") {
            const stopFrames = animateFrames(source, hero, 2, Math.min(6, hero.spriteCols), 115);
            await new Promise(function (resolve) { window.setTimeout(resolve, reduced ? 180 : 420); });
            let ally = null;
            if (stage) {
                const sourceUnit = source.closest(".flow-battle-unit, .demo-unit");
                const sourceSide = sourceUnit && sourceUnit.classList.contains("hero") ? "hero" : "";
                const allies = Array.from(stage.querySelectorAll(".flow-battle-unit.hero .hero-sprite, .demo-unit.hero .hero-sprite"));
                const requestedUnit = target && target.closest(".flow-battle-unit, .demo-unit");
                ally = requestedUnit && requestedUnit.classList.contains("hero") ? target :
                    (allies.find(function (sprite) { return sprite !== source && sourceSide; }) || source);
            }
            placeEffect(stage, ally, "effect-heal");
            await new Promise(function (resolve) { window.setTimeout(resolve, reduced ? 120 : 380); });
            stopFrames();
            return true;
        }
        const stopFrames = animateFrames(source, hero, 1, Math.min(6, hero.spriteCols), 82);
        let offset = 190;
        if (target) {
            const sourceRect = source.getBoundingClientRect();
            const targetRect = target.getBoundingClientRect();
            const delta = targetRect.left + targetRect.width / 2 - sourceRect.left - sourceRect.width / 2;
            const direction = delta >= 0 ? 1 : -1;
            offset = direction * Math.max(70, Math.min(460, Math.abs(delta) - targetRect.width * 0.45));
        }
        const motion = source.animate([
            { transform: "translateX(0)" },
            { transform: "translateX(" + offset + "px)", offset: .58 },
            { transform: "translateX(0)" }
        ], { duration: duration, easing: "cubic-bezier(.2,.72,.22,1)" });
        await new Promise(function (resolve) { window.setTimeout(function () { placeEffect(stage, target, "effect-slash"); resolve(); }, reduced ? 90 : duration * .48); });
        await motion.finished.catch(function () { });
        stopFrames();
        return true;
    }
    async function playEnemy(source, target) {
        if (!source || !target)
            return false;
        const stage = getStage(source, target);
        const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        const sourceRect = source.getBoundingClientRect();
        const targetRect = target.getBoundingClientRect();
        const delta = targetRect.left + targetRect.width / 2 - sourceRect.left - sourceRect.width / 2;
        const offset = (delta >= 0 ? 1 : -1) * Math.max(42, Math.min(280, Math.abs(delta) - targetRect.width * .4));
        const movement = source.animate([
            { transform: "translateX(0)" },
            { transform: "translateX(" + offset + "px)" },
            { transform: "translateX(0)" }
        ], { duration: reduced ? 300 : 620, easing: "cubic-bezier(.2,.72,.22,1)" });
        await new Promise(function (resolve) { window.setTimeout(function () { placeEffect(stage, target, "effect-impact"); resolve(); }, reduced ? 100 : 300); });
        await movement.finished.catch(function () { });
        return true;
    }
    function createSprite(hero, className) {
        const sprite = document.createElement("div");
        sprite.className = (className || "hero-sprite") + (hero.spriteCols === 12 ? " cols-12" : "");
        setFrame(sprite, hero, 0, 0);
        return sprite;
    }
    window.EldrathCombatAnimations = { play: play, playEnemy: playEnemy, createSprite: createSprite, setFrame: setFrame };
}());

    },
    'navigation.js': function (module, exports, require) {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
(function () {
    "use strict";
    const DATA = window.EldrathGameData;
    const sceneFrame = document.getElementById("sceneFrame");
    const flow = document.createElement("section");
    flow.id = "eldrathFlow";
    flow.className = "eldrath-flow";
    flow.setAttribute("aria-live", "polite");
    sceneFrame.appendChild(flow);
    const state = {
        screen: "menu",
        modeId: null,
        mapId: null,
        selectedHeroIds: [],
        focusedHeroId: "guerreiro",
        message: "",
        battleState: null,
        battleBusy: false,
        battleError: ""
    };
    function esc(value) {
        return String(value == null ? "" : value)
            .replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;")
            .replace(/"/g, "&quot;")
            .replace(/'/g, "&#39;");
    }
    function asset(path) { return encodeURI(path); }
    function heroById(id) { return DATA.characters.find(function (hero) { return hero.id === id; }); }
    function enemyById(id) { return DATA.enemies.find(function (enemy) { return enemy.id === id; }); }
    function currentMode() { return DATA.modes[state.modeId]; }
    function currentMap() { return DATA.maps[state.mapId]; }
    function selectedHeroes() { return state.selectedHeroIds.map(heroById).filter(Boolean); }
    function header(title, step) {
        return "<header class='flow-topbar'>" +
            "<button type='button' class='flow-back' data-action='back' aria-label='Voltar à etapa anterior'>VOLTAR</button>" +
            "<div><div class='flow-brand'>ABISMO DE ELDRATH</div><div class='flow-step'>" + esc(step) + "</div></div>" +
            "<h1>" + esc(title) + "</h1>" +
            "</header>";
    }
    function heroSprite(hero, extraClass) {
        return "<div class='hero-sprite" + (hero.spriteCols === 12 ? " cols-12" : "") + " " + (extraClass || "") + "' data-hero-sprite='" + esc(hero.id) + "' aria-label='" + esc(hero.name) + "'></div>";
    }
    function enemySprite(enemy, extraClass) {
        return "<div class='enemy-sprite" + (enemy.spriteCols === 12 ? " cols-12" : "") + (enemy.spriteRows === 16 ? " rows-16" : "") + " " + (extraClass || "") + "' data-enemy-sprite='" + esc(enemy.id) + "' aria-label='" + esc(enemy.name) + "'></div>";
    }
    function image(src, alt, className) {
        return "<img class='" + esc(className || "") + "' src='" + esc(asset(src)) + "' alt='" + esc(alt) + "' loading='lazy'>";
    }
    function skillList(hero) {
        return "<div class='flow-skill-list'>" + hero.skills.map(function (skill) {
            return "<article class='flow-skill'><h4>" + esc(skill.name) + "</h4>" +
                "<p><b>Desbloqueio:</b> " + esc(skill.unlock) + " · <b>Recarga:</b> " + esc(skill.cooldown) + " turnos</p>" +
                "<p><b>Valor/alvo:</b> " + esc(skill.value) + " · " + esc(skill.target) + "</p>" +
                "<p><b>Efeito:</b> " + esc(skill.effect) + "</p>" +
                (skill.note ? "<p><b>Nota:</b> " + esc(skill.note) + "</p>" : "") +
                "</article>";
        }).join("") + "</div>";
    }
    function isTeamValid() {
        return DATA.validateRoster(state.modeId, state.selectedHeroIds).valid;
    }
    function teamMessage() {
        return DATA.validateRoster(state.modeId, state.selectedHeroIds).message;
    }
    function partySlots() {
        const mode = currentMode();
        if (!mode)
            return "";
        const labels = mode.id === "duelo" ? ["Campeão 1", "Campeão 2"] :
            (mode.id === "raid" ? ["Tank", "Curandeiro", "Dano 1", "Dano 2"] : ["Aventureiro 1", "Aventureiro 2"]);
        const slots = labels.map(function (label, index) {
            const hero = heroById(state.selectedHeroIds[index]);
            if (!hero)
                return "<div class='flow-party-slot'><b>" + esc(label) + "</b><br>Vazio</div>";
            return "<div class='flow-party-slot filled'><b>" + esc(label) + "</b><br>" + esc(hero.name) +
                " <button type='button' class='flow-small-btn secondary' data-action='remove-hero' data-id='" + esc(hero.id) + "' aria-label='Remover " + esc(hero.name) + "'>×</button></div>";
        }).join("");
        const valid = isTeamValid();
        return "<section class='flow-panel flow-party'><h2 class='flow-section-title'>EQUIPE · " + state.selectedHeroIds.length + "/" + mode.slots + "</h2>" +
            "<div class='flow-party-slots'>" + slots + "</div>" +
            "<div class='flow-validation " + (valid ? "good" : (state.selectedHeroIds.length >= mode.slots ? "bad" : "")) + "'>" + esc(teamMessage()) + "</div></section>";
    }
    function renderModes() {
        const modeList = [DATA.modes.duelo, DATA.modes.raid, DATA.modes.masmorra];
        const cards = modeList.map(function (mode) {
            const map = DATA.maps[mode.mapId];
            return "<article class='flow-card flow-mode-card'>" +
                "<div class='flow-card-head'><h2>" + esc(mode.name) + "</h2><p>" + mode.slots + " personagem(ns) · 30 rodadas" + (mode.id === "masmorra" ? " por estágio" : "") + "</p></div>" +
                "<div class='flow-map-preview'>" + image(map.image, map.name, "") + "</div>" +
                "<div class='flow-mode-copy'>" + esc(mode.description) + "</div>" +
                "<ul class='flow-list'>" + mode.details.map(function (detail) { return "<li>" + esc(detail) + "</li>"; }).join("") + "</ul>" +
                "<div class='flow-mode-copy'><b>Vitória:</b> " + esc(mode.victory) + "<br><b>Derrota/limite:</b> " + esc(mode.defeat) + "<br><b>Cenário:</b> " + esc(mode.hazard) + "</div>" +
                "<div class='flow-mode-foot'><span class='flow-tag'>" + esc(mode.id === "raid" ? "BOSS" : (mode.id === "duelo" ? "1V1" : "CAMPANHA")) + "</span>" +
                "<button type='button' class='flow-btn gold' data-action='select-mode' data-id='" + esc(mode.id) + "'>SELECIONAR</button></div></article>";
        }).join("");
        return header("SELEÇÃO DO MODO", "ETAPA 1 · MODO DE JOGO") +
            "<div class='flow-body'><div class='flow-wrap'><h2 class='flow-page-title'>ESCOLHA SEU DESAFIO</h2>" +
            "<p class='flow-lead'>Leia as regras, a equipe exigida e as condições antes de entrar na jornada.</p><div class='flow-mode-grid'>" + cards + "</div></div></div>";
    }
    function renderMaps() {
        const mode = currentMode();
        let cards = "";
        if (mode.id === "masmorra") {
            cards = DATA.dungeons.map(function (entry) {
                const map = DATA.maps[entry.mapId];
                if (!map)
                    return "";
                if (!entry.available || !map.available) {
                    return "<article class='flow-card flow-map-card is-disabled'><div class='flow-empty'><div class='flow-section-title'>" + esc(entry.title) + "</div><div>EM BREVE</div><p>" + esc(map.description) + "</p><p>Adicione o mapa, seus estágios e um registro em DATA.dungeons para expandir esta lista.</p></div></article>";
                }
                const stages = entry.stageIds.map(function (stageId) {
                    const stage = DATA.stages.find(function (item) { return item.id === stageId; });
                    return stage ? "Estágio " + stage.id + " · " + stage.title : "";
                }).filter(Boolean).join(" · ");
                return "<article class='flow-card flow-map-card " + (state.mapId === map.id ? "is-selected" : "") + "'>" +
                    image(map.image, map.name, "") + "<div class='map-info'><h3>" + esc(entry.title.toUpperCase()) + "</h3>" +
                    "<p>" + esc(map.description) + "</p><p class='flow-inline-rule'>" + esc(stages) + "</p>" +
                    "<button type='button' class='flow-small-btn' data-action='select-map' data-id='" + esc(map.id) + "'>" + (state.mapId === map.id ? "SELECIONADO" : "SELECIONAR MAPA") + "</button></div></article>";
            }).join("");
        }
        else {
            const map = DATA.maps[mode.mapId];
            cards = "<article class='flow-card flow-map-card is-selected'>" + image(map.image, map.name, "") +
                "<div class='map-info'><h3>" + esc(map.name.toUpperCase()) + "</h3><p>" + esc(map.description) + "</p>" +
                (mode.id === "raid" ? "<p class='flow-inline-rule'><b>Eldrath, o Devorador:</b> " + esc(enemyById("eldrath").lore) + "</p>" : "") +
                "<button type='button' class='flow-small-btn' data-action='select-map' data-id='" + esc(map.id) + "'>" + (state.mapId === map.id ? "SELECIONADO" : "SELECIONAR MAPA") + "</button></div></article>";
        }
        const selected = state.mapId ? DATA.maps[state.mapId] : null;
        return header("SELEÇÃO DO MAPA", "ETAPA 2 · " + mode.name.toUpperCase()) +
            "<div class='flow-body'><div class='flow-wrap'><h2 class='flow-page-title'>" + esc(mode.id === "masmorra" ? "ESCOLHA UMA MASMORRA" : "CENÁRIO DO MODO") + "</h2>" +
            "<p class='flow-lead'>" + esc(mode.id === "masmorra" ? "A Cripta Sombria está disponível. O segundo espaço fica reservado para uma região futura." : "Este modo usa o cenário original indicado abaixo.") + "</p>" +
            "<div class='flow-map-grid'>" + cards + "</div><div class='flow-action-row'><span class='flow-hint'>" + esc(selected ? "Mapa selecionado: " + selected.name : "Selecione um mapa para continuar.") + "</span>" +
            "<button type='button' class='flow-btn gold' data-action='continue-maps' " + (selected && selected.available ? "" : "disabled") + ">CONTINUAR</button></div></div></div>";
    }
    function renderCharacterDetail(hero) {
        if (!hero)
            return "<aside class='flow-detail'><div class='flow-empty'>Selecione um campeão para ver a descrição completa.</div></aside>";
        const selected = state.selectedHeroIds.indexOf(hero.id) !== -1;
        return "<aside class='flow-detail'>" + heroSprite(hero, "") +
            "<h2>" + esc(hero.name) + "</h2><p class='role-line'>" + esc(hero.role) + "</p>" +
            "<div class='flow-stat-grid'><div class='flow-stat'><b>VIDA</b><span>" + hero.stats.hp + "</span></div><div class='flow-stat'><b>ATAQUE</b><span>" + hero.stats.atk + "</span></div><div class='flow-stat'><b>DEFESA</b><span>" + hero.stats.def + "</span></div><div class='flow-stat'><b>VEL.</b><span>" + hero.stats.speed + "</span></div></div>" +
            "<p class='flow-detail-copy'>" + esc(hero.lore) + "</p><div class='flow-passive'><b>PASSIVA:</b> " + esc(hero.passive) + "</div>" +
            "<h3 class='flow-section-title'>HABILIDADES E DESBLOQUEIOS</h3>" + skillList(hero) +
            "<button type='button' class='flow-btn " + (selected ? "secondary" : "gold") + "' data-action='toggle-hero' data-id='" + esc(hero.id) + "' style='width:100%;margin-top:14px'>" + (selected ? "REMOVER DA EQUIPE" : "ADICIONAR À EQUIPE") + "</button></aside>";
    }
    function renderCharacters() {
        const mode = currentMode();
        const selected = new Set(state.selectedHeroIds);
        const roster = DATA.characters.map(function (hero) {
            const flags = (state.focusedHeroId === hero.id ? " is-focused" : "") + (selected.has(hero.id) ? " is-selected" : "");
            return "<article class='flow-card flow-character-card" + flags + "'>" + heroSprite(hero, "") +
                "<h3>" + esc(hero.name) + "</h3><p>" + esc(hero.role) + "</p>" +
                "<button type='button' class='flow-small-btn secondary' data-action='inspect-hero' data-id='" + esc(hero.id) + "'>VER DETALHES</button></article>";
        }).join("");
        const focus = heroById(state.focusedHeroId) || DATA.characters[0];
        const valid = isTeamValid();
        return header("SELEÇÃO DE PERSONAGENS", "ETAPA 3 · " + mode.name.toUpperCase()) +
            "<div class='flow-body'><div class='flow-wrap'><h2 class='flow-page-title'>ESCOLHA SEUS CAMPEÕES</h2>" +
            "<p class='flow-lead'>" + (mode.id === "raid" ? "Monte 1 Tank, 1 Curandeiro e 2 personagens de dano. Cada personagem só pode entrar uma vez." : "Escolha " + mode.slots + " personagens diferentes. Consulte atributos e habilidades antes de confirmar.") + "</p>" +
            partySlots() + "<div class='flow-character-layout'><div class='flow-roster'>" + roster + "</div>" + renderCharacterDetail(focus) + "</div>" +
            "<div class='flow-action-row'><span class='flow-hint'>" + esc(teamMessage()) + "</span>" +
            "<button type='button' class='flow-btn gold' data-action='continue-characters' " + (valid ? "" : "disabled") + ">PREPARAR BATALHA</button></div></div></div>";
    }
    function enemyCard(enemy) {
        return "<article class='flow-enemy-card'>" + enemySprite(enemy, "") + "<div><h4>" + esc(enemy.name) + "</h4>" +
            "<p>" + esc(enemy.lore) + "</p><p><b>Habilidade:</b> " + esc(enemy.ability) + "</p><p><b>Comportamento:</b> " + esc(enemy.behavior) + "</p>" +
            "<p class='flow-hint'>VIDA " + enemy.stats.hp + " · ATAQUE " + enemy.stats.atk + " · DEFESA " + enemy.stats.def + " · VEL. " + enemy.stats.speed + (enemy.stats.initiative ? " · INICIATIVA " + enemy.stats.initiative : "") + "</p></div></article>";
    }
    function miniParty() {
        return "<div class='flow-party-mini'>" + selectedHeroes().map(function (hero) {
            return "<div class='mini-hero'>" + heroSprite(hero, "") + "<span>" + esc(hero.name) + "<br>" + esc(hero.role) + "</span></div>";
        }).join("") + "</div>";
    }
    function currentDungeonStages() {
        const entry = DATA.dungeons.find(function (item) { return item.mapId === state.mapId && item.available; });
        return entry ? entry.stageIds.map(function (stageId) { return DATA.stages.find(function (stage) { return stage.id === stageId; }); }).filter(Boolean) : [];
    }
    function stageCards() {
        return currentDungeonStages().map(function (stage) {
            const list = stage.enemyIds.map(function (id) { return enemyCard(enemyById(id)); }).join("");
            return "<article class='flow-stage-card'><h3>ESTÁGIO " + esc(stage.id) + " · " + esc(stage.title.toUpperCase()) + "</h3><div class='flow-stage-enemies'>" + list + "</div></article>";
        }).join("");
    }
    function animationPreview() {
        const first = selectedHeroes()[0];
        const second = selectedHeroes()[1] || first;
        const target = state.modeId === "duelo" ? null : (state.modeId === "raid" ? enemyById("eldrath") : enemyById("guardiao"));
        const duelTarget = selectedHeroes()[1] || selectedHeroes()[0];
        const targetMarkup = target ? enemySprite(target, "demo-target") : heroSprite(duelTarget, "demo-target");
        return "<section class='flow-animation-box'><h3 class='flow-section-title'>TESTAR ANIMAÇÕES</h3><p class='flow-hint'>A animação usa os sprites originais. Combatentes de curta distância avançam, atacam e retornam; o Mago lança a Bola de Fogo em linha reta.</p>" +
            "<div class='flow-animation-controls'>" + selectedHeroes().map(function (hero) {
            return "<button type='button' class='flow-small-btn secondary' data-action='play-preview' data-id='" + esc(hero.id) + "'>ANIMAR " + esc(hero.name.toUpperCase()) + "</button>";
        }).join("") + "</div>" +
            "<div class='flow-animation-scene' id='animation-preview'><div class='demo-unit hero' data-demo-unit='" + esc(first.id) + "'>" + heroSprite(first, "demo-source") + "</div>" +
            (second && second.id !== first.id ? "<div class='demo-unit hero' style='left:29%;transform:scale(.78)' data-demo-unit='" + esc(second.id) + "'>" + heroSprite(second, "") + "</div>" : "") +
            "<div class='demo-unit enemy' data-demo-unit='target'>" + targetMarkup + "</div><span class='demo-label'>" + esc(target ? target.name : duelTarget.name) + "</span></div></section>";
    }
    function renderPreparation() {
        const mode = currentMode();
        const map = currentMap();
        let content = "";
        if (mode.id === "duelo") {
            content = "<section class='flow-panel'><h2 class='flow-section-title'>CONFRONTO</h2>" + miniParty() +
                "<p class='flow-detail-copy'>Dois campeões diferentes disputam a Arena de Areia Negra. Vence quem derrotar o adversário; o limite é de 30 rodadas. Não há XP.</p>" +
                "<div class='flow-risk'>" + esc(mode.hazard) + "</div></section>";
        }
        else if (mode.id === "raid") {
            const boss = enemyById("eldrath");
            content = "<section class='flow-panel'><h2 class='flow-section-title'>E L D R A T H — O DEVORADOR</h2><p class='flow-detail-copy'>" + esc(boss.lore) + "</p>" + enemyCard(boss) +
                "<div class='flow-risk'><b>PERIGOS CONHECIDOS</b><br>• " + esc(boss.ability) + "<br>• Marca da Cinza: contagem de 2 turnos antes de explodir.<br>• Crias surgem durante o combate e atacam os heróis mais vulneráveis.<br>• Sopro Flamejante: dano em área ligado a fogo e Queimadura.</div>" +
                "<h3 class='flow-section-title' style='margin-top:16px'>EQUIPE</h3>" + miniParty() +
                "<p class='flow-detail-copy'>A composição precisa ter 1 Tank, 1 Curandeiro e 2 personagens de dano. Limite: 30 rodadas. A vitória concede XP.</p></section>";
        }
        else {
            content = "<section class='flow-panel'><h2 class='flow-section-title'>CAMPANHA · 3 ESTÁGIOS CONSECUTIVOS</h2><p class='flow-detail-copy'>A equipe enfrenta todos os estágios sem voltar à seleção de personagens. A vida é mantida entre lutas: sobreviventes recuperam 15% da vida máxima e personagens derrotados retornam com 25% da vida no estágio seguinte.</p>" +
                stageCards() + "<div class='flow-risk'><b>GUARDIÃO CAÍDO — GOLPE DEVASTADOR</b><br>O ataque é anunciado antes de ser executado, dando tempo para preparar a defesa. Stun cancela o golpe anunciado.</div>" +
                "<p class='flow-detail-copy'>Vitória: concluir os três estágios. Limite: 30 rodadas por estágio. XP de campanha: 1 no estágio 1-1, 2 no 1-2 e 2 no chefe final, conforme a ficha de progressão.</p></section>";
        }
        const prepImage = image(map.image, map.name, "flow-scene-image");
        return header("PREPARAÇÃO DA BATALHA", "ETAPA 4 · REVISE MAPA, EQUIPE E ADVERSÁRIOS") +
            "<div class='flow-body'><div class='flow-wrap'><h2 class='flow-page-title'>" + esc(mode.name.toUpperCase()) + " · " + esc(map.name.toUpperCase()) + "</h2>" +
            "<div class='flow-prep-grid'><div>" + prepImage + "<p class='flow-detail-copy'>" + esc(map.description) + "</p>" + miniParty() + "</div><div>" + content + "</div></div>" +
            animationPreview() +
            "<div class='flow-action-row'><span class='flow-hint'>Confira os adversários antes de entrar.</span><button type='button' class='flow-btn gold' data-action='start-battle'>INICIAR BATALHA</button></div></div></div>";
    }
    function normalizeName(value) {
        return String(value || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
    }
    function battleUnitSprite(unit) {
        const hero = DATA.characters.find(function (item) { return normalizeName(item.name) === normalizeName(unit.tipo); });
        if (hero)
            return heroSprite(hero, "");
        const normalizedType = normalizeName(unit.tipo);
        const enemy = DATA.enemies.find(function (item) {
            return normalizeName(item.name) === normalizedType || (normalizedType === "chefe da raid" && item.id === "eldrath");
        });
        return enemy ? enemySprite(enemy, "") : "<div class='flow-unknown-sprite' aria-hidden='true'>?</div>";
    }
    function battleUnitMarkup(unit, teamIndex, index, total) {
        const teamClass = teamIndex === 0 ? "hero" : "enemy";
        const formation = teamIndex === 0
            ? (total >= 4 ? [[13, 8], [24, 17], [35, 26], [46, 35]] : (total === 2 ? [[24, 10], [38, 23]] : [[30, 15]]))
            : (total === 1 ? [[72, 23]] : (total === 2 ? [[61, 15], [77, 28]] : [[57, 11], [68, 18], [79, 25], [88, 32]]));
        const mobileFormation = teamIndex === 0
            ? (total >= 4 ? [[3, 8], [16, 17], [29, 26], [42, 35]] : (total === 2 ? [[17, 10], [37, 23]] : [[27, 15]]))
            : (total === 1 ? [[69, 23]] : (total === 2 ? [[56, 15], [77, 28]] : [[51, 11], [64, 18], [77, 25], [88, 32]]));
        const [left, depth] = formation[Math.min(index, formation.length - 1)];
        const [mobileLeft] = mobileFormation[Math.min(index, mobileFormation.length - 1)];
        const normalizedType = normalizeName(unit.tipo);
        const isBoss = normalizedType.includes("guardiao") || normalizedType.includes("chefe da raid");
        const isRival = state.modeId === "duelo" && teamIndex === 1;
        const scale = isBoss ? 1.12 : (0.82 + depth * 0.005);
        const hp = Math.max(0, Math.min(100, unit.vidaMaxima ? unit.vida / unit.vidaMaxima * 100 : 0));
        const effects = unit.efeitos.map(function (effect) {
            return esc(effect.nome) + (effect.cargas > 1 ? " ×" + effect.cargas : "") + " (" + effect.turnosRestantes + ")";
        }).join(" · ");
        const classes = "flow-battle-unit " + teamClass + (isRival ? " rival" : "") + (isBoss ? " boss" : "") +
            (unit.ehDaVez ? " is-active" : "") + (!unit.estaVivo ? " is-defeated" : "");
        return "<div class='" + classes + "' style='--unit-left:" + left + "%;--unit-left-mobile:" + mobileLeft +
            "%;--unit-bottom:" + depth + "%;--unit-scale:" + scale + ";--unit-z:" + (4 + Math.round(depth / 10)) + ";--unit-hp:" + hp +
            "%;' data-battle-unit='" + esc(unit.id) + "'>" +
            battleUnitSprite(unit) + "<span class='unit-name'>" + esc(unit.nome) + " · " + unit.vida + "/" + unit.vidaMaxima + " PV</span>" +
            "<span class='unit-hp'><i></i></span>" + (effects ? "<span class='unit-effects'>" + effects + "</span>" : "") + "</div>";
    }
    function battleActionMarkup(action) {
        const needsTarget = action.tipoAlvo === "inimigo" || action.tipoAlvo === "aliado";
        const choices = action.alvosValidos || [];
        const targetSelect = needsTarget ? "<label class='flow-target-label'>Alvo<select data-target-for='" + esc(action.nome) + "'>" +
            choices.map(function (target) { return "<option value='" + esc(target.id) + "'>" + esc(target.nome) + "</option>"; }).join("") +
            "</select></label>" : "";
        const disabled = !action.disponivel || !state.battleState.aguardandoJogador || state.battleBusy || (needsTarget && choices.length === 0);
        const reason = action.motivo || (choices.length === 0 && needsTarget ? "Nenhum alvo válido." : action.recargaRestante ? "Recarga: " + action.recargaRestante + " turno(s)." : "");
        return "<article class='flow-action-card'><div><h4>" + esc(action.nome) + "</h4><p>" + esc(action.descricao) + "</p>" +
            (reason ? "<span class='flow-action-reason'>" + esc(reason) + "</span>" : "") + "</div>" + targetSelect +
            "<button type='button' class='flow-small-btn' data-action='execute-battle-action' data-skill='" + esc(action.nome) + "' " + (disabled ? "disabled" : "") + ">USAR</button></article>";
    }
    function renderBattle() {
        const mode = currentMode();
        const map = currentMap();
        const engineState = state.battleState;
        const stageText = engineState && engineState.estagio ? " · ESTÁGIO " + engineState.estagio.atual + "/" + engineState.estagio.total : "";
        const statusText = state.battleError ? "ERRO: " + state.battleError : (!engineState ? "Iniciando o motor de combate…" :
            (engineState.resultado ? engineState.resultado.motivo : (state.battleBusy ? "Resolvendo a ação…" :
                (!engineState.aguardandoJogador ? "A máquina está executando seus turnos…" : "Sua vez: escolha uma ação."))));
        const unitMarkup = engineState ? engineState.equipes.map(function (team, teamIndex) {
            return team.membros.map(function (unit, index) { return battleUnitMarkup(unit, teamIndex, index, team.membros.length); }).join("");
        }).join("") : "";
        const warnings = engineState && engineState.avisos.length ? "<div class='flow-battle-warnings'>" + engineState.avisos.map(function (warning) { return "<p>" + esc(warning) + "</p>"; }).join("") + "</div>" : "";
        const actions = engineState && engineState.aguardandoJogador && window.EldrathGameRuntime ? window.EldrathGameRuntime.getActions() : [];
        const actionPanel = engineState && engineState.resultado ? "<div class='flow-result'><h3>" + esc(engineState.resultado.vencedor || "Empate") + "</h3><p>" + esc(engineState.resultado.motivo) + "</p></div>" :
            (actions.length ? "<div class='flow-action-list'>" + actions.map(battleActionMarkup).join("") + "</div>" : "<p class='flow-detail-copy'>" + esc(statusText) + "</p>");
        const recentEvents = window.EldrathGameRuntime ? window.EldrathGameRuntime.getEvents().slice(-9).reverse() : [];
        const eventLog = recentEvents.length ? "<ol class='flow-combat-log'>" + recentEvents.map(function (item) {
            return "<li class='event-" + esc(item.tipo) + "'><span>R" + item.rodada + "</span> " + esc(item.mensagem) + "</li>";
        }).join("") + "</ol>" : "<p class='flow-hint'>O registro do combate aparecerá aqui.</p>";
        return header("BATALHA", "ETAPA 5 · " + esc(mode.name.toUpperCase()) + stageText) +
            "<div class='flow-body'><div class='flow-wrap'><h2 class='flow-page-title'>" + esc(map.name.toUpperCase()) + " · RODADA " + (engineState ? engineState.rodada : "—") + "</h2>" +
            "<div class='flow-battle-board is-isometric' id='battle-board' data-map='" + esc(map.id) + "'>" + image(map.image, map.name, "board-bg") + unitMarkup +
            "<div class='flow-battle-notice " + (engineState && engineState.resultado ? "result-notice" : "") + "'>" + esc(statusText) + "</div>" +
            (engineState && engineState.avisos.length ? "<div class='flow-battle-warnings on-board'>" + engineState.avisos.slice(0, 3).map(function (warning) { return "<p>" + esc(warning) + "</p>"; }).join("") + "</div>" : "") +
            "</div><div class='flow-combat-layout'><section class='flow-panel'><h2 class='flow-section-title'>AÇÕES</h2>" + actionPanel +
            "</section><section class='flow-panel'><h2 class='flow-section-title'>REGISTRO DO COMBATE</h2>" + eventLog + "</section></div>" +
            warnings + "<div class='flow-action-row'><button type='button' class='flow-btn secondary' data-action='back-preparation'>VOLTAR À PREPARAÇÃO</button><button type='button' class='flow-btn' data-action='back-menu'>VOLTAR AO MENU</button></div></div></div>";
    }
    function hydrateSprites(root) {
        root.querySelectorAll("[data-hero-sprite]").forEach(function (node) {
            const hero = heroById(node.getAttribute("data-hero-sprite"));
            if (hero)
                window.EldrathCombatAnimations.setFrame(node, hero, 0, 0);
        });
        root.querySelectorAll("[data-enemy-sprite]").forEach(function (node) {
            const enemy = enemyById(node.getAttribute("data-enemy-sprite"));
            if (!enemy)
                return;
            node.style.backgroundImage = "url('" + asset(enemy.sprite) + "')";
            node.style.backgroundSize = (enemy.spriteCols * 100) + "% " + (enemy.spriteRows * 100) + "%";
            node.style.backgroundPosition = "0 0";
        });
    }
    function render() {
        if (state.screen === "menu") {
            flow.classList.remove("is-open");
            sceneFrame.classList.remove("navigation-active");
            return;
        }
        sceneFrame.classList.add("navigation-active");
        flow.classList.add("is-open");
        let markup = "";
        if (state.screen === "modes")
            markup = renderModes();
        if (state.screen === "maps")
            markup = renderMaps();
        if (state.screen === "characters")
            markup = renderCharacters();
        if (state.screen === "preparation")
            markup = renderPreparation();
        if (state.screen === "battle")
            markup = renderBattle();
        flow.innerHTML = markup;
        hydrateSprites(flow);
    }
    function goBack() {
        state.message = "";
        if (state.screen === "modes")
            state.screen = "menu";
        else if (state.screen === "maps")
            state.screen = "modes";
        else if (state.screen === "characters")
            state.screen = "maps";
        else if (state.screen === "preparation")
            state.screen = "characters";
        else if (state.screen === "battle")
            state.screen = "preparation";
        render();
    }
    function toggleHero(id) {
        const mode = currentMode();
        if (!mode)
            return;
        const current = state.selectedHeroIds.indexOf(id);
        if (current !== -1) {
            state.selectedHeroIds.splice(current, 1);
            state.message = "";
        }
        else if (state.selectedHeroIds.length >= mode.slots) {
            state.message = "A equipe já tem o máximo de personagens para este modo.";
        }
        else {
            state.selectedHeroIds.push(id);
            state.message = "";
        }
        render();
    }
    function buildBattleConfig() {
        const mode = currentMode();
        const map = currentMap();
        return {
            mode: mode.id,
            modeName: mode.name,
            map: { id: map.id, name: map.name, image: map.image },
            characters: selectedHeroes().map(function (hero) { return JSON.parse(JSON.stringify(hero)); }),
            enemies: mode.id === "duelo" ? [] : (mode.id === "raid" ? [enemyById("eldrath")] : currentDungeonStages()[0].enemyIds.map(enemyById)),
            stages: mode.id === "masmorra" ? currentDungeonStages().map(function (stage) { return { id: stage.id, title: stage.title, enemyIds: stage.enemyIds.slice() }; }) : [],
            rules: { maxRounds: 30, xp: mode.id === "duelo" ? 0 : (mode.id === "raid" ? 5 : null), xpByStage: mode.id === "masmorra" ? { "1-1": 1, "1-2": 2, "1-3": 2 } : {} }
        };
    }
    function beginBattle() {
        if (!isTeamValid() || !currentMap())
            return;
        state.screen = "battle";
        state.battleState = null;
        state.battleBusy = false;
        state.battleError = "";
        render();
        const config = buildBattleConfig();
        window.dispatchEvent(new CustomEvent("eldrath:battle:requested", { detail: config }));
    }
    function runAnimation(heroId, preview, actorId, targetId) {
        const hero = heroById(heroId);
        if (!hero)
            return;
        const root = preview ? document.getElementById("animation-preview") : document.getElementById("battle-board");
        if (!root)
            return;
        let source;
        let target;
        if (preview) {
            source = root.querySelector("[data-demo-unit='" + hero.id + "'] [data-hero-sprite]");
            target = root.querySelector(".demo-unit.enemy .demo-target") || root.querySelector(".demo-unit.enemy [data-hero-sprite]");
        }
        else {
            const units = Array.from(root.querySelectorAll("[data-battle-unit]"));
            const sourceUnit = units.find(function (node) { return node.getAttribute("data-battle-unit") === actorId; });
            const targetUnit = units.find(function (node) { return node.getAttribute("data-battle-unit") === targetId; });
            source = sourceUnit && sourceUnit.querySelector(".hero-sprite");
            target = targetUnit && targetUnit.querySelector(".hero-sprite, .enemy-sprite");
        }
        if (source && target)
            return window.EldrathCombatAnimations.play(hero.id, source, target);
        return Promise.resolve(false);
    }
    function currentActor() {
        if (!state.battleState || !state.battleState.idDaVez)
            return null;
        for (let teamIndex = 0; teamIndex < state.battleState.equipes.length; teamIndex += 1) {
            const unit = state.battleState.equipes[teamIndex].membros.find(function (item) { return item.id === state.battleState.idDaVez; });
            if (unit)
                return { unit: unit, teamIndex: teamIndex };
        }
        return null;
    }
    function defaultOpponent(actor) {
        if (!actor || !state.battleState)
            return null;
        const otherTeam = state.battleState.equipes[actor.teamIndex === 0 ? 1 : 0];
        return otherTeam && otherTeam.membros.find(function (unit) { return unit.estaVivo; });
    }
    async function animateBattleActor(actorId, targetId) {
        if (!state.battleState)
            return;
        const units = state.battleState.equipes.flatMap(function (team) { return team.membros; });
        const actor = units.find(function (unit) { return unit.id === actorId; });
        if (!actor)
            return;
        const hero = DATA.characters.find(function (item) { return normalizeName(item.name) === normalizeName(actor.tipo); });
        const target = units.find(function (unit) { return unit.id === targetId; }) || null;
        if (hero) {
            const fallbackTarget = target || defaultOpponent(currentActor());
            if (fallbackTarget)
                await runAnimation(hero.id, false, actor.id, fallbackTarget.id);
            return;
        }
        const board = document.getElementById("battle-board");
        if (!board || !window.EldrathCombatAnimations.playEnemy)
            return;
        const nodes = Array.from(board.querySelectorAll("[data-battle-unit]"));
        const sourceUnit = nodes.find(function (node) { return node.getAttribute("data-battle-unit") === actor.id; });
        const targetUnit = target && nodes.find(function (node) { return node.getAttribute("data-battle-unit") === target.id; });
        const source = sourceUnit && sourceUnit.querySelector(".hero-sprite, .enemy-sprite");
        const targetSprite = targetUnit && targetUnit.querySelector(".hero-sprite, .enemy-sprite");
        if (source && targetSprite)
            await window.EldrathCombatAnimations.playEnemy(source, targetSprite);
    }
    async function advanceMachineTurns() {
        const runtime = window.EldrathGameRuntime;
        if (!runtime)
            return;
        state.battleBusy = true;
        render();
        try {
            while (state.battleState && !state.battleState.aguardandoJogador && !state.battleState.resultado) {
                const actor = currentActor();
                const target = defaultOpponent(actor);
                const actorId = actor && actor.unit.id;
                const targetId = target && target.id;
                state.battleState = runtime.advanceAI();
                render();
                await animateBattleActor(actorId, targetId);
                await new Promise(function (resolve) { window.setTimeout(resolve, 230); });
            }
        }
        catch (error) {
            state.battleError = error.message || String(error);
        }
        state.battleBusy = false;
        render();
    }
    async function executeBattleAction(skillName) {
        if (state.battleBusy || !window.EldrathGameRuntime || !state.battleState)
            return;
        const runtime = window.EldrathGameRuntime;
        const actor = currentActor();
        const action = runtime.getActions().find(function (item) { return item.nome === skillName; });
        if (!actor || !action || !action.disponivel)
            return;
        const selector = Array.from(flow.querySelectorAll("[data-target-for]"))
            .find(function (node) { return node.getAttribute("data-target-for") === skillName; });
        const targetId = selector ? selector.value : null;
        state.battleBusy = true;
        state.battleError = "";
        render();
        try {
            const chosenTarget = (action.alvosValidos || []).find(function (target) { return target.id === targetId; });
            await animateBattleActor(actor.unit.id, chosenTarget ? chosenTarget.id : (defaultOpponent(actor) || {}).id);
            state.battleState = runtime.execute(skillName, targetId);
            render();
            if (!state.battleState.aguardandoJogador && !state.battleState.resultado) {
                await advanceMachineTurns();
                return;
            }
        }
        catch (error) {
            state.battleError = error.message || String(error);
        }
        state.battleBusy = false;
        render();
    }
    async function runTeamAnimations() {
        const heroes = selectedHeroes();
        for (let i = 0; i < heroes.length; i += 1) {
            const root = document.getElementById("battle-board");
            const unit = root && Array.from(root.querySelectorAll("[data-battle-unit]"))
                .find(function (node) { return node.querySelector("[data-hero-sprite='" + heroes[i].id + "']"); });
            const opponent = root && root.querySelector(".flow-battle-unit.enemy .hero-sprite, .flow-battle-unit.enemy .enemy-sprite");
            if (unit && opponent)
                await runAnimation(heroes[i].id, false, unit.getAttribute("data-battle-unit"), opponent.closest("[data-battle-unit]").getAttribute("data-battle-unit"));
        }
    }
    flow.addEventListener("click", function (event) {
        const button = event.target?.closest("[data-action]");
        if (!button)
            return;
        const action = button.getAttribute("data-action");
        const id = button.getAttribute("data-id");
        if (action === "back") {
            goBack();
            return;
        }
        if (action === "back-menu") {
            state.screen = "menu";
            render();
            return;
        }
        if (action === "back-preparation") {
            state.screen = "preparation";
            render();
            return;
        }
        if (action === "select-mode") {
            state.modeId = id;
            state.mapId = null;
            state.selectedHeroIds = [];
            state.focusedHeroId = "guerreiro";
            state.screen = "maps";
            render();
            return;
        }
        if (action === "select-map") {
            const map = DATA.maps[id];
            if (map && map.available) {
                state.mapId = id;
                state.message = "";
                render();
            }
            return;
        }
        if (action === "continue-maps") {
            if (currentMap() && currentMap().available) {
                state.screen = "characters";
                render();
            }
            return;
        }
        if (action === "inspect-hero") {
            state.focusedHeroId = id;
            render();
            return;
        }
        if (action === "toggle-hero") {
            toggleHero(id);
            return;
        }
        if (action === "remove-hero") {
            toggleHero(id);
            return;
        }
        if (action === "continue-characters") {
            if (isTeamValid()) {
                state.screen = "preparation";
                render();
            }
            return;
        }
        if (action === "play-preview") {
            runAnimation(id, true);
            return;
        }
        if (action === "start-battle") {
            beginBattle();
            return;
        }
        if (action === "execute-battle-action") {
            executeBattleAction(button.getAttribute("data-skill"));
            return;
        }
        if (action === "play-team") {
            runTeamAnimations();
        }
    });
    window.addEventListener("eldrath:battle:started", function (event) {
        state.battleState = event.detail.state;
        state.battleError = "";
        render();
        if (!state.battleState.aguardandoJogador && !state.battleState.resultado)
            advanceMachineTurns();
    });
    window.addEventListener("eldrath:battle:error", function (event) {
        state.battleError = event.detail.message || "Não foi possível iniciar a batalha.";
        state.battleBusy = false;
        render();
    });
    document.addEventListener("click", function (event) {
        const target = event.target;
        const play = target && target.closest("#btnPlay");
        if (!play)
            return;
        event.preventDefault();
        event.stopImmediatePropagation();
        state.screen = "modes";
        render();
    }, true);
    window.EldrathNavigation = {
        getState: function () {
            return { screen: state.screen, modeId: state.modeId, mapId: state.mapId, selectedHeroIds: state.selectedHeroIds.slice(), battleState: state.battleState };
        },
        getBattleConfig: buildBattleConfig,
        openModes: function () { state.screen = "modes"; render(); }
    };
}());

    },
    'app.js': function (module, exports, require) {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
require("./game-data.js");
require("./game-engine.js");
require("./combat-animations.js");
require("./navigation.js");

    }  };
  const cache = Object.create(null);
  function load(id) {
    const key = id.replace(/^\.\//, "");
    if (cache[key]) return cache[key].exports;
    const factory = factories[key];
    if (!factory) throw new Error("Módulo TypeScript compilado não encontrado: " + key);
    const module = { exports: {} };
    cache[key] = module;
    factory(module, module.exports, load);
    return module.exports;
  }
  load("app.js");
}());
