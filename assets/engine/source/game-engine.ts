import { HABILIDADES, INIMIGOS } from './balanceamento.js';
import type { ClasseHeroi } from './balanceamento.js';
import { Jogo, RepositorioEmMemoria, RepositorioLocalStorage } from './jogo.js';

const CLASSE_POR_ID:Record<string, ClasseHeroi> = {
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
    repositorio = new RepositorioLocalStorage(window.localStorage, 'abismo-de-eldrath:contas');
    repositorio.buscar('__teste_de_armazenamento__');
} catch {
    repositorio = new RepositorioEmMemoria();
}

const jogo = new Jogo(repositorio);
const eventos:any[] = [];
jogo.aoRegistrarEvento((evento) => eventos.push(evento));

function classeDoPersonagem(id:string):ClasseHeroi {
    const classe = CLASSE_POR_ID[id];
    if (!classe) throw new Error('Classe desconhecida: ' + id);
    return classe;
}

function garantirConta(personagens:any[]):void {
    let conta;
    try {
        conta = jogo.abrirConta(ID_DA_CONTA);
    } catch {
        conta = jogo.criarConta(ID_DA_CONTA);
    }
    const cadastrados = new Set(conta.personagens.map((personagem:any) => personagem.classe));
    personagens.forEach((personagem) => {
        const classe = classeDoPersonagem(personagem.id);
        if (!cadastrados.has(classe)) jogo.cadastrarPersonagem(ID_DA_CONTA, classe, personagem.name);
    });
}

function sincronizarCatalogo():void {
    const dados = window.EldrathGameData;
    if (!dados) return;
    const classes = jogo.listarClasses();
    dados.characters.forEach((personagem:any) => {
        const ficha = classes.find((item) => item.classe === CLASSE_POR_ID[personagem.id]);
        if (!ficha) return;
        personagem.stats = { hp: ficha.vida, atk: ficha.ataque, def: ficha.defesa, speed: ficha.velocidade };
        personagem.skills = ficha.habilidades.map((habilidade) => {
            const anterior = personagem.skills.find((item:any) => item.name === habilidade.nome) || {};
            const dadosHabilidade = Object.values(HABILIDADES).find((item) => item.nome === habilidade.nome);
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
    Object.keys(INIMIGOS).forEach((key) => {
        const inimigo = INIMIGOS[key as keyof typeof INIMIGOS];
        const ficha = dados.enemies.find((item:any) => item.name === inimigo.nome || (key === 'chefeDaRaid' && item.id === 'eldrath'));
        if (ficha) ficha.stats = { ...ficha.stats, hp: inimigo.vida, atk: inimigo.ataque, def: inimigo.defesa, speed: inimigo.velocidade };
    });
}

function iniciarBatalha(config:any) {
    const personagens = config.characters || [];
    garantirConta(personagens);
    eventos.length = 0;
    const selecionados = personagens.map((personagem:any) => ({ idConta: ID_DA_CONTA, classe: classeDoPersonagem(personagem.id) }));
    if (config.mode === 'duelo') {
        if (selecionados.length !== 2) throw new Error('O Duelo precisa de dois personagens.');
        return jogo.iniciarDuelo(selecionados[0], selecionados[1], 'ia-atenta', 'jogador');
    }
    if (config.mode === 'raid') return jogo.iniciarRaid(ID_DA_CONTA, selecionados.map((item) => item.classe), 'jogador');
    if (config.mode === 'masmorra') return jogo.iniciarMasmorra(ID_DA_CONTA, selecionados.map((item) => item.classe), 'jogador');
    throw new Error('Modo de batalha desconhecido.');
}

const runtime = {
    balance: { classes: jogo.listarClasses(), habilidades: HABILIDADES, inimigos: INIMIGOS },
    classes: () => jogo.listarClasses(),
    getState: () => jogo.estadoDaBatalha(),
    getActions: () => jogo.acoesDisponiveis(),
    getEvents: () => eventos.slice(),
    execute: (nome:string, alvoId:string | null) => jogo.executarAcao(nome, alvoId || null),
    advanceAI: () => jogo.avancarTurnoIA(),
    start: iniciarBatalha,
    synchronizeCatalog: sincronizarCatalogo,
};

sincronizarCatalogo();
window.EldrathGameRuntime = runtime;
window.addEventListener('eldrath:battle:requested', (event:Event) => {
    try {
        const config = (event as CustomEvent).detail;
        const estado = iniciarBatalha(config);
        window.dispatchEvent(new CustomEvent('eldrath:battle:started', { detail: { state: estado } }));
    } catch (error) {
        const message = error instanceof Error ? error.message : String(error);
        window.dispatchEvent(new CustomEvent('eldrath:battle:error', { detail: { message } }));
    }
});
