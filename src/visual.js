export const TAMANHO_BLOCO = 16;

export function carregarImagens() {
  loadSprite("bean", "sprites/bean.png");
  // Quando a Jannyelle entregar as artes, você descomenta aqui:
  // loadSprite("besouro", "sprites/besouro.png");
  // loadSprite("bola", "sprites/bola.png");
  // loadSprite("bemtevi", "sprites/bemtevi.png");
  // loadSprite("parede", "sprites/arvore.png");
  // loadSprite("bloco", "sprites/tronco.png");
  // loadSprite("saida", "sprites/toca.png");
}

export function criarParede(coluna, linha) {
  return add([
    rect(TAMANHO_BLOCO, TAMANHO_BLOCO), // Trocar por: sprite("parede")
    pos(coluna * TAMANHO_BLOCO, linha * TAMANHO_BLOCO),
    color(25, 65, 25),
    outline(1, rgb(15, 40, 15)),
  ]);
}

export function criarSaida(coluna, linha) {
  return add([
    rect(TAMANHO_BLOCO, TAMANHO_BLOCO), // Trocar por: sprite("saida")
    pos(coluna * TAMANHO_BLOCO, linha * TAMANHO_BLOCO),
    color(210, 180, 50),
  ]);
}

export function criarBlocoMovel(coluna, linha) {
  return add([
    rect(TAMANHO_BLOCO, TAMANHO_BLOCO), // Trocar por: sprite("bloco")
    pos(coluna * TAMANHO_BLOCO, linha * TAMANHO_BLOCO),
    color(130, 80, 35),
    outline(1, rgb(80, 45, 15)),
  ]);
}

export function criarBola(coluna, linha) {
  return add([
    circle(7), // Trocar por: sprite("bola"),
    pos(coluna * TAMANHO_BLOCO + 8, linha * TAMANHO_BLOCO + 8),
    anchor("center"),
    color(100, 60, 20),
  ]);
}

export function criarInimigo(coluna, linha) {
  return add([
    //rect(TAMANHO_BLOCO, TAMANHO_BLOCO), // Trocar por: sprite("bemtevi")
    sprite("bean", { width: TAMANHO_BLOCO, height: TAMANHO_BLOCO }),
    pos(coluna * TAMANHO_BLOCO, linha * TAMANHO_BLOCO),
    color(250, 80, 80),
  ]);
}

export function criarBesouro(coluna, linha) {
  return add([
    sprite("bean", { width: TAMANHO_BLOCO, height: TAMANHO_BLOCO }),
    pos(coluna * TAMANHO_BLOCO, linha * TAMANHO_BLOCO),
    color(100, 200, 255), // Pinta o bonequinho de azul claro para representar o Besouro
  ]);
}
