import kaplay from "kaplay";
import { FASES } from "./fases.js";
import {
  TAMANHO_BLOCO,
  carregarImagens,
  criarParede,
  criarSaida,
  criarBlocoMovel,
  criarBola,
  criarInimigo,
  criarBesouro,
} from "./visual.js";

// Inicia a tela do jogo
kaplay({
  width: 256,
  height: 144,
  scale: 4,
  background: [35, 45, 35],
  crisp: true,
});

carregarImagens();

scene("jogo", (numeroDaFase = 0) => {
  const mapaAtual = FASES[numeroDaFase];

  let listaParedes = [];
  let listaBlocos = [];
  let listaInimigos = [];
  let besouro = null;
  let bola = null;
  let saida = null;

  for (let linha = 0; linha < mapaAtual.length; linha++) {
    for (let coluna = 0; coluna < mapaAtual[linha].length; coluna++) {
      const letra = mapaAtual[linha][coluna];

      if (letra === "#") {
        listaParedes.push({
          coluna: coluna,
          linha: linha,
          visual: criarParede(coluna, linha),
        });
      } else if (letra === "S") {
        saida = {
          coluna: coluna,
          linha: linha,
          visual: criarSaida(coluna, linha),
        };
      } else if (letra === "M") {
        listaBlocos.push({
          coluna: coluna,
          linha: linha,
          visual: criarBlocoMovel(coluna, linha),
        });
      } else if (letra === "B") {
        bola = {
          coluna: coluna,
          linha: linha,
          visual: criarBola(coluna, linha),
        };
      } else if (letra === "E") {
        listaInimigos.push({
          coluna: coluna,
          linha: linha,
          direcaoColuna: 1,
          direcaoLinha: 1,
          visual: criarInimigo(coluna, linha),
        });
      } else if (letra === "P") {
        besouro = {
          coluna: coluna,
          linha: linha,
          visual: criarBesouro(coluna, linha),
        };
      }
    }
  }

  function verificarQuadrado(colunaAlvo, linhaAlvo) {
    if (
      listaParedes.some(
        (parede) => parede.coluna === colunaAlvo && parede.linha === linhaAlvo,
      )
    ) {
      return "parede";
    }
    if (bola.coluna === colunaAlvo && bola.linha === linhaAlvo) {
      return "bola";
    }
    if (
      listaBlocos.some(
        (bloco) => bloco.coluna === colunaAlvo && bloco.linha === linhaAlvo,
      )
    ) {
      return "bloco";
    }
    return "livre";
  }

  function moverBesouro(passoColuna, passoLinha) {
    const proximaColuna = besouro.coluna + passoColuna;
    const proximaLinha = besouro.linha + passoLinha;
    const oQueTemNaFrente = verificarQuadrado(proximaColuna, proximaLinha);

    if (oQueTemNaFrente === "parede") return;

    if (oQueTemNaFrente === "bola") {
      const colunaDepoisDaBola = proximaColuna + passoColuna;
      const linhaDepoisDaBola = proximaLinha + passoLinha;

      if (verificarQuadrado(colunaDepoisDaBola, linhaDepoisDaBola) !== "livre")
        return;

      bola.coluna = colunaDepoisDaBola;
      bola.linha = linhaDepoisDaBola;
      bola.visual.pos = vec2(
        bola.coluna * TAMANHO_BLOCO + 8,
        bola.linha * TAMANHO_BLOCO + 8,
      );
    }

    if (oQueTemNaFrente === "bloco") {
      const colunaDepoisDoBloco = proximaColuna + passoColuna;
      const linhaDepoisDoBloco = proximaLinha + passoLinha;

      if (
        verificarQuadrado(colunaDepoisDoBloco, linhaDepoisDoBloco) !== "livre"
      )
        return;

      const blocoEmpurrado = listaBlocos.find(
        (bloco) =>
          bloco.coluna === proximaColuna && bloco.linha === proximaLinha,
      );
      blocoEmpurrado.coluna = colunaDepoisDoBloco;
      blocoEmpurrado.linha = linhaDepoisDoBloco;
      blocoEmpurrado.visual.pos = vec2(
        blocoEmpurrado.coluna * TAMANHO_BLOCO,
        blocoEmpurrado.linha * TAMANHO_BLOCO,
      );
    }

    besouro.coluna = proximaColuna;
    besouro.linha = proximaLinha;
    besouro.visual.pos = vec2(
      besouro.coluna * TAMANHO_BLOCO,
      besouro.linha * TAMANHO_BLOCO,
    );

    if (bola.coluna === saida.coluna && bola.linha === saida.linha) {
      if (numeroDaFase + 1 < FASES.length) {
        go("jogo", numeroDaFase + 1);
      } else {
        go("vitoria");
      }
      return;
    }

    moverInimigos();
  }

  function moverInimigos() {
    for (let inimigo of listaInimigos) {
      let novaColuna = inimigo.coluna + inimigo.direcaoColuna;

      if (
        verificarQuadrado(novaColuna, inimigo.linha) === "parede" ||
        verificarQuadrado(novaColuna, inimigo.linha) === "bloco"
      ) {
        inimigo.direcaoColuna *= -1;
        novaColuna = inimigo.coluna + inimigo.direcaoColuna;
      }

      inimigo.coluna = novaColuna;
      inimigo.visual.pos = vec2(
        inimigo.coluna * TAMANHO_BLOCO,
        inimigo.linha * TAMANHO_BLOCO,
      );

      const pegouBesouro =
        inimigo.coluna === besouro.coluna && inimigo.linha === besouro.linha;
      const pegouBola =
        inimigo.coluna === bola.coluna && inimigo.linha === bola.linha;

      if (pegouBesouro || pegouBola) {
        go("derrota", numeroDaFase);
      }
    }
  }

  loop(0.35, () => {
    moverInimigos();
  });

  onKeyPress("up", () => moverBesouro(0, -1));
  onKeyPress("w", () => moverBesouro(0, -1));
  onKeyPress("down", () => moverBesouro(0, 1));
  onKeyPress("s", () => moverBesouro(0, 1));
  onKeyPress("left", () => moverBesouro(-1, 0));
  onKeyPress("a", () => moverBesouro(-1, 0));
  onKeyPress("right", () => moverBesouro(1, 0));
  onKeyPress("d", () => moverBesouro(1, 0));
  onKeyPress("r", () => go("jogo", numeroDaFase));

  onGamepadButtonPress("dpad-up", () => moverBesouro(0, -1));
  onGamepadButtonPress("dpad-down", () => moverBesouro(0, 1));
  onGamepadButtonPress("dpad-left", () => moverBesouro(-1, 0));
  onGamepadButtonPress("dpad-right", () => moverBesouro(1, 0));
  onGamepadButtonPress("start", () => go("jogo", numeroDaFase));
});

scene("vitoria", () => {
  add([text("Ovos seguros!", { size: 12 }), pos(128, 60), anchor("center")]);
  add([text("Aperte R", { size: 8 }), pos(128, 90), anchor("center")]);
  onKeyPress("r", () => go("jogo", 0));
});

scene("derrota", (numeroDaFase) => {
  add([
    text("O Bem-te-vi te pegou!", { size: 12 }),
    pos(128, 60),
    anchor("center"),
  ]);
  add([text("Aperte R", { size: 8 }), pos(128, 90), anchor("center")]);
  onKeyPress("r", () => go("jogo", numeroDaFase));
});

go("jogo", 0);
