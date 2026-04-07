// rola o dado
function rollDice() {
  return Math.floor(Math.random() * 6) + 1
}

function getRandomValue(array) {
  const index = Math.floor(Math.random() * array.length)
  return array[index]
}

function getRandomBlock() {
  const blocks = ["RETA", "CURVA", "CONFRONTO", "SALTO", "ARMADILHA"]
  return getRandomValue(blocks)
}

function getRandomItem() {
  const items = ["CASCO", "BOMBA", "TURBO", "ESCUDO"]
  return getRandomValue(items)
}

function getRandomWeather() {
  const weathers = ["SOL", "CHUVA", "NEBLINA"]
  return getRandomValue(weathers)
}

function createPlayer(name, speed, maneuver, power, defence, luck) {
  return {
    name,
    speed,
    maneuver,
    power,
    defence,
    luck,
    pontos: 0,
    item: null,
    status: "NORMAL",
    venceuConfrontos: 0
  }
}

function ensureNonNegativeScore(player) {
  if (player.pontos < 0) {
    player.pontos = 0
  }
}

function printPlayer(player) {
  console.log(
    `${player.name}  | Speed:${player.speed} Maneu:${player.maneuver}  Power:${player.power} Def:${player.defence} luck:${player.luck}`
  )
}

function printScore(player1, player2) {
  console.log("\n📊 Score:")
  console.log(`${player1.name}: ${player1.pontos} ponto(s)`)
  console.log(`${player2.name}: ${player2.pontos} ponto(s)`)
}

function giveItemIfPossible(player) {
  if (!player.item) {
    player.item = getRandomItem()
    console.log(`🎁 ${player.name} recebeu o item ${player.item}`)
  }
}

function tryGiveItems(player1, player2) {
  const chance = Math.random()

  if (chance < 0.3) {
    console.log("\n🎁 Caixa de itens apareceu nesta rodada!")
    giveItemIfPossible(player1)
    giveItemIfPossible(player2)
  }
}

function hasShield(player) {
  return player.status === "PROTEGIDO"
}

function consumeShield(player) {
  if (hasShield(player)) {
    console.log(`🛡️ ${player.name} bloqueou o dano com ESCUDO!`)
    player.status = "NORMAL"
    return true
  }

  return false
}

function applyDamage(player, damage) {
  if (consumeShield(player)) {
    return
  }
  player.pontos -= damage
  ensureNonNegativeScore(player)
}

function useAutoItem(player, opponent, block) {
  if (!player.item) return

  if (player.item === "ESCUDO") {
    console.log(`🛡️ ${player.name} ativou ESCUDO e ficou protegido.`)
    player.status = "PROTEGIDO"
    player.item = null
    return
  }

  if (player.item === "TURBO" && (block === "RETA" || block === "SALTO")) {
    console.log(`⚡ ${player.name} usou TURBO!`)
    player.status = "TURBO"
    player.item = null
    return
  }

  if (player.item === "CASCO" && block === "CONFRONTO") {
    console.log(`🐢 ${player.name} usou CASCO em ${opponent.name}!`)
    applyDamage(opponent, 1)
    player.item = null
    return
  }

  if (player.item === "BOMBA" && block === "ARMADILHA") {
    console.log(`💣 ${player.name} lançou uma BOMBA!`)
    const playerDice = rollDice()
    const opponentDice = rollDice()

    console.log(`${player.name} rolou ${playerDice} na explosão`)
    console.log(`${opponent.name} rolou ${opponentDice} na explosão`)

    if (playerDice < opponentDice) {
      console.log(`${player.name} se deu pior na explosão e perdeu 2 ponto(s).`)
      applyDamage(player, 2)
    } else if (opponentDice < playerDice) {
      console.log(`${opponent.name} se deu pior na explosão e perdeu 2 ponto(s).`)
      applyDamage(opponent, 2)
    } else {
      console.log("A explosão terminou empatada. Ninguém perdeu pontos.")
    }

    player.item = null
  }
}

function getStatusBonus(player) {
  if (player.status === "TURBO") {
    console.log(`⚡ ${player.name} recebeu +2 por TURBO.`)
    player.status = "NORMAL"
    return 2
  }

  return 0
}

