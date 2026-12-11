// Merges Minecraft 26.3 protocol data (from the suisarbre/minecraft-data
// port-26.3 branch, PR PrismarineJS/minecraft-data#1345) into the installed
// minecraft-data package and applies the small compatibility patches the
// bot needs for 26.3. Idempotent: safe to run on every install.
const fs = require('fs')
const path = require('path')
const https = require('https')

const DATA_SHA = '312f3cada17a7d9e2e1a1834fe26f17296163096'
const BASE = `https://raw.githubusercontent.com/suisarbre/minecraft-data/${DATA_SHA}`
const nm = path.join(__dirname, '..', 'node_modules')

const FILES_262 = [
  'attributes.json', 'biomes.json', 'blockCollisionShapes.json', 'blockLoot.json',
  'blocks.json', 'commands.json', 'entities.json', 'entityLoot.json', 'foods.json',
  'items.json', 'language.json', 'loginPacket.json', 'materials.json',
  'particles.json', 'proto.yml', 'protocol.json', 'recipes.json', 'sounds.json',
  'tints.json', 'version.json'
]
const FILES_263 = [
  'attributes.json', 'biomes.json', 'blockCollisionShapes.json', 'blockLoot.json',
  'blocks.json', 'commands.json', 'effects.json', 'enchantments.json',
  'entities.json', 'entityLoot.json', 'foods.json', 'instruments.json',
  'items.json', 'language.json', 'loginPacket.json', 'materials.json',
  'particles.json', 'proto.yml', 'protocol.json', 'recipes.json', 'sounds.json',
  'tints.json', 'version.json'
]

function download (url) {
  return new Promise((resolve, reject) => {
    https.get(url, (res) => {
      if (res.statusCode >= 300 && res.statusCode < 400 && res.headers.location) {
        res.resume()
        return resolve(download(res.headers.location))
      }
      if (res.statusCode !== 200) {
        res.resume()
        return reject(new Error(`${url} -> HTTP ${res.statusCode}`))
      }
      const chunks = []
      res.on('data', (c) => chunks.push(c))
      res.on('end', () => resolve(Buffer.concat(chunks)))
    }).on('error', reject)
  })
}

async function copyFile (rel) {
  const buf = await download(`${BASE}/${rel}`)
  const dest = path.join(nm, 'minecraft-data', 'minecraft-data', rel)
  fs.mkdirSync(path.dirname(dest), { recursive: true })
  fs.writeFileSync(dest, buf)
}

function patchFile (rel, fn) {
  const p = path.join(nm, rel)
  if (!fs.existsSync(p)) {
    console.log(`[patch-26.3] skip missing ${rel}`)
    return
  }
  const src = fs.readFileSync(p, 'utf8')
  const out = fn(src)
  if (out !== src) {
    fs.writeFileSync(p, out)
    console.log(`[patch-26.3] patched ${rel}`)
  }
}

const ENTRY_262 = `    '26.2': {
      get attributes () { return require("./minecraft-data/data/pc/26.2/attributes.json") },
      get blockCollisionShapes () { return require("./minecraft-data/data/pc/26.2/blockCollisionShapes.json") },
      get blocks () { return require("./minecraft-data/data/pc/26.2/blocks.json") },
      get blockLoot () { return require("./minecraft-data/data/pc/26.2/blockLoot.json") },
      get biomes () { return require("./minecraft-data/data/pc/26.2/biomes.json") },
      get commands () { return require("./minecraft-data/data/pc/26.2/commands.json") },
      get effects () { return require("./minecraft-data/data/pc/26.1/effects.json") },
      get enchantments () { return require("./minecraft-data/data/pc/26.1/enchantments.json") },
      get entities () { return require("./minecraft-data/data/pc/26.2/entities.json") },
      get entityLoot () { return require("./minecraft-data/data/pc/26.2/entityLoot.json") },
      get foods () { return require("./minecraft-data/data/pc/26.2/foods.json") },
      get instruments () { return require("./minecraft-data/data/pc/26.1/instruments.json") },
      get items () { return require("./minecraft-data/data/pc/26.2/items.json") },
      get language () { return require("./minecraft-data/data/pc/26.2/language.json") },
      get loginPacket () { return require("./minecraft-data/data/pc/26.2/loginPacket.json") },
      get mapIcons () { return require("./minecraft-data/data/pc/1.20.2/mapIcons.json") },
      get materials () { return require("./minecraft-data/data/pc/26.2/materials.json") },
      get particles () { return require("./minecraft-data/data/pc/26.2/particles.json") },
      get protocol () { return require("./minecraft-data/data/pc/26.2/protocol.json") },
      get recipes () { return require("./minecraft-data/data/pc/26.2/recipes.json") },
      get sounds () { return require("./minecraft-data/data/pc/26.2/sounds.json") },
      get tints () { return require("./minecraft-data/data/pc/26.2/tints.json") },
      get version () { return require("./minecraft-data/data/pc/26.2/version.json") },
      get windows () { return require("./minecraft-data/data/pc/1.16.1/windows.json") },
      proto: __dirname + '/minecraft-data/data/pc/26.2/proto.yml'
    }`

