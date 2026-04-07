# 🏎️ Kart Battle Race (Node.js)

Simulador de corrida estilo **Mario Kart**, desenvolvido em **Node.js**, com mecânicas baseadas em:

* aleatoriedade (dados 🎲)
* atributos dos personagens
* eventos de pista
* sistema de itens
* clima dinâmico
* estratégia emergente

---

## 🎯 Objetivo

Simular uma corrida entre dois personagens ao longo de **5 rodadas**, onde cada rodada possui eventos diferentes que afetam o resultado.

O vencedor é definido com base na **pontuação acumulada** ao final da corrida.

---

## 🧠 Conceito do jogo

Cada rodada representa um trecho da pista, que pode variar entre:

* velocidade
* habilidade técnica
* combate
* risco
* sobrevivência

Além disso, o jogo introduz:

* itens especiais
* clima global
* efeitos temporários (status)

---

## 👤 Estrutura dos personagens

Cada jogador possui os seguintes atributos:

```js
{
  nome: "Mario",
  velocidade: 4,
  manobrabilidade: 3,
  poder: 3,
  defesa: 3,
  sorte: 1,
  pontos: 0,
  item: null,
  status: "NORMAL",
  venceuConfrontos: 0
}
```

### 📊 Atributos

| Atributo        | Função no jogo         |
| --------------- | ---------------------- |
| velocidade      | usado em RETA          |
| manobrabilidade | usado em CURVA e SALTO |
| poder           | usado em CONFRONTO     |
| defesa          | usado em ARMADILHA     |
| sorte           | bônus em clima NEBLINA |

---

## 🛣️ Tipos de bloco da pista

A cada rodada, um bloco é sorteado:

---

### 🏁 RETA

* dado (1–6) + velocidade
* quem tiver maior valor:

  * ganha **+1 ponto**

---

### ↪️ CURVA

* dado (1–6) + manobrabilidade
* quem tiver maior valor:

  * ganha **+1 ponto**

---

### ⚔️ CONFRONTO

* dado (1–6) + poder
* quem perder:

  * perde **1 ponto**
* pontuação nunca pode ser negativa

---

### 🪂 SALTO

* dado (1–6) + manobrabilidade
* se total ≥ 7:

  * ganha **+2 pontos**
* se falhar:

  * não ganha nada

---

### 🪤 ARMADILHA

* dado (1–6) + defesa
* quem tiver menor valor:

  * perde **1 ponto**

---

## 🎁 Sistema de itens

A cada rodada existe uma chance de:

* **30%** de aparecer uma caixa de item

Se aparecer:

* cada jogador recebe um item (se não tiver um já)

---

### 🎮 Itens disponíveis

#### 🐢 CASCO

* usado em CONFRONTO
* faz o adversário perder **1 ponto**

---

#### 💣 BOMBA

* usado em ARMADILHA
* ambos rolam dado:

  * quem tirar menor valor perde **2 pontos**

---

#### ⚡ TURBO

* usado em RETA ou SALTO
* concede **+2 no resultado da rodada**

---

#### 🛡️ ESCUDO

* ativa proteção
* bloqueia o próximo dano recebido

---

## ⚙️ Sistema de status

Os jogadores podem ter estados temporários:

| Status    | Efeito                |
| --------- | --------------------- |
| NORMAL    | sem efeito            |
| TURBO     | +2 no próximo turno   |
| PROTEGIDO | ignora o próximo dano |

---

## 🌦️ Sistema de clima

Antes da corrida, um clima é sorteado:

---

### ☀️ SOL

* sem efeito

---

### 🌧️ CHUVA

* em CURVA:

  * todos recebem **-1**

---

### 🌫️ NEBLINA

* em todas as rodadas:

  * soma o atributo **sorte**

---

## 🔁 Fluxo da rodada

Cada rodada segue a sequência:

```text
1. Sortear bloco
2. Verificar caixa de item
3. Entregar item (se possível)
4. Aplicar itens automaticamente
5. Aplicar efeitos de status
6. Rolar dados
7. Calcular resultado
8. Aplicar pontos ou penalidades
9. Mostrar placar
```

---

## 🏆 Condição de vitória

Ao final das 5 rodadas:

* vence quem tiver mais pontos

---

## ⚖️ Sistema de desempate

Se houver empate:

1. quem venceu mais confrontos
2. maior soma de atributos
3. empate total

---

## 🧮 Regras importantes

* nenhum jogador pode ter pontuação negativa
* cada jogador só pode carregar **1 item por vez**
* itens são usados automaticamente (versão atual)
* status são consumidos após uso

---

## ▶️ Como executar

### Pré-requisitos

* Node.js instalado (versão LTS recomendada)

---

### Rodar o jogo

```bash
node index.js
```

---

## 📂 Estrutura atual

```bash
.
├── index.js
└── README.md
```

---

## 🚀 Melhorias futuras (roadmap)

* [ ] Separar em módulos (player, items, race)
* [ ] Sistema de IA para uso de itens
* [ ] Mais itens (raio, óleo, gelo)
* [ ] Mais status (lentidão, stun)
* [ ] Sistema de múltiplos jogadores
* [ ] Interface web (React)
* [ ] Logs formatados (cores)
* [ ] Persistência de partidas

---

## 🧠 Aprendizados envolvidos

Esse projeto exercita:

* lógica de programação
* funções e organização de código
* manipulação de objetos
* aleatoriedade
* design de sistemas
* regras de negócio
* pensamento de game design

---

## 👨‍💻 Autor

Desenvolvido por **Kennedy Lopes** 🚀
Em evolução constante na jornada para se tornar desenvolvedor profissional.

---

## 📌 Observação

Este projeto é uma simulação em terminal e não possui interface gráfica.
Pode ser facilmente expandido para web ou integração com engines de jogo.

---