function getWeatherBonus(weather, block, player) {
  let bonus = 0

  if (weather === "CHUVA" && block === "CURVA") {
    bonus -= 1
    console.log(`🌧️ ${player.name} recebeu -1 por causa da CHUVA na CURVA.`)
  }

  if (weather === "NEBLINA") {
    bonus += player.sorte
    console.log(`🌫️ ${player.name} recebeu +${player.luck} de SORTE por causa da NEBLINA.`)
  }

  return bonus
}

function calculateTotal(player, baseAttribute, weather, block) {
  const dice = rollDice()
  const statusBonus = getStatusBonus(player)
  const weatherBonus = getWeatherBonus(weather, block, player)
  const total = dice + baseAttribute + statusBonus + weatherBonus

  return {
    dice,
    baseAttribute,
    statusBonus,
    weatherBonus,
    total
  }
}

function logResult(player, block, resultLabel, result) {
  console.log(
    `${player.name} | ${block} | dado=${result.dice} atributo=${result.baseAttribute} status=${result.statusBonus} clima=${result.weatherBonus} => total=${result.total} (${resultLabel})`
  )
}

function resolveStraight(player1, player2, weather) {
  console.log("\n🏁 Bloco: RETA")

  const result1 = calculateTotal(player1, player1.speed, weather, "RETA")
  const result2 = calculateTotal(player2, player2.speed, weather, "RETA")

  logResult(player1, "RETA", "VELOCIDADE", result1)
  logResult(player2, "RETA", "VELOCIDADE", result2)

  if (result1.total > result2.total) {
    player1.pontos += 1
    console.log(`✅ ${player1.name} venceu a RETA e ganhou 1 ponto.`)
  } else if (result2.total > result1.total) {
    player2.pontos += 1
    console.log(`✅ ${player2.nane} venceu a RETA e ganhou 1 ponto.`)
  } else {
    console.log("🤝 Empate na RETA.")
  }
}

function resolveCurve(player1, player2, weather) {
  console.log("\n↪️ Bloco: CURVA")

  const result1 = calculateTotal(player1, player1.maneuver, weather, "CURVA")
  const result2 = calculateTotal(player2, player2.maneuver, weather, "CURVA")

  logResult(player1, "CURVA", "MANOBRABILIDADE", result1)
  logResult(player2, "CURVA", "MANOBRABILIDADE", result2)

  if (result1.total > result2.total) {
    player1.pontos += 1
    console.log(`✅ ${player1.name} venceu a CURVA e ganhou 1 ponto.`)
  } else if (result2.total > result1.total) {
    player2.pontos += 1
    console.log(`✅ ${player2.name} venceu a CURVA e ganhou 1 ponto.`)
  } else {
    console.log("🤝 Empate na CURVA.")
  }
}

function resolveConfront(player1, player2, weather) {
  console.log("\n⚔️ Bloco: CONFRONTO")

  const result1 = calculateTotal(player1, player1.power, weather, "CONFRONTO")
  const result2 = calculateTotal(player2, player2.power, weather, "CONFRONTO")

  logResult(player1, "CONFRONTO", "PODER", result1)
  logResult(player2, "CONFRONTO", "PODER", result2)

  if (result1.total > result2.total) {
    console.log(`✅ ${player1.name} venceu o CONFRONTO.`)
    applyDamage(player2, 1)
    player1.venceuConfrontos += 1
  } else if (result2.total > result1.total) {
    console.log(`✅ ${player2.name} venceu o CONFRONTO.`)
    applyDamage(player1, 1)
    player2.venceuConfrontos += 1
  } else {
    console.log("🤝 Empate no CONFRONTO.")
  }
}

function resolveJump(player1, player2, weather) {
  console.log("\n🪂 Bloco: SALTO")

  const result1 = calculateTotal(player1, player1.maneuver, weather, "SALTO")
  const result2 = calculateTotal(player2, player2.maneuver, weather, "SALTO")

  logResult(player1, "SALTO", "MANOBRABILIDADE", result1)
  logResult(player2, "SALTO", "MANOBRABILIDADE", result2)

  if (result1.total >= 7) {
    player1.pontos += 2
    console.log(`🚀 ${player1.name} acertou o SALTO e ganhou 2 pontos.`)
  } else {
    console.log(`❌ ${player1.name} falhou no SALTO.`)
  }

  if (result2.total >= 7) {
    player2.pontos += 2
    console.log(`🚀 ${player2.name} acertou o SALTO e ganhou 2 pontos.`)
  } else {
    console.log(`❌ ${player2.name} falhou no SALTO.`)
  }
}