const ENTRY_263 = `    '26.3': {
      get attributes () { return require("./minecraft-data/data/pc/26.3/attributes.json") },
      get blockCollisionShapes () { return require("./minecraft-data/data/pc/26.3/blockCollisionShapes.json") },
      get blocks () { return require("./minecraft-data/data/pc/26.3/blocks.json") },
      get blockLoot () { return require("./minecraft-data/data/pc/26.3/blockLoot.json") },
      get biomes () { return require("./minecraft-data/data/pc/26.3/biomes.json") },
      get commands () { return require("./minecraft-data/data/pc/26.3/commands.json") },
      get effects () { return require("./minecraft-data/data/pc/26.3/effects.json") },
      get enchantments () { return require("./minecraft-data/data/pc/26.3/enchantments.json") },
      get entities () { return require("./minecraft-data/data/pc/26.3/entities.json") },
      get entityLoot () { return require("./minecraft-data/data/pc/26.3/entityLoot.json") },
      get foods () { return require("./minecraft-data/data/pc/26.3/foods.json") },
      get instruments () { return require("./minecraft-data/data/pc/26.3/instruments.json") },
      get items () { return require("./minecraft-data/data/pc/26.3/items.json") },
      get language () { return require("./minecraft-data/data/pc/26.3/language.json") },
      get loginPacket () { return require("./minecraft-data/data/pc/26.3/loginPacket.json") },
      get mapIcons () { return require("./minecraft-data/data/pc/1.20.2/mapIcons.json") },
      get materials () { return require("./minecraft-data/data/pc/26.3/materials.json") },
      get particles () { return require("./minecraft-data/data/pc/26.3/particles.json") },
      get protocol () { return require("./minecraft-data/data/pc/26.3/protocol.json") },
      get recipes () { return require("./minecraft-data/data/pc/26.3/recipes.json") },
      get sounds () { return require("./minecraft-data/data/pc/26.3/sounds.json") },
      get tints () { return require("./minecraft-data/data/pc/26.3/tints.json") },
      get version () { return require("./minecraft-data/data/pc/26.3/version.json") },
      get windows () { return require("./minecraft-data/data/pc/1.16.1/windows.json") },
      proto: __dirname + '/minecraft-data/data/pc/26.3/proto.yml'
    }`

async function main () {
  for (const f of FILES_262) await copyFile(`data/pc/26.2/${f}`)
  for (const f of FILES_263) await copyFile(`data/pc/26.3/${f}`)
  for (const f of ['protocolVersions.json', 'versions.json', 'features.json', 'legacy.json']) {
    await copyFile(`data/pc/common/${f}`)
  }
  await copyFile('data/dataPaths.json')
  await copyFile('data/pc/26.1/protocol.json')
  await copyFile('data/pc/26.1/proto.yml')
  console.log('[patch-26.3] 26.2/26.3 data merged')

  patchFile('minecraft-data/data.js', (src) => {
    if (src.includes("'26.3':")) return src
    const anchor = "      proto: __dirname + '/minecraft-data/data/pc/latest/proto.yml'\n    }\n  },"
    if (!src.includes(anchor)) throw new Error('minecraft-data data.js anchor not found')
    return src.replace(anchor, "      proto: __dirname + '/minecraft-data/data/pc/latest/proto.yml'\n    },\n" + ENTRY_262 + ',\n' + ENTRY_263 + '\n  },')
  })

  patchFile('mineflayer/lib/version.js', (src) => {
    if (src.includes("'26.3'")) return src
    if (!src.includes("'26.1']")) throw new Error('mineflayer version.js anchor not found')
    return src.replace("'26.1']", "'26.1', '26.2', '26.3']")
  })

  patchFile('prismarine-chunk/src/index.js', (src) => {
    if (src.includes('26.3:')) return src
    const anchor = "26.1: require('./pc/1.18/chunk')"
    if (!src.includes(anchor)) throw new Error('prismarine-chunk anchor not found')
    return src.replace(anchor, anchor + ",\n    26.2: require('./pc/1.18/chunk'),\n    26.3: require('./pc/1.18/chunk')")
  })

  patchFile('prismarine-physics/index.js', (src) => {
    const anchor = "throw new Error('No liquid gravity settings, have you made sure the liquid gravity features are up to date?')"
    if (!src.includes(anchor)) return src
    return src.replace(anchor, 'physics.waterGravity = 0.02; physics.lavaGravity = 0.02')
  })

  console.log('[patch-26.3] done')
}

main().catch((err) => {
  console.error('[patch-26.3] FAILED:', err)
  process.exit(1)
})
