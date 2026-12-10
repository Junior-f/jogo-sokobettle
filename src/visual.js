export const TAMANHO_BLOCO = 16;

export function carregarImagens() {
  // Recorta a imagem cenario1.png em 5 colunas e 4 linhas
  loadSprite("tiles", "sprites/cenario1.png", {
    sliceX: 5,
    sliceY: 4,
    anims: {
      besouroAndar: { from: 16, to: 18, loop: true, speed: 8 },
      bolaRolar: { from: 7, to: 8, loop: false, speed: 6 },
    },
  });
}

export function criarChao(coluna, linha) {
  return add([
    sprite("tiles", { frame: 0 }), // Grama
    pos(coluna * TAMANHO_BLOCO, linha * TAMANHO_BLOCO),
    z(-2),
  ]);
}

export function criarParede(coluna, linha) {
  return add([
    sprite("tiles", { frame: 2 }), // Bloco de parede
    pos(coluna * TAMANHO_BLOCO, linha * TAMANHO_BLOCO),
  ]);
}

export function criarSaida(coluna, linha) {
  return add([
    sprite("tiles", { frame: 6 }), // Ninho amarelo
    pos(coluna * TAMANHO_BLOCO, linha * TAMANHO_BLOCO),
    z(-1),
  ]);
}

export function criarBlocoMovel(coluna, linha) {
  return add([
    sprite("tiles", { frame: 5 }), // Caixote de madeira
    pos(coluna * TAMANHO_BLOCO, linha * TAMANHO_BLOCO),
  ]);
}

export function criarBola(coluna, linha) {
  return add([
    sprite("tiles", { frame: 7 }), // Bola de esterco
    pos(coluna * TAMANHO_BLOCO + 8, linha * TAMANHO_BLOCO + 8),
    anchor("center"),
  ]);
}

export function criarInimigo(coluna, linha) {
  return add([
    sprite("tiles", { frame: 10 }), // Bem-te-vi
    pos(coluna * TAMANHO_BLOCO, linha * TAMANHO_BLOCO),
  ]);
}

export function criarBesouro(coluna, linha) {
  return add([
    sprite("tiles", { frame: 16 }), // Besouro
    pos(coluna * TAMANHO_BLOCO, linha * TAMANHO_BLOCO),
  ]);
}