function resolveTrap(player1, player2, weather) {
  console.log("\n🪤 Bloco: ARMADILHA")

  const result1 = calculateTotal(player1, player1.defence, weather, "ARMADILHA")
  const result2 = calculateTotal(player2, player2.defence, weather, "ARMADILHA")

  logResult(player1, "ARMADILHA", "DEFESA", result1)
  logResult(player2, "ARMADILHA", "DEFESA", result2)

  if (result1.total < result2.total) {
    console.log(`💥 ${player1.name} caiu pior na ARMADILHA e perdeu 1 ponto.`)
    applyDamage(player1, 1)
  } else if (result2.total < result1.total) {
    console.log(`💥 ${player2.name} caiu pior na ARMADILHA e perdeu 1 ponto.`)
    applyDamage(player2, 1)
  } else {
    console.log("🤝 Ambos escaparam igualmente da ARMADILHA.")
  }
}

function resolveBlock(block, player1, player2, weather) {
  switch (block) {
    case "RETA":
      resolveStraight(player1, player2, weather)
      break
    case "CURVA":
      resolveCurve(player1, player2, weather)
      break
    case "CONFRONTO":
      resolveConfront(player1, player2, weather)
      break
    case "SALTO":
      resolveJump(player1, player2, weather)
      break
    case "ARMADILHA":
      resolveTrap(player1, player2, weather)
      break
    default:
      console.log("Bloco inválido.")
  }
}

function getSumAttributes(player) {
  return (
    player.speed +
    player.maneuver +
    player.power +
    player.defence +
    player.luck
  )
}

function declareWinner(player1, player2) {
  console.log("\n================ RESULTADO FINAL ================\n")
  printScore(player1, player2)

  if (player1.pontos > player2.pontos) {
    console.log(`🏆 ${player1.name} venceu a corrida!`)
    return
  }

  if (player2.pontos > player1.pontos) {
    console.log(`🏆 ${player2.name} venceu a corrida!`)
    return
  }

  console.log("\n⚠️ Empate por pontos. Aplicando desempate...")

  if (player1.venceuConfrontos > player2.venceuConfrontos) {
    console.log(`🏆 ${player1.name} venceu no desempate por confrontos!`)
    return
  }

  if (player2.venceuConfrontos > player1.venceuConfrontos) {
    console.log(`🏆 ${player2.name} venceu no desempate por confrontos!`)
    return
  }

  const sum1 = getSumAttributes(player1)
  const sum2 = getSumAttributes(player2)

  if (sum1 > sum2) {
    console.log(`🏆 ${player1.name} venceu no desempate por soma de atributos!`)
    return
  }

  if (sum2 > sum1) {
    console.log(`🏆 ${player2.name} venceu no desempate por soma de atributos!`)
    return
  }

  console.log("🤝 Empate total!")
}

function playRace(player1, player2) {
  const weather = getRandomWeather()

  console.log("🏎️ =======================================")
  console.log(`🏁 Corrida iniciada entre ${player1.name} e ${player2.name}`)
  console.log(`🌦️ Clima sorteado: ${weather}`)
  console.log("🏎️ =======================================\n")

  console.log("👤 Personagens:")
  printPlayer(player1)
  printPlayer(player2)

  for (let round = 1; round <= 5; round++) {
    console.log(`\n================ RODADA ${round} ================`)

    tryGiveItems(player1, player2)

    const block = getRandomBlock()
    console.log(`\n🧱 Bloco sorteado: ${block}`)

    useAutoItem(player1, player2, block)
    useAutoItem(player2, player1, block)

    resolveBlock(block, player1, player2, weather)

    printScore(player1, player2)
  }

  declareWinner(player1, player2)
}

const mario = createPlayer("Mario", 4, 3, 3, 3, 1)
const bowser = createPlayer("Bowser", 3, 2, 5, 4, 0)

playRace(mario, bowser)