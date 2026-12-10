// Z NEW GEN - Patch Notes Data (ES / EN / JA)
// Estructura escaneable (< 15 s): TL;DR, cambios con badges, tablas Antes -> Ahora y acordeones <details>.
// Para agregar audio MP3 a un parche, rellena `audio: "audio/v2.4.1.mp3"`. Si está vacío, usa lectura por voz del navegador.

window.PATCH_NOTES = [
  {
    id: "v2.4.4",
    version: "v2.4.4",
    date: "2026-12-10",
    latest: true,
    badge: {
      es: "WIPE FJORDUR, MAX 150 + 88, CRIANZA x20 Y PVP 1.5x",
      en: "FJORDUR WIPE, MAX 150 + 88, x20 BREEDING & 1.5x PVP",
      ja: "フィヨルドワイプ・野生150+88・育成20倍＆PvP 1.5倍"
    },
    title: {
      es: "Nueva Temporada Fjordur: Dinos Max 150 (+88), Nivel 130 Exacto, Torretas 1.15x, Crianza x20 y PvP Equilibrado",
      en: "New Season Fjordur: Max 150 (+88) Dinos, Exact Lvl 130 Cap, 1.15x Turrets, x20 Breeding & Balanced PvP",
      ja: "新シーズン フィヨルド：野生最大150(+88)・Lv130上限修正・タレット1.15倍・育成20倍＆PvP再調整"
    },
    tldr: {
      es: [
        "Wipe completo y cambio de mapa a Fjordur con todos los dinos DLC activos (incluidos Gasbags y Blood Crystal Wyvern).",
        "Dinos salvajes a Max 150 (+88 niveles, stats tameados 1.25x sobre vanilla + peso infinito) y Torretas a 1.15x para raideos equilibrados.",
        "Nivel base de jugador corregido a 130 exactos, vida de jugador en 1.0x vanilla y armas PvP suavizadas a 1.5x con menor desgaste de armadura.",
        "Crianza balanceada a x20 (1 toque = 100% impronta a los 24 min) y niveles de Tienda, Kits, Starter, Eventos Élite y Titanes (350k HP) recalibrados para Max 150."
      ],
      en: [
        "Fresh season wipe & map switch to Fjordur with full cross-DLC spawns (including Gasbags & Blood Crystal Wyvern).",
        "Wild dinos set to Max 150 (+88 tame levels, 1.25x over vanilla tamed stats + infinite weight) and Turrets at 1.15x for fair raiding.",
        "Base player level cap fixed to exact 130, player HP set to 1.0x vanilla, and PvP weapons tuned to 1.5x with softer armor wear.",
        "Breeding balanced to x20 (1 cuddle = 100% imprint at 24m) and Shop, Kits, Starter, Elite Events & Titans (350k HP) rescaled for Max 150."
      ],
      ja: [
        "フィヨルドへ完全ワイプ＆移行。ガスバッグ＆ブラッドクリスタルワイバーン含む全DLC恐竜スポーン対応。",
        "野生最大Lv150(+88レベル・テイム後ステータス1.25倍・重量無限)＆タレット倍率1.15倍へ調整。",
        "プレイヤー基本Lv上限を正確に130へ修正、HP倍率1.0倍、PvP武器倍率1.5倍＆防具削り緩和。",
        "ブリーディングを20倍へ調整（24分で1回100%刷り込み）、ショップ・キット・エリートイベント・タイタン(35万HP)をLv150基準へ再調整。"
      ]
    },
    changes: [
      {
        type: "new",
        cat: "qol",
        text: {
          es: "Cambio de mapa a Fjordur con wipe limpio desde Día 1 + spawns universales de Gasbags (Grassland) y Blood Crystal Wyvern (Mountain).",
          en: "Map switched to Fjordur with a clean Day 1 wipe + universal spawns for Gasbags (Grassland) and Blood Crystal Wyvern (Mountain).",
          ja: "フィヨルドへマップ変更＆完全ワイプ。草原にガスバッグ、山岳にブラッドクリスタルワイバーンのスポーンを追加。"
        }
      },
      {
        type: "adjust",
        cat: "pvp",
        text: {
          es: "Dinos salvajes a Max 150 (Tek/Wyvern 180–190, tameo 224) con +88 niveles, stats tameados 1.25x sobre vanilla (Vida 0.25, Daño 0.22, Peso infinito) y Torretas a 1.15x.",
          en: "Wild dinos set to Max 150 (Tek/Wyvern 180–190, 224 perfect tame) with +88 levels, 1.25x over vanilla tamed stats (HP 0.25, Melee 0.22, inf. weight) & 1.15x Turrets.",
          ja: "野生最大Lv150（Tek/ワイバーン180〜190・+88レベル）、テイム後倍率1.25倍（HP0.25・攻撃0.22・重量無限）、タレット倍率1.15倍。"
        }
      },
      {
        type: "adjust",
        cat: "pvp",
        text: {
          es: "Resistencia de estructuras restaurada a 1.0x vanilla (~5 C4s para romper un cimiento de metal y daño justo en cuevas), manteniendo el buff de Arthropleura y Mek.",
          en: "Structure resistance restored to 1.0x vanilla (~5 C4s per Metal Foundation & fair cave damage), keeping Arthropleura and Mek raid buffs intact.",
          ja: "建築被ダメージ倍率を1.0倍（バニラ基準：金属土台C4約5個・洞窟内も適正）へ復元。アースロ＆MEKのレイド強化は維持。"
        }
      },
      {
        type: "adjust",
        cat: "pvp",
        text: {
          es: "PvP a pie rebalanceado: Nivel base de jugador corregido a 130 exactos, vida de jugador a 1.0x vanilla, todas las armas PvP a 1.5x (+0.50x) y desgaste de armadura reducido (1.15x armas / 2.15x dinos).",
          en: "Foot PvP rebalanced: Player base cap fixed to exact 130, player HP at 1.0x vanilla, all PvP firearms tuned to 1.5x (+0.50x) and armor durability wear reduced (1.15x guns / 2.15x dinos).",
          ja: "対人PvP調整：基本レベル上限を130へ修正、HP倍率1.0倍、PvP銃器ダメージ1.5倍、防具耐久削りを大幅緩和（銃器1.15倍・恐竜2.15倍）。"
        }
      },
      {
        type: "adjust",
        cat: "qol",
        text: {
          es: "Crianza balanceada para temporadas más largas: crecimiento x20 (Rex ~4h35, Giga ~12h), eclosión x35, apareamiento 0.35 y 100% impronta de 1 solo toque a los 24 min (bono estándar 1.0x).",
          en: "Breeding tuned for healthier seasons: x20 maturation (Rex ~4h35, Giga ~12h), x35 hatch, 0.35 mating interval & 1-cuddle 100% imprint at 24m (standard 1.0x stat scale).",
          ja: "長期シーズン向け育成調整：成長20倍（レックス約4時間半・ギガ約12時間）・孵化35倍・交配間隔0.35・24分で1回100%刷り込み。"
        }
      },
      {
        type: "adjust",
        cat: "economy",
        text: {
          es: "Niveles de Tienda, Kits, Starter y Eventos recalibrados para Max 150: Grifo inicial/Kit 1 a 150, Tienda 175–225, Eventos Élite 165–180 y Titanes [GOD] a 350,000 HP.",
          en: "Shop, Kits, Starter & Event dino levels rescaled for Max 150: Starter/Kit 1 Griffin at 150, Shop dinos 175–225, Elite Events 165–180 & [GOD] Titans at 350,000 HP.",
          ja: "Lv150基準へ全恐竜レベル再調整：初期/Kit1グリフィン150・ショップ175〜225・エリートイベント165〜180・[GOD]タイタン350,000 HP。"
        },
        cmd: "/s 1"
      }
    ],
    comparison: [
      {
        cat: "pvp",
        label: { es: "Dinos salvajes / Niveles tameados", en: "Wild max dino / Tamed levels", ja: "野生最大Lv / 成長レベル" },
        before: { es: "Max 300 (+150 niveles)", en: "Max 300 (+150 levels)", ja: "最大300 (+150レベル)" },
        after: { es: "Max 150 (+88 niveles · 1.25x stats)", en: "Max 150 (+88 levels · 1.25x stats)", ja: "最大150 (+88レベル・1.25倍)" }
      },
      {
        cat: "pvp",
        label: { es: "Resistencia de estructuras (Cimiento Metal)", en: "Structure Resistance (Metal Foundation)", ja: "建築被ダメ倍率 (金属土台)" },
        before: { es: "1.5x (3 C4s)", en: "1.5x (3 C4s)", ja: "1.5倍 (C4 3個)" },
        after: { es: "1.0x Vanilla (5 C4s)", en: "1.0x Vanilla (5 C4s)", ja: "1.0倍 バニラ (C4 5個)" }
      },
      {
        cat: "pvp",
        label: { es: "Daño de Torretas a Dinos", en: "Turret Damage vs Dinos", ja: "タレット対恐竜ダメージ" },
        before: { es: "2.2x", en: "2.2x", ja: "2.2倍" },
        after: { es: "1.15x", en: "1.15x", ja: "1.15倍" }
      },
      {
        cat: "pvp",
        label: { es: "Armas PvP / Desgaste Armadura", en: "PvP Firearms / Armor Wear", ja: "PvP銃器 / 防具削り" },
        before: { es: "1.95x–2.40x / 1.65x", en: "1.95x–2.40x / 1.65x", ja: "1.95〜2.40倍 / 1.65倍" },
        after: { es: "1.50x / 1.15x", en: "1.50x / 1.15x", ja: "1.50倍 / 1.15倍" }
      },
      {
        cat: "qol",
        label: { es: "Nivel Base Jugador / Vida por nivel", en: "Player Base Cap / HP per level", ja: "基本Lv上限 / HP倍率" },
        before: { es: "Nvl 126 / 1.5x HP", en: "Lvl 126 / 1.5x HP", ja: "Lv126 / HP 1.5倍" },
        after: { es: "Nvl 130 exacto / 1.0x HP", en: "Exact Lvl 130 / 1.0x HP", ja: "正確Lv130 / HP 1.0倍" }
      },
      {
        cat: "qol",
        label: { es: "Crianza (Crecimiento / Impronta)", en: "Breeding (Mature / Imprint)", ja: "育成 (成長 / 刷り込み)" },
        before: { es: "x65 / 1 toque (7m)", en: "x65 / 1 cuddle (7m)", ja: "65倍 / 1回(7分)" },
        after: { es: "x20 / 1 toque 100% (24m)", en: "x20 / 1 cuddle 100% (24m)", ja: "20倍 / 1回100%(24分)" }
      },
      {
        cat: "economy",
        label: { es: "Titanes [GOD] / Dinos Tienda", en: "[GOD] Titans / Shop Dinos", ja: "[GOD]タイタン / ショップ恐竜" },
        before: { es: "1,000,000 HP / Nvl 300–450", en: "1,000,000 HP / Lvl 300–450", ja: "100万HP / Lv300〜450" },
        after: { es: "350,000 HP / Nvl 150–225", en: "350,000 HP / Lvl 150–225", ja: "35万HP / Lv150〜225" }
      }
    ]
  },
  {
    id: "v2.4.3",
    version: "v2.4.3",
    date: "2026-12-08",
    latest: false,
    badge: {
      es: "SOLOS, EMPAREJAMIENTO, MINDWIPE Y TITANES 1M",
      en: "SOLO RETENTION, LFG, MINDWIPE & 1M HP TITANS",
      ja: "ソロ支援・自動マッチング・記憶喪失薬CD撤廃・タイタン100万HP"
    },
    title: {
      es: "Kit Inicial Automatico, /tribu & /lfg, +48h NPP Solo, Mindwipe Sin CD y Titanes 1M HP",
      en: "Auto Starter Kit, /tribu & /lfg Matchmaking, +48h Solo NPP, No-CD Mindwipe & 1M HP Titans",
      ja: "初回自動スターターキット・/lfgマッチング・ソロNPP+48h・記憶喪失薬CD撤廃＆タイタン100万HP"
    },
    tldr: {
      es: [
        "Kit inicial automático al entrar por primera vez (Flak básico, herramientas de metal, comida, cantimplora y Grifo 225 en Cryopod) sin escribir comandos.",
        "Emparejamiento directo in-game para solos con /tribu (ES) y /lfg (EN) + anuncio automático de reclutamiento tras 3 min jugando solo.",
        "Protección de Novato extendida (+48h extra, 120h totales) para jugadores solos; vuelve a 72h estándar al sumar un 2do miembro.",
        "Mindwipe Tonic sin cooldown (respec ilimitado), Titanes [GOD] de tienda subidos a 1,000,000 HP y nuevo Plano Ascendente de Montura Deinonychus (BPC11)."
      ],
      en: [
        "Zero-command first-spawn starter kit (basic Flak, metal tools, cooked meat, canteen & lv 225 Griffin in Cryopod) placed directly in your inventory.",
        "Instant in-game solo matchmaking via /lfg (EN) and /tribu (ES) + automatic global recruitment notice after 3 minutes playing solo.",
        "Extended New Player Protection (+48h bonus, 120h total) for 1-member tribes; automatically reverts to standard 72h once a 2nd member joins.",
        "Mindwipe Tonic cooldown removed (unlimited respecs), shop [GOD] Titans buffed to 1,000,000 HP, and Ascendant Deinonychus Saddle BP (BPC11) added."
      ],
      ja: [
        "初回スポーン時にコマンド不要で初期装備一式（金属防具・金属ツール・食料・水筒・Cryopod入りグリフィンLv225）を自動付与。",
        "ソロ向けゲーム内マッチング /lfg (/tribu) を新設＋ソロ3分経過時の自動募集アナウンスを追加。",
        "1人トライブ向け初心者保護を+48時間延長（計120時間）。2人目加入時に自動で通常72時間へ調整。",
        "マインドワイプトニックのクールダウン完全撤廃、ショップ[GOD]タイタンHPを1,000,000へ強化＆デイノニクス至高サドル設計図(BPC11)追加。"
      ]
    },
    changes: [
      {
        type: "new",
        cat: "qol",
        text: {
          es: "Kit inicial automático en el primer spawn (ZOnboarding): entrega Flak básico, pico/hacha de metal, carne cocida, cantimplora y Grifo nv 225 en Cryopod una sola vez por SteamID, recordando /k 5 para el Kit Base.",
          en: "Automatic first-spawn Starter Kit (ZOnboarding): grants basic Flak, metal pick/hatchet, cooked meat, canteen & lv 225 Griffin Cryopod once per SteamID, plus a /k 5 Base Kit reminder.",
          ja: "初回スポーン自動スターターキット(ZOnboarding)：SteamID毎に1回限定でFlak防具・金属道具・食料・水筒・CryopodグリフィンLv225を自動配布。"
        }
      },
      {
        type: "new",
        cat: "qol",
        text: {
          es: "Emparejamiento in-game (/tribu y /lfg) + anuncio global de reclutamiento tras 3 min jugando solo (cooldown 60m por jugador) para armar tríos sin salir a Discord.",
          en: "In-game solo matchmaking (/lfg and /tribu) + global recruitment shoutout after 3 min playing solo (60m cooldown per player) to form 3-man tribes directly in-game.",
          ja: "ゲーム内ソロマッチング(/lfg・/tribu)＋ソロ3分経過時の自動募集アナウンス（60分CD）を実装し、Discord不要で3人トライブ結成を支援。"
        },
        cmd: "/tribu"
      },
      {
        type: "improve",
        cat: "pvp",
        text: {
          es: "Protección de Novato (NPP) extendida para solos: tribus de 1 solo miembro reciben +48h extra (120h totales). Al aceptar un 2do integrante se ajusta automáticamente a 72h estándar.",
          en: "Extended Solo New Player Protection: 1-member tribes receive +48h bonus (120h total), automatically adjusting back to standard 72h when a 2nd member joins.",
          ja: "ソロ向け初心者保護(NPP)延長：1人トライブは+48時間（計120時間）保護。2人目が加入すると自動で通常72時間へ戻ります。"
        },
        cmd: "/npp"
      },
      {
        type: "improve",
        cat: "qol",
        text: {
          es: "Tónico de Amnesia (Mindwipe Tonic) sin cooldown en ZBaseQoL: puedes reiniciar stats y engramas cuantas veces quieras sin esperar 24h ni subir de nivel.",
          en: "Mindwipe Tonic cooldown completely removed in ZBaseQoL: respec stats and engrams unlimited times without waiting 24h or leveling up.",
          ja: "ZBaseQoLにてマインドワイプトニックのクールダウンを完全撤廃。いつでも無制限にステータス振り直し可能。"
        }
      },
      {
        type: "improve",
        cat: "economy",
        text: {
          es: "Titanes [GOD] de la tienda (G1 Desert, G2 Forest, G3 Ice) potenciados a 1,000,000 HP fijos al entregarlos en Cryopod.",
          en: "Shop [GOD] Titans (G1 Desert, G2 Forest, G3 Ice) buffed to 1,000,000 fixed HP on Cryopod delivery.",
          ja: "ショップ販売の[GOD]タイタン3種（G1砂漠・G2森・G3氷）を固定HP 1,000,000へ大幅強化。"
        },
        cmd: "/s 1"
      },
      {
        type: "new",
        cat: "economy",
        text: {
          es: "Nuevo Plano Ascendente de Montura de Deinonychus (BPC11 · Armadura 124 · 150,000 pts) agregado a Planos Combate (/s 12).",
          en: "New Ascendant Deinonychus Saddle Blueprint (BPC11 · 124 Armor · 150,000 pts) added to Combat Blueprints (/s 12).",
          ja: "デイノニクス至高サドル設計図（BPC11・防御124・150,000 pts）を戦闘設計図(/s 12)へ追加。"
        },
        cmd: "/s 12"
      }
    ],
    comparison: [
      {
        cat: "pvp",
        label: { es: "Protección de Novato (Tribu 1 miembro)", en: "New Player Protection (Solo 1-member)", ja: "初心者保護（ソロ1人トライブ）" },
        before: { es: "72h estándar", en: "72h standard", ja: "通常72時間" },
        after: { es: "120h (72h + 48h Solo · 72h con 2+)", en: "120h (72h + 48h Solo · 72h with 2+)", ja: "120時間 (72h+48hソロ / 2人以上で72h)" }
      },
      {
        cat: "qol",
        label: { es: "Cooldown de Mindwipe Tonic", en: "Mindwipe Tonic Cooldown", ja: "マインドワイプCD" },
        before: { es: "1 uso por nivel / 24h", en: "1 use per level / 24h", ja: "レベル毎1回 / 24時間" },
        after: { es: "Sin cooldown (ilimitado)", en: "No cooldown (unlimited)", ja: "CDなし（無制限）" }
      },
      {
        cat: "economy",
        label: { es: "Vida de Titanes [GOD] en Tienda (G1–G3)", en: "Shop [GOD] Titans HP (G1–G3)", ja: "ショップ[GOD]タイタンHP (G1〜G3)" },
        before: { es: "HP base por nivel", en: "Default level HP", ja: "標準レベルHP" },
        after: { es: "1,000,000 HP fijos", en: "1,000,000 fixed HP", ja: "固定 1,000,000 HP" }
      },
      {
        cat: "qol",
        label: { es: "Entrada de jugadores nuevos / solos", en: "New & solo player onboarding", ja: "新規・ソロ導入" },
        before: { es: "Manual (/k 1 + buscar en Discord)", en: "Manual (/k 1 + Discord search)", ja: "手動(/k 1＋Discord募集)" },
        after: { es: "Kit auto en 1er spawn + /tribu & /lfg", en: "Auto 1st-spawn kit + /lfg & /tribu", ja: "初回自動キット＋/lfg＆/tribu" }
      }
    ]
  },
  {
    id: "v2.4.2",
    version: "v2.4.2",
    date: "2026-12-07",
    latest: false,
    audio: {
      es: "audio/v2.4.2-es.mp3",
      en: "audio/v2.4.2-en.mp3",
      ja: "audio/v2.4.2-ja.mp3"
    },
    badge: {
      es: "RAIDEOS, PVP 700, PLANOS Y KIT BASE",
      en: "RAIDS, 700 ARMOR, BLUEPRINTS & BASE KIT",
      ja: "レイド・防具700・設計図40種＆拠点キット"
    },
    title: {
      es: "Estructuras Mas Agiles, Flak 700, Buff Armas PvP, 40 Planos Ascendentes y Kit Base (/k 5)",
      en: "Faster Raids, 700 Player Armor, PvP Weapon Buffs, 40 Ascendant Blueprints & Base Kit (/k 5)",
      ja: "建築耐久緩和・防具700上限・PvP武器強化・至高設計図40種＆拠点復旧キット(/k 5)"
    },
    tldr: {
      es: [
        "Resistencia de estructuras ajustada a 1.5x + Arthropleura (3.2x) y Mek (3.5x) rompen cimientos rápido.",
        "Armadura de jugador sube a 700 máx. (Flak) manteniendo las monturas de dinos limitadas (100 tanques / 125 estándar).",
        "Buff PvP a armas: Arco Tek (2.40x), Francotirador (2.20x), Escopeta (2.15x) y demás armas de fuego (1.95x).",
        "Tienda paginada a 10 ítems en 12 categorías con 40 Planos Ascendentes y nuevo Kit Base (/k 5) cada 2h."
      ],
      en: [
        "Structure resistance set to 1.5x + Arthropleura (3.2x) & Mek (3.5x) tear through foundations cleanly.",
        "Player armor cap raised to 700 max (Flak) while dino saddles stay clamped separately (100 tanks / 125 standard).",
        "PvP weapon buffs: Tek Bow (2.40x), Fab Sniper (2.20x), Pump Shotgun (2.15x) & other firearms (1.95x).",
        "Shop rebuilt into 12 clean categories (10 items/page) with 40 Ascendant Blueprints + new Base Kit (/k 5) every 2h."
      ],
      ja: [
        "建築被ダメージを1.5倍へ調整＋アースロ(3.2倍)＆MEK(3.5倍)で土台処理を大幅高速化。",
        "プレイヤー防具上限をFlak 700へ引き上げつつ、恐竜サドルのみ独立制限(戦車100 / 通常125)を導入。",
        "PvP武器火力強化：Tek弓(2.40倍)・スナイパー(2.20倍)・ショットガン(2.15倍)・その他銃器(1.95倍)。",
        "ショップを12カテゴリ・10品/頁へ整理し至高設計図40種を追加＋2時間毎の拠点復旧キット(/k 5)新設。"
      ]
    },
    changes: [
      {
        type: "adjust",
        cat: "pvp",
        text: {
          es: "Raideos más ágiles: estructuras reciben 1.5x daño global; Arthropleura 3.2x (~2 golpes en Metal) y Mek 3.5x (Magmasaur/Exo-Mek 2.0x, Golem 1.85x).",
          en: "Faster raids: structures take 1.5x global damage; Arthropleura 3.2x (~2 hits on Metal) & Mek 3.5x (Magmasaur/Exo-Mek 2.0x, Golem 1.85x).",
          ja: "建築被ダメ1.5倍化：アースロ3.2倍（金属土台約2発）・MEK 3.5倍・マグマ/エクソMEK 2.0倍・ゴーレム1.85倍。"
        }
      },
      {
        type: "improve",
        cat: "pvp",
        text: {
          es: "Armadura de jugadores sube a 700 máx. (Flak) con nuevo clamp separado en ZRegulator para monturas (100 en Golem/base-20 y 125 en estándar).",
          en: "Player armor cap raised to 700 max (Flak) with a new saddle-only clamp in ZRegulator (100 on Golem/base-20, 125 standard).",
          ja: "プレイヤー防具上限をFlak 700へ拡大。ZRegulatorのサドル専用制限でゴーレム系100・通常125を維持。"
        }
      },
      {
        type: "improve",
        cat: "pvp",
        text: {
          es: "Buff PvP contra jugadores: Arco Tek 2.40x, Francotirador Fab. 2.20x, Escopeta Corredera 2.15x, resto de armas 1.95x y desgaste Flak 1.65x.",
          en: "PvP damage buffs vs players: Tek Bow 2.40x, Fab Sniper 2.20x, Pump Shotgun 2.15x, other firearms 1.95x & armor wear 1.65x.",
          ja: "対人武器強化：Tek弓2.40倍・セミオートスナイパー2.20倍・ショットガン2.15倍・他銃器1.95倍・防具削り1.65倍。"
        }
      },
      {
        type: "new",
        cat: "economy",
        text: {
          es: "40 Planos Ascendentes (stats fijos: armas/herramientas 300%, Flak 600, monturas 100–124) en 4 categorías nuevas (/s 9 a /s 12) a 10 ítems/página + 20x Cerveza PvP por 1,500 pts.",
          en: "40 fixed-stat Ascendant Blueprints (300% weapons/tools, 600 Flak, 100–124 saddles) across 4 new categories (/s 9 to /s 12) at 10 items/page + 20x PvP Beer for 1,500 pts.",
          ja: "固定値至高設計図40種（武器/道具300%・Flak600・サドル100〜124）を /s 9〜12（10品/頁）へ追加＋ビール20個1,500ptへ値下げ。"
        },
        cmd: "/s 9"
      },
      {
        type: "new",
        cat: "qol",
        text: {
          es: "Nuevo Kit Base de Recuperación (/k 5) con Forja Industrial, Fabricator, Generador, 200 Gasolina, Metal, 4 Torretas Heavy y 2k ARB (recarga c/2h, máx. 2).",
          en: "New Base Recovery Kit (/k 5) with Ind. Forge, Fabricator, Generator, 200 Gas, Metal, 4 Heavy Turrets & 2k ARB (recharges every 2h, max 2 uses).",
          ja: "拠点復旧キット(/k 5)新設：工業炉・旋盤・発電機・ガソリン200・金属建築・ヘビータレット4基＆AR弾2,000（2時間毎・最大2回）。"
        },
        cmd: "/k 5"
      },
      {
        type: "improve",
        cat: "qol",
        text: {
          es: "Habilidad de Fabricación del personaje subida a 6.0x (+60%/nvl) y anuncios in-game (incluida Reliquia Maldita) reducidos a tamaño cómodo sin tapar pantalla.",
          en: "Player Crafting Skill boosted to 6.0x (+60%/lvl) and in-game banners (including Cursed Relic) shrunk to a clean, non-intrusive size.",
          ja: "クラフトスキルを6.0倍(+60%/Lv)へ強化し、呪いの遺物を含むゲーム内通知のサイズを画面を邪魔しない快適サイズへ縮小。"
        }
      }
    ],
    comparison: [
      {
        cat: "pvp",
        label: { es: "Daño global a estructuras", en: "Global structure damage", ja: "建築被ダメージ倍率" },
        before: { es: "1.0x", en: "1.0x", ja: "1.0倍" },
        after: { es: "1.5x (Arthro 3.2x · Mek 3.5x)", en: "1.5x (Arthro 3.2x · Mek 3.5x)", ja: "1.5倍 (アースロ3.2x / MEK 3.5x)" }
      },
      {
        cat: "pvp",
        label: { es: "Tope armadura Flak (jugadores)", en: "Player Flak armor cap", ja: "プレイヤーFlak上限" },
        before: { es: "~430 (16500)", en: "~430 (16500)", ja: "約430 (16500)" },
        after: { es: "700 (monturas 100 / 125)", en: "700 (saddles 100 / 125)", ja: "700 (サドル独立100/125)" }
      },
      {
        cat: "pvp",
        label: { es: "Daño PvP Arco Tek / Sniper / Escopeta", en: "PvP Tek Bow / Sniper / Shotgun", ja: "PvP Tek弓 / SR / SG" },
        before: { es: "1.0x / 1.50x / 1.50x", en: "1.0x / 1.50x / 1.50x", ja: "1.0x / 1.50x / 1.50x" },
        after: { es: "2.40x / 2.20x / 2.15x", en: "2.40x / 2.20x / 2.15x", ja: "2.40x / 2.20x / 2.15x" }
      },
      {
        cat: "qol",
        label: { es: "Habilidad de Fabricación (Crafting)", en: "Player Crafting Skill", ja: "クラフトスキル倍率" },
        before: { es: "2.0x (+20%/nvl)", en: "2.0x (+20%/lvl)", ja: "2.0倍 (+20%/Lv)" },
        after: { es: "6.0x (+60%/nvl)", en: "6.0x (+60%/lvl)", ja: "6.0倍 (+60%/Lv)" }
      },
      {
        cat: "economy",
        label: { es: "Cerveza PvP en /s 5 (C4)", en: "PvP Beer in /s 5 (C4)", ja: "PvPビール /s 5 (C4)" },
        before: { es: "15x por 3,000 pts", en: "15x for 3,000 pts", ja: "15個 / 3,000 pts" },
        after: { es: "20x por 1,500 pts", en: "20x for 1,500 pts", ja: "20個 / 1,500 pts" }
      },
      {
        cat: "economy",
        label: { es: "Categorías / Ítems por página", en: "Shop categories / items per page", ja: "ショップ分類 / 1頁品数" },
        before: { es: "8 categorías / 20 por pág.", en: "8 categories / 20 per page", ja: "8カテゴリ / 20品" },
        after: { es: "12 categorías / 10 por pág.", en: "12 categories / 10 per page", ja: "12カテゴリ / 10品" }
      }
    ],
    details: [
      {
        cat: "economy",
        title: {
          es: "Nuevas categorías de Planos (/s 9 a /s 12) y contenido completo de /k 5",
          en: "New Blueprint Categories (/s 9 to /s 12) & Full /k 5 Contents",
          ja: "新設計図カテゴリ(/s 9〜12)＆拠点キット(/k 5)全内容"
        },
        items: {
          es: [
            "/s 9 Planos Armas 300% (Dur. 500): Rifle Cuello Largo (120k), Escopeta (180k), Franco Fab. (200k), Asalto (150k), Arco Compuesto (165k), Lanzallamas (155k), Rifle Tek (260k), Arco Tek (240k), Espada Metal (110k), Ballesta (85k).",
            "/s 10 Planos Herramientas & Flak: Motosierra 300% (95k), Taladro 300% (95k), Pico/Hacha 300% (65k c/u), Látigo (60k) y 5 piezas Flak Arm. 600 / Dur. 900 (130k–140k c/u, subibles hasta 700 con crafting).",
            "/s 11 Planos Tanques: Golem, Carbonemys, Paracer Plat., Bronto Plat. y Diplodocus (Arm. 100 · 140k–220k) + Stego, Trike, Gasbags, Basilo y Tuso (Arm. 124 · 160k–200k).",
            "/s 12 Planos Combate (Arm. 124): Rex (180k), Therizino (185k), Giganoto (250k), Carcharo (260k), Yutyrannus (145k), Daeodon (135k), Rhino (170k), Thylacoleo (150k), Spino (165k), Megalosaurus (155k).",
            "Kit Base (/k 5 · cada 2h, máx. 2 usos): 1x Forja Industrial, 1x Fabricator, 1x Herrería, 1x Bóveda, 2x Camas, 1x Generador + Toma + 5 Cables, 200 Gasolina, 25 Cimientos + 25 Paredes + 25 Techos + Marco/Puerta Metal, 4 Torretas Heavy y 2,000 balas ARB."
          ],
          en: [
            "/s 9 Weapon BPs 300% (500 Dur): Longneck (120k), Pump Shotgun (180k), Fab Sniper (200k), Assault Rifle (150k), Compound Bow (165k), Flamethrower (155k), Tek Rifle (260k), Tek Bow (240k), Metal Sword (110k), Crossbow (85k).",
            "/s 10 Tools & Flak BPs: Chainsaw 300% (95k), Mining Drill 300% (95k), Metal Pick/Hatchet 300% (65k each), Whip (60k) & all 5 Flak pieces at 600 Armor / 900 Dur (130k–140k each, craftable up to 700).",
            "/s 11 Tank Saddle BPs: Rock Golem, Turtle, Paracer Plat, Bronto Plat & Diplo (100 Armor · 140k–220k) + Stego, Trike, Gasbags, Basilo & Tuso (124 Armor · 160k–200k).",
            "/s 12 Combat Saddle BPs (124 Armor): Rex (180k), Therizino (185k), Giga (250k), Carcha (260k), Yuty (145k), Daeodon (135k), Rhino (170k), Thylacoleo (150k), Spino (165k), Megalosaurus (155k).",
            "Base Kit (/k 5 · every 2h, max 2): 1x Ind. Forge, 1x Fabricator, 1x Smithy, 1x Vault, 2x Beds, 1x Generator + Outlet + 5 Cables, 200 Gas, 25 Metal Foundations/Walls/Ceilings + Doorframe/Door, 4 Heavy Turrets & 2,000 ARB."
          ],
          ja: [
            "/s 9 武器設計図300%：ライフル(120k)・ショットガン(180k)・スナイパー(200k)・アサルト(150k)・弓(165k)・火炎放射器(155k)・Tekライフル(260k)・Tek弓(240k)・剣(110k)・クロスボウ(85k)。",
            "/s 10 道具＆Flak設計図：チェーンソー(95k)・ドリル(95k)・ピッケル/斧(65k)・ムチ(60k)＋Flak5部位(防御600/耐久900・130k〜140k)。",
            "/s 11 タンクサドル設計図：ゴーレム・カメ・パラケラ・ブロント・ディプロ(防御100)＋ステゴ・トリケラ・ガスバッグ・バシロ・トゥソ(防御124)。",
            "/s 12 戦闘サドル設計図(防御124)：レックス・テリジノ・ギガ・カルカロ・ユウティ・ダエオドン・サイ・ティラコレオ・スピノ・メガロ。",
            "拠点キット(/k 5・2時間毎最大2)：工業炉・旋盤・作業台・金庫・ベッド2・発電機一式・ガソリン200・金属土台/壁/天井各25・ドア一式・ヘビータレット4基＆AR弾2,000。"
          ]
        }
      }
    ]
  },
  {
    id: "v2.4.1",
    version: "v2.4.1",
    date: "2026-12-07",
    latest: false,
    audio: "",
    badge: {
      es: "VALHALLA, TIENDA Y FIXES",
      en: "VALHALLA, SHOP & FIXES",
      ja: "ヴァルハラ・ショップ修正"
    },
    title: {
      es: "Valhalla 17 Especies + Hombro, Fix Kit/Guardián, Tienda Limpia y Nanny 100%",
      en: "Valhalla 17 Species + Shoulder Pets, Kit/Guardian Fixes, Clean Shop & 100% Nanny",
      ja: "ヴァルハラ17種＋肩乗り許可・キット＆ボス修正・ショップ整理・ナニー100%"
    },
    tldr: {
      es: [
        "Valhalla fija su lista oficial en 17 especies + todos los dinos de hombro y expulsa Armadura Tek sin pérdidas.",
        "Guardián vuelve caminando sin trabarse, /vb sirve desde cualquier lugar y el Auto-Kit ya no hace spam.",
        "Tienda depurada a 59 artículos con etiqueta [VALHALLA] y Roll Rat eliminado de Ragnarok.",
        "Nanny revisa cada 10s (4000u) y garantiza 100% de impronta al llegar al 80% de maduración."
      ],
      en: [
        "Valhalla locks its official roster to 17 species + all shoulder pets, with strict No-Tek dome enforcement.",
        "Guardian walks back without sticking, /vb works from anywhere, and Auto-Kit dismount spam is fixed.",
        "Shop trimmed to 59 [VALHALLA]-tagged items and Roll Rat removed from Ragnarok spawns.",
        "Nanny now ticks every 10s (4000u) and guarantees 100% imprint by 80% maturation."
      ],
      ja: [
        "ヴァルハラ公式参戦を17種＋全肩乗りペットへ確定し、TEK防具を損失なしでドーム外へ排除。",
        "ボスは自然に中央へ帰還、/vbはどこでも使用可能に、騎乗解除時のキット重複バグを解消。",
        "ショップを[VALHALLA]表記付き59品目へ整理し、ロールラットをマップから完全削除。",
        "自動刷り込みを10秒間隔・半径4000uへ強化し、成長80%時点で確実に100%到達。"
      ]
    },
    changes: [
      {
        type: "adjust",
        cat: "events",
        text: {
          es: "Roster oficial Valhalla: 17 especies (Carcha con daño reducido en PvP y 100% DPS al Guardián + todos los Wyverns) y todos los dinos de hombro.",
          en: "Official Valhalla roster: 17 species (Carcha reduced PvP damage, 100% Guardian DPS + all Wyverns) plus all shoulder pets.",
          ja: "ヴァルハラ公式17種（カルカロはPvP軽減・ボス100%、全ワイバーン含む）＋全肩乗りペット許可。"
        }
      },
      {
        type: "fix",
        cat: "events",
        text: {
          es: "No-Tek real (expulsa fuera del domo sin perder equipo), Guardián camina al centro sin rebotar y /vb funciona desde cualquier lugar.",
          en: "Strict No-Tek push (zero item loss), walk-back Guardian leash without bounce loops, and /vb usable from anywhere.",
          ja: "TEK防具の損失なし排除、ボスの自然な中央帰還、場所を問わない /vb 返却に対応。"
        },
        cmd: "/vb"
      },
      {
        type: "fix",
        cat: "events",
        text: {
          es: "Auto-Kit detecta tu posición montado para evitar spam al desmontar y entrega 1 set Flak + armas y consumibles cada 3 min.",
          en: "Auto-Kit tracks mounted world position to stop dismount spam and delivers 1 Flak set + gear every 3 min.",
          ja: "自動キットの騎乗中座標判定を修正して重複配布を解消（3分ごとにFlak 1セット＋主要装備）。"
        }
      },
      {
        type: "improve",
        cat: "economy",
        text: {
          es: "Tienda limpia de 59 artículos: base (/s 1), [VALHALLA] (/s 2–4) y Elite/GOD; Roll Rat eliminado de los spawns de Ragnarok.",
          en: "Clean 59-item shop: base (/s 1), [VALHALLA] (/s 2–4) & Elite/GOD; Roll Rat completely removed from Ragnarok.",
          ja: "ショップを拠点(/s 1)・[VALHALLA](/s 2〜4)・エリート/GODの59品目へ整理。ロールラット完全削除。"
        },
        cmd: "/s 1"
      },
      {
        type: "fix",
        cat: "qol",
        text: {
          es: "Auto-Impronta 100% garantizada: corregida la detección en cestas de Maewing y estado eléctrico (bIsPowered) de Comederos Tek.",
          en: "Guaranteed 100% Auto-Imprint: fixed Maewing basket baby detection and Tek Trough power state (bIsPowered).",
          ja: "メイウィング籠内の座標判定とTek餌箱の通電判定(bIsPowered)を修正し自動刷り込み100%を保証。"
        }
      }
    ],
    comparison: [
      {
        cat: "qol",
        label: { es: "Revisión / Radio Nanny", en: "Nanny Tick / Radius", ja: "ナニー間隔・半径" },
        before: { es: "30s / 3000u", en: "30s / 3000u", ja: "30秒 / 3000u" },
        after: { es: "10s / 4000u", en: "10s / 4000u", ja: "10秒 / 4000u" }
      },
      {
        cat: "qol",
        label: { es: "Meta 100% Auto-Impronta", en: "100% Imprint Target", ja: "自動刷り込み100%到達" },
        before: { es: "Antes de adulta", en: "Before adulthood", ja: "成体直前" },
        after: { es: "Al 80% de maduración", en: "At 80% maturation", ja: "成長80%時点" }
      },
      {
        cat: "events",
        label: { es: "Auto-Kit Valhalla", en: "Valhalla Auto-Kit", ja: "ヴァルハラ自動キット" },
        before: { es: "Cada 2 min", en: "Every 2 min", ja: "2分毎" },
        after: { es: "1 set cada 3 min (sin spam)", en: "1 set every 3 min (no spam)", ja: "1セット / 3分毎（重複修正）" }
      },
      {
        cat: "economy",
        label: { es: "Spawns de Roll Rat", en: "Roll Rat Spawns", ja: "ロールラット湧き" },
        before: { es: "Cañón Central", en: "Central Canyon", ja: "中央渓谷" },
        after: { es: "Eliminado del mapa", en: "Removed from map", ja: "マップから完全削除" }
      }
    ],
    details: [
      {
        cat: "events",
        title: {
          es: "Lista oficial de 17 especies permitidas en Valhalla + Dinos de hombro",
          en: "Official 17-Species Valhalla Whitelist + Shoulder Pets",
          ja: "ヴァルハラ公式ホワイトリスト17種＋肩乗りペット"
        },
        items: {
          es: [
            "17 especies: Beelzebufo, Bloodstalker, Kaprosuchus, Deinonychus, Dinopithecus, Ferox, Daeodon, Andrewsarchus, Megalosaurus, Woolly Rhino (sin nerf), Therizinosaur, Yutyrannus, Reaper King, Rex, Spinosaurus, Carcharodontosaurus (daño PvP reducido, 100% DPS al Guardián) y todos los Wyverns (Fire, Lightning, Poison, Ice, Crystal y Voidwyrm).",
            "Dinos de hombro permitidos: Fjordhawk, Sinomacrops, Otter, mascotas luminosas y todos los demás."
          ],
          en: [
            "17 species: Beelzebufo, Bloodstalker, Kaprosuchus, Deinonychus, Dinopithecus, Ferox, Daeodon, Andrewsarchus, Megalosaurus, Woolly Rhino (un-nerfed), Therizinosaur, Yutyrannus, Reaper King, Rex, Spinosaurus, Carcharodontosaurus (reduced PvP damage, 100% Guardian DPS), and all Wyverns (Fire, Lightning, Poison, Ice, Crystal, Voidwyrm).",
            "Allowed shoulder pets: Fjordhawk, Sinomacrops, Otter, light pets, and all others."
          ],
          ja: [
            "公式17種：ベールゼブフォ、ブラッドストーカー、カプロスクス、デイノニクス、ディノピテクス、フェロクス、ダエオドン、アンドリューサルクス、メガロサウルス、ケブカサイ、テリジノ、ユウティラヌス、リーパーキング、レックス、スピノ、カルカロ（PvP軽減・ボス100%）、全ワイバーン。",
            "全肩乗りペット許可：フィヨルドホーク、シノマクロプス、カワウソ、光源ペット等。"
          ]
        }
      }
    ]
  },
  {
    id: "v2.4",
    version: "v2.4",
    date: "2026-12-06",
    latest: false,
    audio: "",
    badge: {
      es: "CRIANZA, TIENDA Y PVE",
      en: "BREEDING, SHOP & PVE",
      ja: "育成・ショップ・PvE刷新"
    },
    title: {
      es: "Nanny Vanilla, Tienda en 8 Páginas, Alphas 5k–10k pts y Server FPS",
      en: "Vanilla Nanny, 8-Page Shop, 5k–10k Alpha Bounties & Server FPS",
      ja: "バニラナニー・全8頁ショップ・アルファ報酬5k〜10k＆サーバーFPS改善"
    },
    tldr: {
      es: [
        "Nanny Vanilla sin mods: auto-impronta progresiva con Maewing o Comedero Tek encendido (Steam y Epic).",
        "Caricia calibrada a 7m 12s (1 caricia = 100%) para Carbonemys y crías rápidas.",
        "Tienda en 8 páginas (/s 1–8) con 40 dinos Valhalla Nvl 420 reproducibles y Alphas pagando 5k–10k pts.",
        "Hotfix de crash en proyectiles HitReg, caché ligera cada 2s (fin lag 300ms) y domos a ras de suelo."
      ],
      en: [
        "Zero-mod Vanilla Nanny: progressive auto-imprint via Maewing or powered Tek Trough (Steam & Epic).",
        "Cuddle interval tuned to 7m 12s (1 cuddle = 100%) for Carbonemys and fast breeders.",
        "8-page shop (/s 1–8) with 40 breedable Lvl 420 Valhalla dinos and 5k–10k pts on every Alpha kill.",
        "HitReg projectile crash fixed, 2s lightweight cache ends 300ms lag feel, and event domes snap to terrain."
      ],
      ja: [
        "MOD不要のバニラナニー導入：メイウィング／稼働中Tek餌箱で自動刷り込み（Steam/Epic対応）。",
        "ケア間隔を7分12秒（1回100%）に調整しカルボネミス等の高速成長恐竜に対応。",
        "全8頁ショップ(/s 1〜8)へ刷新、ヴァルハラ40種Lv420繁殖可＆全アルファ討伐5k〜10k pt。",
        "弾丸クラッシュ修正、2秒キャッシュでラグ解消、イベントドームを地表へ正確接地。"
      ]
    },
    changes: [
      {
        type: "new",
        cat: "qol",
        text: {
          es: "Nanny Vanilla (Steam/Epic): crías a 3000u de un Maewing adulto o Comedero Tek encendido reciben auto-impronta cada 30s.",
          en: "Vanilla Nanny (Steam/Epic): tribe babies within 3000u of an adult Maewing or powered Tek Trough auto-imprint every 30s.",
          ja: "バニラナニー：成体メイウィング／稼働中Tek餌箱から3000u以内の赤ちゃんへ30秒毎に自動刷り込み。"
        }
      },
      {
        type: "fix",
        cat: "qol",
        text: {
          es: "Intervalo de caricia reducido a 7m 12s (0.015) para asegurar 100% en Carbonemys (21m 22s) y crías rápidas.",
          en: "Cuddle interval lowered to 7m 12s (0.015) so Carbonemys (21m 22s) and fast babies easily hit 100%.",
          ja: "ケア間隔を7分12秒(0.015)へ短縮し、カルボネミス(21分22秒)等でも確実に100%到達。"
        }
      },
      {
        type: "improve",
        cat: "economy",
        text: {
          es: "Tienda en 8 páginas limpias (/s 1 a /s 8) con cambio instantáneo + 40 dinos Valhalla Nvl 420 reproducibles con montura (10k–20k pts).",
          en: "Clean 8-page shop (/s 1–8) with instant screen swap + 40 breedable Lvl 420 Valhalla dinos with saddles (10k–20k pts).",
          ja: "画面即時切替の全8頁ショップ(/s 1〜8)刷新＋ヴァルハラ地上40種をLv420繁殖可・サドル付で追加。"
        },
        cmd: "/s 1"
      },
      {
        type: "improve",
        cat: "economy",
        text: {
          es: "Todos los Alphas pagan 5,000–10,000 pts; /v reemplaza Huevos Dorados por Corazón de Giga (4,500), Cuerno Deathworm (1,500) y 10x Leche (5,000).",
          en: "Every Alpha pays 5,000–10,000 pts; /v replaces Golden Eggs with Giga Heart (4,500), Deathworm Horn (1,500) & 10x Milk (5,000).",
          ja: "全アルファ撃破5,000〜10,000pt。/vは金の卵廃止→ギガ心臓4,500・ワーム角1,500・ミルク10個5,000pt。"
        },
        cmd: "/v"
      },
      {
        type: "adjust",
        cat: "qol",
        text: {
          es: "Spawns balanceados: Gigas y Carchas capados a 4–6, más Fjordhawks (Highlands/Montañas/Centro) y más Deathworms en dunas.",
          en: "Balanced spawns: Gigas & Carchas capped at 4–6, expanded Fjordhawks (Highlands/Mountains/Center), boosted desert Deathworms.",
          ja: "ギガ＆カルカロ上限4〜6体、フィヨルドホーク生息域拡大、砂漠デスワーム出現率強化。"
        }
      },
      {
        type: "fix",
        cat: "qol",
        text: {
          es: "Hotfix de crash en proyectiles HitReg, caché ligera cada 2s (fin lag 300ms/timeouts) y domos de eventos a ras de suelo.",
          en: "HitReg projectile crash fixed, 2s nearby cache (ends 300ms lag/timeouts), and ground-snapped World Event domes.",
          ja: "HitReg弾丸クラッシュ修正、2秒近距離キャッシュで遅延＆切断解消、イベントドーム接地修正。"
        }
      }
    ],
    comparison: [
      {
        cat: "qol",
        label: { es: "BabyCuddleIntervalMultiplier", en: "BabyCuddleIntervalMultiplier", ja: "ケア間隔倍率" },
        before: { es: "0.045", en: "0.045", ja: "0.045" },
        after: { es: "0.015 (7m 12s)", en: "0.015 (7m 12s)", ja: "0.015 (7分12秒)" }
      },
      {
        cat: "economy",
        label: { es: "Páginas de tienda", en: "Shop pages", ja: "ショップ頁数" },
        before: { es: "4 páginas (/s 1..4)", en: "4 pages (/s 1..4)", ja: "4ページ (/s 1〜4)" },
        after: { es: "8 páginas (/s 1..8)", en: "8 pages (/s 1..8)", ja: "8ページ (/s 1〜8)" }
      },
      {
        cat: "qol",
        label: { es: "Escaneo de dinos (FPS)", en: "Dino scan (FPS)", ja: "恐竜スキャン負荷" },
        before: { es: "Mapa completo continuo", en: "Continuous full-map", ja: "常時全マップ走査" },
        after: { es: "Caché ligera c/2s", en: "Lightweight 2s cache", ja: "2秒毎近距離キャッシュ" }
      },
      {
        cat: "qol",
        label: { es: "Gigas y Carchas salvajes", en: "Wild Gigas & Carchas", ja: "野生ギガ＆カルカロ" },
        before: { es: "Sin tope fijo", en: "Uncapped", ja: "上限なし" },
        after: { es: "Máx. 4–6 en mapa", en: "4–6 max on map", ja: "マップ上限4〜6体" }
      }
    ],
    details: [
      {
        cat: "economy",
        title: {
          es: "Distribución de las 8 páginas de la tienda y lista de Alphas",
          en: "8-Page Shop Breakdown & Alpha Bounty Roster",
          ja: "全8ページ構成＆アルファ報酬対象リスト"
        },
        items: {
          es: [
            "Páginas: /s 1 Dinos de Base (incluye Oviraptor, Achatina y Escarabajo Pelotero Nvl 150), /s 2 Valhalla Ágiles (420), /s 3 Valhalla Pesados (420), /s 4 Elite 450 & Titanes GOD, /s 5 Combate PvP y Brebajes, /s 6 Tek, Cryopods y Materiales DLC, /s 7 Tameo y Crianza, /s 8 Monturas DLC.",
            "Maewing tienda (E2) sigue castrado como nodriza; el Maewing reproducible sale del Evento Dino Elite.",
            "Alphas (5k–10k pts): Raptor, Carno, Megalodon, Leedsichthys, Rex, Mosasaurus, Karkinos, Basilisco, Tusoteuthis, Fire Wyvern, Blood Crystal Wyvern y Deathworm (~60k pts/h farmeando dunas)."
          ],
          en: [
            "Pages: /s 1 Base Dinos (adds Oviraptor, Achatina & Dung Beetle Lvl 150), /s 2 Valhalla Agile (420), /s 3 Valhalla Heavy (420), /s 4 Elite 450 & GOD Titans, /s 5 PvP Combat & Brews, /s 6 Tek, Cryopods & DLC Materials, /s 7 Taming & Raising, /s 8 DLC Saddles.",
            "Shop Maewing (E2) remains neutered for nursing; breedable Maewings drop from the Elite Dino Event.",
            "Alphas (5k–10k pts): Raptor, Carno, Megalodon, Leedsichthys, Rex, Mosasaur, Karkinos, Basilisk, Tusoteuthis, Fire Wyvern, Blood Crystal Wyvern & Deathworm (~60k pts/hr in dunes)."
          ],
          ja: [
            "頁構成：/s 1 拠点恐竜（オヴィ・マイマイ・フンコロガシLv150追加）、/s 2 ヴァルハラ機動(420)、/s 3 重量(420)、/s 4 エリート450＆タイタン、/s 5 PvP戦闘、/s 6 Tek＆素材、/s 7 テイム＆育成、/s 8 DLCサドル。",
            "ショップ産メイウィング(E2)は去勢済み維持。繁殖用はエリート恐竜イベントで入手。",
            "対象アルファ(5k〜10k)：ラプトル・カルノ・メガロドン・リード・レックス・モサ・カルキノス・バジリスク・トゥソ・各種ワイバーン・デスワーム（砂漠で時給約6万pt）。"
          ]
        }
      }
    ]
  },
  {
    id: "v2.3",
    version: "v2.3",
    date: "2026-12-05",
    latest: false,
    audio: "",
    badge: {
      es: "BALANCE PVP GLOBAL",
      en: "GLOBAL PVP BALANCE",
      ja: "グローバルPvP調整"
    },
    title: {
      es: "Mega Parche PvP: Sin Cap Diario, HitReg, Coliseo 2v2, Eventos y Valhalla Terrestre",
      en: "Mega PvP Patch: No Daily Cap, HitReg, Colosseum 2v2, New Events & Ground Valhalla",
      ja: "大型PvPパッチ：ポイント上限撤廃・HitReg・コロシアム2v2・新イベント＆ヴァルハラ地上戦化"
    },
    tldr: {
      es: [
        "Eliminado el tope diario de puntos y estrenado Crossplay oficial Steam + Epic Games.",
        "Nuevo motor HitReg (220ms), menos recoil, mayor daño PvP en armas/cohetes y desgaste de armaduras.",
        "Nuevos eventos: Cajas Misteriosas (/cj), Reliquia Maldita, Zonas Calientes (/z) y Baja Directa PvP.",
        "Valhalla 100% terrestre con Establo de 7 slots (/vg, /vt, /vb), mega premios y Coliseo 2v2 (750 HP)."
      ],
      en: [
        "Daily points cap removed permanently + official Steam & Epic Games Crossplay launched.",
        "Server-side HitReg (220ms cap), lower weapon recoil, higher firearm/rocket PvP damage & armor wear.",
        "New event loop: Mystery Crates (/cj), Cursed Relic, Hot Zones (/z) & Direct PvP Kill payouts.",
        "Ground-only Valhalla with 7-slot Fast Stable (/vg, /vt, /vb), mega payouts & equal-stats 2v2 Colosseum."
      ],
      ja: [
        "1日のポイント上限を完全撤廃し、Steam + Epic Games 公式クロスプレイに対応。",
        "サーバー側HitReg(上限220ms)・反動軽減・銃器/ロケット対人火力＆防具削り強化を実装。",
        "新イベント刷新：ミステリークレート(/cj)・呪いの遺物・ホットゾーン(/z)・直接PvP報酬。",
        "ヴァルハラ地上戦化＋7枠厩舎(/vg・/vt・/vb)・超増額報酬、コロシアム2v2＆HP750統一。"
      ]
    },
    changes: [
      {
        type: "new",
        cat: "economy",
        text: {
          es: "Tope diario de puntos eliminado para siempre + Crossplay oficial Steam y Epic Games con todos los plugins.",
          en: "Daily points cap permanently removed + full Steam & Epic Games Crossplay via native EOS ID mapping.",
          ja: "1日のポイント獲得上限を完全撤廃＋EOS IDネイティブ対応によるSteam/Epicクロスプレイ実装。"
        },
        cmd: "/p"
      },
      {
        type: "new",
        cat: "pvp",
        text: {
          es: "Motor HitReg en ZRegulator (jugadores y dinos, tope 220ms, anti-wallhack LoS) y menos recoil/dispersión en 5 armas.",
          en: "Server-side HitReg engine (players & dinos, 220ms cap, anti-wallhack LoS) + reduced recoil/spread on 5 guns.",
          ja: "サーバー側ラグ補正HitReg（対人・対恐竜・最大220ms・壁抜き防止）＋主要5銃器の反動軽減。"
        }
      },
      {
        type: "adjust",
        cat: "pvp",
        text: {
          es: "Balance PvP: armas +50% daño, cohetes 2.50x a jugadores, desgaste armadura x2.65 por dinos y Shadowmane -35% daño PvP.",
          en: "PvP balance: firearms +50% dmg, rockets 2.50x vs players, 2.65x dino armor wear & Shadowmane -35% PvP dmg.",
          ja: "PvP調整：銃器+50%・ロケット対人2.50倍・恐竜の防具削り2.65倍・シャドウメインPvP-35%。"
        }
      },
      {
        type: "adjust",
        cat: "pvp",
        text: {
          es: "Raideos: /fill bloqueado 30m en raideo y 3m en PvP; stacks Metal/Tek a 25 (torretas/bóvedas a 5); buff demoledores a estructuras.",
          en: "Raids: /fill locked 30m under raid & 3m in PvP; Metal/Tek stacks to 25 (turrets/vaults 5); siege dinos buffed vs structures.",
          ja: "レイド：被弾時30分/PvP3分間 /fill ロック、金属/Tekスタック25(タレット等5)、攻城恐竜の対建築倍率強化。"
        }
      },
      {
        type: "new",
        cat: "events",
        text: {
          es: "Coliseo: Ranked 1v1 ELO (/ranked), nuevo modo 2v2 (/duelo 2v2), stats normalizados (750 HP), clima neutro y munición infinita.",
          en: "Colosseum: 1v1 ELO Ranked (/ranked), new 2v2 mode (/duel 2v2), 750 HP equal stats, neutral climate & infinite ammo.",
          ja: "コロシアム：ランク1v1(/ranked)・2v2新設・HP750統一・気候無効・無限弾薬＆武器破損防止。"
        },
        cmd: "/duelo 2v2"
      },
      {
        type: "new",
        cat: "events",
        text: {
          es: "Valhalla terrestre: sin Tek ni voladores, Establo Rápido 7 slots (/vg, /vt, /vb), kit Ascendant c/2m y mega premios.",
          en: "Ground Valhalla: no Tek/flyers, 7-slot Fast Stable (/vg, /vt, /vb), auto Ascendant kit every 2m & mega payouts.",
          ja: "ヴァルハラ地上戦化：TEK/飛行禁止・7枠高速厩舎(/vg・/vt・/vb)・2分毎装備支給＆超増額報酬。"
        },
        cmd: "/vt"
      },
      {
        type: "new",
        cat: "events",
        text: {
          es: "Ciclo de eventos: Cajas Misteriosas (/cj), Reliquia Maldita (30k pts), 3 Bóvedas (+10k), Zonas Calientes (/z) y Baja PvP (+1,500).",
          en: "Event overhaul: Mystery Crates (/cj), Cursed Relic (30k pts), 10k Vaults, Hot Zones (/z) & Direct PvP Kills (+1,500).",
          ja: "イベント刷新：ミステリークレート(/cj)・呪いの遺物(30k)・3大金庫(+10k)・ホットゾーン(/z)・直接キル(+1,500)。"
        },
        cmd: "/cj"
      },
      {
        type: "improve",
        cat: "qol",
        text: {
          es: "Comandos ultra-cortos (/m, /s, /b, /v, /a), Grifo Nvl 300 en /k 1, impronta 100% en 1 caricia y paleta /color 1:1.",
          en: "Minimalist commands (/m, /s, /b, /v, /a), Lvl 300 Griffin in /k 1, 1-cuddle 100% imprint & 1:1 /color palette.",
          ja: "短縮コマンド(/m・/s・/b・/v・/a)、/k 1へグリフィンLv300導入、1回ケア100%＆/color 1:1完全同期。"
        },
        cmd: "/m"
      }
    ],
    comparison: [
      {
        cat: "economy",
        label: { es: "Tope diario de puntos", en: "Daily points cap", ja: "1日のポイント上限" },
        before: { es: "150k / 300k pts", en: "150k / 300k pts", ja: "15万 / 30万 pt" },
        after: { es: "Eliminado (Sin límite)", en: "Removed (Unlimited)", ja: "完全撤廃（無制限）" }
      },
      {
        cat: "qol",
        label: { es: "Kit de Inicio (/k 1)", en: "Starter Kit (/k 1)", ja: "スターター(/k 1)" },
        before: { es: "Pteranodon", en: "Pteranodon", ja: "プテラノドン" },
        after: { es: "Grifo Nvl 300", en: "Lvl 300 Griffin", ja: "グリフィン Lv300" }
      },
      {
        cat: "pvp",
        label: { es: "Desgaste armadura (dinos PvP)", en: "PvP armor wear (dinos)", ja: "恐竜PvP防具消耗" },
        before: { es: "1.0x", en: "1.0x", ja: "1.0倍" },
        after: { es: "2.65x", en: "2.65x", ja: "2.65倍" }
      },
      {
        cat: "pvp",
        label: { es: "Armas / Cohetes (PvP)", en: "Firearms / Rockets (PvP)", ja: "銃器 / ロケット対人" },
        before: { es: "1.0x", en: "1.0x", ja: "1.0倍" },
        after: { es: "+50% / 2.50x", en: "+50% / 2.50x", ja: "+50% / 2.50倍" }
      },
      {
        cat: "pvp",
        label: { es: "Arthropleura vs estructuras", en: "Arthropleura vs structures", ja: "アースロ対建築" },
        before: { es: "-50% (nerf)", en: "-50% (nerf)", ja: "-50%（弱体化）" },
        after: { es: "1.65x", en: "1.65x", ja: "1.65倍" }
      },
      {
        cat: "pvp",
        label: { es: "Daño PvP Shadowmane", en: "Shadowmane PvP damage", ja: "シャドウメインPvP火力" },
        before: { es: "100%", en: "100%", ja: "100%" },
        after: { es: "-35%", en: "-35%", ja: "-35%" }
      },
      {
        cat: "economy",
        label: { es: "Puntos pasivos (c/15 min)", en: "Passive points (15m)", ja: "時間報酬(15分毎)" },
        before: { es: "100–300 pts", en: "100–300 pts", ja: "100〜300 pt" },
        after: { es: "350–600 pts", en: "350–600 pts", ja: "350〜600 pt" }
      }
    ],
    details: [
      {
        cat: "events",
        title: {
          es: "Valhalla: Premios, Kit Ascendant, 39 Dinos Rebalanceados y 42 Permitidos",
          en: "Valhalla: Mega Payouts, Ascendant Kit, 39 Rebalanced & 42 Allowed Dinos",
          ja: "ヴァルハラ詳細：報酬・自動キット・39種強化＆42種ホワイトリスト"
        },
        items: {
          es: [
            "Premios Valhalla: 15k/30k/45k pts por Kill PvP (Fases 1/2/4) + bono 8% riqueza rival (hasta +25k sin restarle nada), +15k Shutdown (GPS en racha 3+), 2.5k–5k pts/min por combate activo (90s), 4k/Altar c/30s, 50k Guardián, Podio 120k/75k/50k y 2 Cajas Legendarias + 1 Épica a todos los activos.",
            "Kit Ascendant fijo: 2 sets Flak (260 arm / 420 dur), Arco Compuesto 245%, Franco 235%, Escopeta 230%, Rifle Tek 220% + 5 Elem, Arpón + 6 Redes, munición, 30 Med Brews, 15 Energy, 5 Cervezas y sopas PvP.",
            "39 dinos clásicos/DLC rebalanceados en PvP (tope 65% HP Woolly Rhino, buff Thorny Dragon) + spawns DLC en Ragnarok (Ferox Nieve, Velonasaur Dunas, Dinopithecus Secuoyas, Andrewsarchus/Ravager Montañas, Bloodstalker/Karkinos Pantano, Roll Rat Cañón).",
            "Lista 42 dinos v2.3: Movilidad (Kaprosuchus, Thylacoleo, Megaloceros, Terror Bird, Raptor, Sabertooth, Procoptodon, Gallimimus, Deinonychus, Ravager, Bloodstalker, Iguanodon, Microraptor), Artillería (Chalicotherium, Arthropluera, Basilisk, Thorny Dragon, Beelzebufo, Velonasaur, Dinopithecus, Equus, Megalania), Luchadores (Yutyrannus, Allosaurus, Megalosaurus, Therizino, Woolly Rhino, Dire Bear, Carno, Baryonyx, Spino, Direwolf, Ferox, Andrewsarchus, Roll Rat, Karkinos, Mantis, Purlovia, Sarco) y Apoyo (Rex, Daeodon, Megatherium)."
          ],
          en: [
            "Valhalla payouts: 15k/30k/45k per PvP Kill (Phases 1/2/4) + 8% rival wealth bonus (up to +25k, no loss to victim), +15k Shutdown (GPS at 3+ streak), 2.5k–5k/min active combat (90s), 4k/Altar/30s, 50k Guardian, 120k/75k/50k Podium & 2 Legendary + 1 Epic Crates to all active participants.",
            "Fixed Ascendant Kit: 2 Flak sets (260 armor / 420 dur), 245% Compound Bow, 235% Fab Sniper, 230% Pump, 220% Tek Rifle + 5 Elem, Harpoon + 6 Nets, ammo, 30 Med Brews, 15 Energy, 5 Beer & PvP soups.",
            "39 classic & DLC dinos rebalanced for PvP (65% HP Woolly Rhino cap, Thorny Dragon buff) + Ragnarok DLC spawns (Ferox Snow, Velonasaur Dunes, Dinopithecus Redwoods, Andrewsarchus/Ravager Mountains, Bloodstalker/Karkinos Swamp, Roll Rat Canyon).",
            "42-dino v2.3 whitelist across Mobility (13), Artillery/Venom (9), Commanders/Brawlers (17) & Classic Support (Rex, Daeodon, Megatherium)."
          ],
          ja: [
            "報酬：PvPキル15k/30k/45k＋相手資産8%ボーナス(最大+25k・相手減少なし)、連勝阻止+15k、戦闘参加2.5k〜5k/分、祭壇4k/30秒、ボス50k、表彰台120k/75k/50k、参加者全員へレジェンダリー2箱＋エピック1箱。",
            "固定アセンダント装備：Flak2セット(防260/耐420)、弓245%、スナイパー235%、ショットガン230%、Tekライフル220%+エレメント5、ハープーン+ネット6、回復＆スープ全種。",
            "クラシック＆DLC恐竜39種個別強化（サイ1撃65%上限）＋ラグナロク各エリアへDLC恐竜野生湧き追加＆ヴァルハラ許可42種公開。"
          ]
        }
      },
      {
        cat: "pvp",
        title: {
          es: "Coliseo, Demoledores, Economía y Nuevos Eventos",
          en: "Colosseum, Siege Multipliers, Economy & New Events",
          ja: "コロシアム・攻城倍率・経済＆新イベント詳細"
        },
        items: {
          es: [
            "Coliseo: 750 HP, 300 Estamina, 130% Vel/Melee, 40 Fortaleza, 1,000 Peso, 200 Torpor; tope ataque cargado dino (28% vs dinos / 35% vs jugadores); Cámara Primitiva en gradas; monturas Deinonychus y Ravager corregidas.",
            "Demoledores vs estructuras enemigas: Mek 1.85x, Arthropleura 1.65x, Magmasaur 1.50x, Exo-Mek 1.50x, Golem de Roca 1.40x. Combustible vuelve a 1.0x vanilla.",
            "Economía y Tienda: sin materiales M4–M10 ni Nevera Cryo; Polímero Duro R8 3,000 pts/200; Artefactos 3k–5k; kits /kit 1–4 recargan c/20m (máx 2); Maewing Nvl 150 (D19) 15k; nivel base máx. 130 + todos los engramas Tek/DLC; Dino Wipe c/4h; Subastas solo Admin (/pujar).",
            "Eventos: eliminados Miniboss/KOTH/Racha; Reliquia Maldita (10m sin TP, GPS c/30s, 30k + 2 Leg + 2 Ép + 150 Elem); 10 Dinos Élite tameables (Giga, Carcha, Shadowmane, Managarmr, Snow Owl, Stego, Maewing, Velonasaur, Thyla, Rex); anti-congelamiento al spawnear."
          ],
          en: [
            "Colosseum: 750 HP, 300 Stamina, 130% Speed/Melee, 40 Fortitude, 1,000 Weight, 200 Torpor; charged dino cap (28% vs dinos / 35% vs players); Primitive Camera in stands; Deinonychus/Ravager saddles fixed.",
            "Siege vs enemy structures: Mek 1.85x, Arthropleura 1.65x, Magmasaur 1.50x, Exo-Mek 1.50x, Rock Elemental 1.40x. Fuel restored to 1.0x vanilla.",
            "Economy & Shop: removed M4–M10 materials & Cryofridge; Hard Polymer R8 3,000/200; Artifacts 3k–5k; /kit 1–4 recharge every 20m (max 2); Maewing 150 (D19) 15k; base level cap 130 + all Tek/DLC engrams; 4h auto Dino Wipe; Admin-only auctions (/bid).",
            "Events: removed Mini-Boss/KOTH/Streaks; Cursed Relic (10m no TP, 30s GPS, 30k + 2 Leg + 2 Epic + 150 Elem); 10 breedable Elite Dinos; anti-freeze event spawn optimization."
          ],
          ja: [
            "コロシアム：HP750・スタミナ300・速度/近接130%・忍耐40・重量1000・気絶200、恐竜チャージ上限(対恐竜28%/対人35%)、観戦カメラ変更、サドル修正。",
            "対敵建築倍率：MEK 1.85x・アースロ1.65x・マグマ1.50x・エクソMEK 1.50x・ゴーレム1.40x。燃料消費1.0倍。",
            "経済：基本素材M4〜M10・低温冷蔵庫を除外、ポリマー200個3,000pt、アーティファクト3k〜5k、キット20分自動チャージ(最大2)、キャラ上限Lv130＋全エングラム解放、4時間自動ワイプ、管理者限定オークション(/bid)。",
            "新イベント：旧イベント廃止、呪いの遺物(10分生存で30k+箱4+エレ150)、エリート恐竜10種厳選、湧きフリーズ対策。"
          ]
        }
      }
    ]
  },
  {
    id: "v2.2",
    version: "v2.2",
    date: "2026-12-05",
    latest: false,
    audio: "",
    badge: {
      es: "COLISEO Y UX",
      en: "COLOSSEUM & UX",
      ja: "コロシアム＆新UX"
    },
    title: {
      es: "Coliseo 7 Modos, Comandos Sin Memorizar (/yes y /no) y Racha 7+",
      en: "7-Mode Colosseum, No-Memorization UX (/yes & /no) & Day 7+ Streak",
      ja: "コロシアム全7モード・/yes /no 新操作＆継続デイリーボーナス"
    },
    tldr: {
      es: [
        "Estreno del Coliseo 100% vanilla con 7 modalidades, equipos con nombre y apuestas de hasta 10k pts.",
        "Inventario 100% protegido, sin bolsas al morir y duelos permitidos entre miembros de la misma tribu.",
        "Sistema universal /yes y /no, asistentes /1–/9 y solo 4 comandos maestros (/yo, /kit, /shop, /arena).",
        "Racha diaria automática que ya no se reinicia al Día 7 + blindaje total en Z-Market."
      ],
      en: [
        "100% vanilla Colosseum launches with 7 modes, named teams & point betting (10k cap).",
        "100% safe inventory, zero loot bags dropped, and same-tribe duels supported.",
        "Universal /yes & /no prompts, /1–/9 wizards & just 4 master commands (/me, /kit, /shop, /arena).",
        "Auto-claimed Daily Streak never resets at Day 7 + full Z-Market Safe Zone protection fixes."
      ],
      ja: [
        "100%バニラ公式コロシアム全7モード・カスタムチーム・最大1万pt賭け機能を実装。",
        "所持品完全保護・バッグ非ドロップ・同トライブ内対戦に対応。",
        "共通 /yes・/no 確認、番号メニュー(/1〜/9)、基本4コマンド(/me・/kit・/shop・/arena)へ刷新。",
        "7日目以降も最大報酬が維持される自動デイリー＆Z-Market安全地帯の不具合を修正。"
      ]
    },
    changes: [
      {
        type: "new",
        cat: "events",
        text: {
          es: "Coliseo con 7 modos: 1v1/3v3 Armas, Dinos Azul vs Verde, FFA Armas, Bola Royale y Solo Garrote (sin afectar ELO en FFA).",
          en: "7 Colosseum modes: 1v1/3v3 Weapons, Blue vs Green Dinos, FFA Weapons, Bola Royale & Club KO (FFA unranked).",
          ja: "コロシアム7モード：1v1/3v3武器、青vs緑恐竜、FFA武器、ボーラ戦、こん棒気絶戦（FFAはランク外）。"
        },
        cmd: "/duelo"
      },
      {
        type: "new",
        cat: "events",
        text: {
          es: "Inventario guardado al 100% (incluso al desconectar), equipos con nombre (/equipo) y apuestas de hasta 10,000 pts con anti-amaño.",
          en: "100% saved inventory (even on disconnect), named teams (/team) & spectator bets up to 10,000 pts with anti-fixing.",
          ja: "所持品完全保存（切断時復旧）、オリジナルチーム(/team)、不正防止付き最大10,000pt賭け機能。"
        },
        cmd: "/apostar"
      },
      {
        type: "new",
        cat: "qol",
        text: {
          es: "Asistentes paso a paso (/1–/9), respuestas universales /yes y /no en Z-Market y 4 comandos maestros (/yo, /kit, /shop, /arena).",
          en: "Step-by-step /1–/9 wizards, universal /yes & /no auto-prompts in Z-Market & 4 master commands (/me, /kit, /shop, /arena).",
          ja: "番号案内メニュー(/1〜/9)、Z-Market自動検知(/yes・/no)、基本4コマンド(/me・/kit・/shop・/arena)導入。"
        },
        cmd: "/yes"
      },
      {
        type: "improve",
        cat: "qol",
        text: {
          es: "Racha diaria automática al conectar y acumulable (Día 8, 9, 10... mantiene premio máximo sin reiniciarse).",
          en: "Daily Streak auto-credits on login and keeps climbing past Day 7 at max payout without resetting.",
          ja: "ログイン時自動付与＆7日目到達後もリセットされず最大報酬を維持して継続。"
        },
        cmd: "/yo"
      },
      {
        type: "adjust",
        cat: "events",
        text: {
          es: "Valhalla restringe dinos Apex gigantes (Peso <= 550) y añade guías automáticas claras al iniciar cada fase.",
          en: "Valhalla restricts giant Apex dinos (Drag Weight <= 550) and adds live phase briefings.",
          ja: "ヴァルハラで大型Apex恐竜を制限（重量550以下）し、各フェーズ開始時にルール案内を追加。"
        },
        cmd: "/valhalla"
      },
      {
        type: "fix",
        cat: "pvp",
        text: {
          es: "Blindaje Z-Market: corregido el golpe cargado Tek contra jinetes y el fallo de PvP al sentarse en sillas/bancos.",
          en: "Z-Market SafeZone fix: Tek charged punch vs mounted players and chair/bench PvP bypass patched.",
          ja: "Z-Market修正：騎乗者へのTekチャージパンチ貫通と椅子着席時のPvP化バグを解消。"
        }
      }
    ],
    comparison: [
      {
        cat: "qol",
        label: { es: "Racha diaria (Día 7+)", en: "Daily Streak (Day 7+)", ja: "デイリー継続(7日目〜)" },
        before: { es: "Volvía al Día 1", en: "Reset to Day 1", ja: "1日目へリセット" },
        after: { es: "Sigue en premio máx.", en: "Stays at max payout", ja: "最大報酬を維持" }
      },
      {
        cat: "qol",
        label: { es: "Reclamo de racha", en: "Streak claim", ja: "デイリー受取" },
        before: { es: "Manual (/daily)", en: "Manual (/daily)", ja: "手動 (/daily)" },
        after: { es: "Automático al entrar", en: "Auto on login", ja: "ログイン時自動" }
      },
      {
        cat: "events",
        label: { es: "Dinos en Valhalla", en: "Valhalla dinos", ja: "ヴァルハラ恐竜" },
        before: { es: "Permitía Apex gigantes", en: "Giant Apex allowed", ja: "大型Apex可" },
        after: { es: "Peso <= 550", en: "Drag Weight <= 550", ja: "重量550以下" }
      },
      {
        cat: "events",
        label: { es: "Espera apuestas 1v1/3v3", en: "1v1/3v3 bet wait", ja: "満員時の賭け待機" },
        before: { es: "3 min", en: "3 min", ja: "3分" },
        after: { es: "60s al llenarse", en: "60s when full", ja: "満員時60秒へ短縮" }
      }
    ],
    details: [
      {
        cat: "qol",
        title: {
          es: "Equipamiento de Coliseo, Dinos 3v3 y nuevos hubs/alias",
          en: "Colosseum Loadouts, 3v3 Dinos & New Hubs/Aliases",
          ja: "コロシアム装備・3v3恐竜＆統合コマンド一覧"
        },
        items: {
          es: [
            "Armas Coliseo: Flak Azul vs Verde + presets rotativos 125%–140% (Escopeta, Franco, Longneck, Asalto, Arco Compuesto, Espada/Pica, Látigo, Arpón cargado con Red y cantimplora) colocados en teclas 1–0.",
            "Dinos 3v3: 1 pesado espejo (Therizino, Dire Bear, Allosaurus, Woolly Rhino o Carno) + 2 ágiles (Thyla, Raptor, Sabertooth, Terror Bird, Direwolf, Deinonychus o Ravager) con Ring-Out suave de 3s en escaleras.",
            "Nuevos hubs y alias: /base (fill, torretas, off, on, balas, dinos, spy), /arena (duelo, equipo, apostar, top, cola), /dem con /yes, /retar, y atajos /topcol, /toparena, /salirq, /alerta, /maxlvl."
          ],
          en: [
            "Colosseum Weapons: Blue vs Green Flak + rotating 125%–140% presets (Pump, Fab Sniper, Longneck, Assault, Compound Bow, Sword/Pike, Whip, pre-loaded Net Harpoon & Canteen) auto-slotted on keys 1–0.",
            "3v3 Dinos: 1 mirrored heavy (Therizino, Dire Bear, Allo, Woolly Rhino, Carno) + 2 agile (Thyla, Raptor, Saber, Terror Bird, Direwolf, Deinonychus, Ravager) with 3s stair Ring-Out.",
            "Hubs & aliases: /base (fill, turrets, off, on, arb, dinos, spy), /arena (duel, team, bet, top, queue), /dem with /yes, /challenge, and short aliases /toparena, /leaveq, /alert, /maxlvl."
          ],
          ja: [
            "武器戦：青・緑Flak＋125〜140%調整武器＆ネット装填ハープーンをホットバー1〜0へ自動配置。",
            "3v3恐竜：大型1＋機動2を青緑で生成、階段3秒リングアウト制。",
            "統合ハブ：/base・/arena・/dem(/yes対応)・/challenge、短縮版(/toparena・/leaveq・/alert・/maxlvl)。"
          ]
        }
      }
    ]
  },
  {
    id: "v2.1.1",
    version: "v2.1.1",
    date: "2026-12-03",
    latest: false,
    audio: "",
    badge: {
      es: "BALANCE RAPIDO",
      en: "HOTFIX BALANCE",
      ja: "バランス調整"
    },
    title: {
      es: "Ajuste al Tope Diario de /sell para Tribus (150k/día por jugador)",
      en: "Daily /sell Cap Buff for Tribes (150k/day per player)",
      ja: "トライブ向け /sell 日次上限の引き上げ（1人15万pts/日）"
    },
    tldr: {
      es: [
        "Tope diario de /sell en tribus de 2+ miembros sube de 100k a 150k pts/día por jugador.",
        "Dúos igualan a Solo Players (300k/día) y Tríos alcanzan hasta 450k/día totales.",
        "Aplicado en vivo sin reinicio; el contador reinicia a las 00:00 UTC (18:00 UTC-6)."
      ],
      en: [
        "Daily /sell cap for 2+ member tribes raised from 100k to 150k pts/day per player.",
        "Duos now match Solo Players (300k/day) and 3-man Trios reach 450k/day total.",
        "Applied live with zero downtime; daily reset at 00:00 UTC (6:00 PM UTC-6)."
      ],
      ja: [
        "2人以上トライブの /sell 上限を1人10万 → 15万pts/日へ上方修正。",
        "2人トライブはソロと同等の合計30万、3人トライブは最大45万pts/日に。",
        "再起動なしでライブ適用済み（毎日00:00 UTC / 日本時間09:00リセット）。"
      ]
    },
    changes: [
      {
        type: "improve",
        cat: "economy",
        text: {
          es: "Límite diario de /sell en tribus de 2+ sube a 150,000 pts por integrante; Solo Players conservan 300,000 pts/día.",
          en: "Daily /sell cap for 2+ tribes raised to 150,000 pts per member; Solo Players stay at 300,000 pts/day.",
          ja: "2人以上トライブの /sell 上限を1人150,000 ptsへ引き上げ（ソロは300,000 pts維持）。"
        },
        cmd: "/shopsell"
      }
    ],
    comparison: [
      {
        cat: "economy",
        label: { es: "Tope /sell (por jugador en tribu 2+)", en: "/sell cap (per member in 2+ tribe)", ja: "トライブ1人上限" },
        before: { es: "100,000 pts/día", en: "100,000 pts/day", ja: "100,000 pts/日" },
        after: { es: "150,000 pts/día", en: "150,000 pts/day", ja: "150,000 pts/日" }
      },
      {
        cat: "economy",
        label: { es: "Tope total Dúos / Tríos", en: "Total Duo / Trio cap", ja: "2人 / 3人合計上限" },
        before: { es: "200k / 300k pts", en: "200k / 300k pts", ja: "20万 / 30万 pts" },
        after: { es: "300k / 450k pts", en: "300k / 450k pts", ja: "30万 / 45万 pts" }
      }
    ],
    details: []
  },
  {
    id: "v2.1",
    version: "v2.1",
    date: "2026-12-02",
    latest: false,
    audio: "",
    badge: {
      es: "VALHALLA 2.0 Y SOLO",
      en: "VALHALLA 2.0 & SOLO",
      ja: "ヴァルハラ2.0・ソロ優遇"
    },
    title: {
      es: "Valhalla 2.0 (1 Hora y Luna de Sangre), Paridad Solo Player y Respawn 10s",
      en: "Valhalla 2.0 (1-Hour Blood Moon), Solo Player Parity & 10s Respawn",
      ja: "ヴァルハラ2.0（1時間・ブラッドムーン）・ソロ均衡化＆10秒リスポーン"
    },
    tldr: {
      es: [
        "Valhalla pasa a 1 hora en 4 fases (incluye Luna de Sangre + KillRace), Zona Segura PvE y /valhalla en 10s.",
        "Paridad 1:1 para Solo Players (300 pts/15m y cap 300k/día) + 5 días sin tope para nuevos jugadores.",
        "Respawn PvP fijado en 10 segundos y nuevas alertas privadas de raideo en Discord (/raidalerta).",
        "Dinos Élite de tienda (E1–E19) con 100% impronta, nueva Caña Mastercraft (T6) y NPP 72h blindado."
      ],
      en: [
        "Valhalla becomes a 1-hour, 4-phase Mega-Event (Blood Moon + auto KillRace), PvE Prep Zone & 10s /valhalla.",
        "1:1 Solo Player parity (300 pts/15m & 300k/day /sell cap) + 5-day uncapped catch-up for new players.",
        "Flat 10-second PvP respawn timer + private Discord DM raid alerts (/raidalert).",
        "Elite Shop dinos (E1–E19) upgraded to 100% imprint, Mastercraft Fishing Rod (T6) added & NPP safeguarded."
      ],
      ja: [
        "ヴァルハラを1時間・4フェーズ（ブラッドムーン＋KillRace）へ進化、PvE準備エリア＆/valhalla 10秒CD。",
        "ソロ勢均衡化（15分毎300pts・売却上限30万/日）＋新規5日間/sell上限解除。",
        "PvPリスポーン10秒固定化＋Discord DMによるレイド警報(/raidalert)を実装。",
        "エリート恐竜(E1〜E19)刷り込み100%化、名工の釣り竿(T6)追加、初心者保護(NPP)誤解除防止。"
      ]
    },
    changes: [
      {
        type: "new",
        cat: "events",
        text: {
          es: "Valhalla 2.0: 4 fases (Luna de Sangre 16m + KillRace tras 7m de extracción), 3 fases de furia del Guardián y cúpula neón.",
          en: "Valhalla 2.0: 4 phases (16m Blood Moon + auto KillRace after 7m extraction), 3 Guardian rage phases & neon domes.",
          ja: "ヴァルハラ2.0：4フェーズ（撤収7分後に16分ブラッドムーン＋KillRace）、ボス3段階激怒＆ネオンドーム。"
        },
        cmd: "/valhalla"
      },
      {
        type: "improve",
        cat: "events",
        text: {
          es: "Preaviso 10 min antes (18:50), Zona Segura PvE temporal, reparto de 500 Elemento al Top 3 de daño al Jefe y Podio ampliado.",
          en: "10-min pre-notice (18:50), PvE Prep SafeZone, 500 Element split to Top 3 Boss damage & expanded War Score podium.",
          ja: "10分前予告(18:50)・PvE準備セーフゾーン・ボス与ダメTop3へエレメント500分配＆表彰台拡大。"
        }
      },
      {
        type: "improve",
        cat: "economy",
        text: {
          es: "Paridad Solo Players (300 pts/15m y cap 300k/día, candado 24h) + 5 días sin tope /sell para nuevos hasta igualar al Top #1.",
          en: "Solo Player parity (300 pts/15m & 300k/day cap, 24h lock) + 5-day uncapped /sell catch-up for newbies.",
          ja: "ソロ勢15分毎300pts＆上限30万/日（脱退24h制限）＋新規5日間上限解除（1位到達まで）。"
        },
        cmd: "/shopsell"
      },
      {
        type: "new",
        cat: "economy",
        text: {
          es: "Caña de Pescar Artesanal (T6 · 1,200 pts), 100% impronta en Dinos Élite (E1–E19), piso reserva 10,000 y /toppoints privado.",
          en: "Mastercraft Fishing Rod (T6 · 1,200 pts), 100% imprint on Elite Dinos (E1–E19), 10k reserve floor & private /toppoints.",
          ja: "名工の釣り竿(T6・1,200pt)追加、エリート恐竜100%刷り込み、銀行下限10,000保護＆/toppoints非公開化。"
        },
        cmd: "/buy T6"
      },
      {
        type: "new",
        cat: "pvp",
        text: {
          es: "Respawn PvP fijado en 10s y alertas privadas de raideo por Discord DM con estructura y GPS.",
          en: "Flat 10s PvP respawn timer + private Discord DM raid alerts with structure name and GPS.",
          ja: "PvPリスポーン10秒固定化＋建築名とGPSを通知するDiscord DMレイド警報を新設。"
        },
        cmd: "/raidalerta"
      },
      {
        type: "fix",
        cat: "pvp",
        text: {
          es: "NPP 72h protegido contra pérdida accidental (solo /npp off o /pvp) + fixes a Silla S18 (80 Arm / 300% Daño), Bounties y Subasta.",
          en: "72h NPP protected against accidental loss (/npp off or /pvp only) + fixes to S18 Saddle (80 Arm/300% Dmg), Bounties & Auction.",
          ja: "72時間NPP誤解除防止(/npp offのみ)＋S18サドル(防80/攻300%)・バウンティ・オークション通知修正。"
        },
        cmd: "/npp"
      }
    ],
    comparison: [
      {
        cat: "pvp",
        label: { es: "Respawn por muerte PvP", en: "PvP death respawn", ja: "PvPリスポーン時間" },
        before: { es: "60s / 120s / 240s", en: "60s / 120s / 240s", ja: "60秒 / 120秒 / 240秒" },
        after: { es: "10s fijos", en: "Flat 10s", ja: "10秒固定" }
      },
      {
        cat: "events",
        label: { es: "Cooldown /valhalla", en: "/valhalla cooldown", ja: "/valhalla CD" },
        before: { es: "90s", en: "90s", ja: "90秒" },
        after: { es: "10s", en: "10s", ja: "10秒" }
      },
      {
        cat: "economy",
        label: { es: "Puntos / Cap Solo Player", en: "Solo pts / sell cap", ja: "ソロ時間報酬 / 上限" },
        before: { es: "100/15m · 100k/día", en: "100/15m · 100k/day", ja: "100/15分 · 10万/日" },
        after: { es: "300/15m · 300k/día", en: "300/15m · 300k/day", ja: "300/15分 · 30万/日" }
      },
      {
        cat: "economy",
        label: { es: "Dinos Élite (E1–E19)", en: "Elite Dinos (E1–E19)", ja: "エリート恐竜(E1〜19)" },
        before: { es: "Sin impronta", en: "No imprint", ja: "刷り込みなし" },
        after: { es: "100% al comprador", en: "100% buyer imprint", ja: "購入者へ100%刷り込み" }
      }
    ],
    details: [
      {
        cat: "events",
        title: {
          es: "Detalles de Valhalla 2.0 (Luna de Sangre, Furia, Podio y Remontada)",
          en: "Valhalla 2.0 Details (Blood Moon, Boss Rage, Podium & Comeback)",
          ja: "ヴァルハラ2.0詳細（ブラッドムーン・激怒・表彰台・逆転要素）"
        },
        items: {
          es: [
            "Luna de Sangre (16m): Kills PvP x3 (+1,500 pts), Shutdown +1,000 pts (racha 3+), Drops Rojos c/45s (5–10 Elem), +400 pts/min y Señor de la Sangre (+3,000 pts + 150 Elem). Bóveda Suprema: 250 Elem.",
            "Guardián: Modo Furia al 50% HP (+25% daño) y Berserker al 25% HP (+55% daño). Reparto 500 Elem al Top 3 de daño (250/150/100) + Chibi Épico al #1.",
            "Podio War Score: #1 (+5k + Cryopod Nvl 450 sin castrar de 11 dinos meta PvP), #2 (+3k + 150 Elem), #3 (+2k + 100 Elem), #4+ >=50 WS (+1k). Incluye Lobo Solitario (+35% WS), Mártir Glorioso (+2k + 100 Elem), Venganza x2 WS (+80 WS) y ranking privado c/45s.",
            "Bypass de cooldown de /curar (gratis cada 5h): 25,000 pts."
          ],
          en: [
            "Blood Moon (16m): 3x PvP Kills (+1,500 pts), +1,000 Shutdown (3+ streak), Red Drops every 45s (5–10 Elem), +400 pts/min & Blood Lord (+3,000 pts + 150 Elem). Supreme Vault: 250 Elem.",
            "Guardian: Enraged at 50% HP (+25% dmg) & Berserker at 25% HP (+55% dmg). 500 Elem split to Top 3 damage (250/150/100) + Epic Chibi to #1.",
            "War Score Podium: #1 (+5k + Breedable Lvl 450 from 11 meta PvP dinos), #2 (+3k + 150 Elem), #3 (+2k + 100 Elem), #4+ >=50 WS (+1k). Plus Lone Wolf (+35% WS), Glorious Martyr (+2k + 100 Elem), 2x Revenge (+80 WS) & private rank every 45s.",
            "Bypassing the 5-hour free /heal cooldown now costs 25,000 pts."
          ],
          ja: [
            "ブラッドムーン(16分)：PvPキル3倍(+1,500)、シャットダウン+1,000、赤ドロップ45秒毎(エレ5〜10)、毎分+400、血の覇者(+3,000+エレ150)。至高の宝物庫はエレ250。",
            "ボス激怒：HP50%で+25%、HP25%で+55%。討伐エレ500は与ダメTop3へ分配(250/150/100)＋1位へチビ。",
            "表彰台：1位(+5k＋精選11種Lv450繁殖可)、2位(+3k+エレ150)、3位(+2k+エレ100)、4位以下WS50以上(+1k)。一匹狼(+35%)・栄光の殉教者・リベンジ2倍(+80WS)・45秒毎個人順位通知。",
            "無料/heal(5h)のクールダウン解除費用を25,000 ptsへ調整。"
          ]
        }
      }
    ]
  },
  {
    id: "v2.0",
    version: "v2.0",
    date: "2026-12-01",
    latest: false,
    audio: "",
    badge: {
      es: "GRAN ACTUALIZACION",
      en: "MAJOR UPDATE",
      ja: "大型アップデート"
    },
    title: {
      es: "Rebalanceo PvP [3Man], Economía Dinámica, Misiones Diarias y Tienda Renovada",
      en: "PvP Rebalance [3Man], Dynamic Economy, Daily Missions & Overhauled Shop",
      ja: "PvPバランス[3Man]・動的経済・デイリーミッション＆ショップ全面刷新"
    },
    tldr: {
      es: [
        "Límite de 150 torretas por base (daño 2.2x igual), slots limitados por torreta y Anti-Soak reforzado.",
        "Nuevo Banco del Mercado con precios dinámicos, Hora Dorada (+40%), Casino y 11 Artefactos vendibles.",
        "Contratos PvE (~30k/día), 2 Misiones PvP, Bounties Top 3 y Radar PvP silencioso (/rastrear).",
        "Tienda con IDs limpios (sin torretas), Dinos Nvl 429, Tienda Élite/Titanes, /maxlevel y /balas toggle."
      ],
      en: [
        "150-turret cap per base (2.2x damage kept), per-turret ammo slot caps & reinforced No-Raid Anti-Soak.",
        "Dynamic Market Bank, Golden Hour (+40%), Z-MARKET Casino & all 11 Ragnarok artifacts sellable.",
        "Daily PvE Contracts (~30k/day), 2 PvP Missions, Top 3 Auto Bounties & silent PvP Radar (/track).",
        "Category-ID Shop (no turrets), Lvl 429 Dinos, Elite/Titan tiers, /maxlevel & auto-craft /craftarb."
      ],
      ja: [
        "タレット上限150基(2.2倍維持)・タレット内スロット制限・非レイド時アンチソーク強化。",
        "動的マーケット銀行・ゴールデンアワー(+40%)・カジノ・全11アーティファクト買取を実装。",
        "PvE契約(約30k/日)・PvPミッション2種・上位3名自動バウンティ・無通知レーダー(/track)。",
        "カテゴリ別IDショップ刷新(タレット除外)・Lv429恐竜・エリート/タイタン・/maxlevel・/craftarb自動化。"
      ]
    },
    changes: [
      {
        type: "adjust",
        cat: "pvp",
        text: {
          es: "Torretas: 150 máx. por base (daño 2.2x intacto), slots tope (Pesada 4 / Tek 1 / Auto 0) y Anti-Soak 3 avisos → muerte 30m.",
          en: "Turrets: 150 cap per base (2.2x damage kept), slot caps (Heavy 4 / Tek 1 / Auto 0) & 3-warning No-Raid Anti-Soak.",
          ja: "タレット上限150基(2.2倍維持)、枠制限(ヘビー4/Tek1/オート0)、非レイド3回警告→30分即死。"
        },
        cmd: "/llenar"
      },
      {
        type: "adjust",
        cat: "pvp",
        text: {
          es: "Balance: Fortaleza +8/nvl (4.0x), Shadowmane res. 0.65 (+54% daño), Andrewsarchus res. 0.75 (vel. máx. 145%) y CD cambio tribu (2h/24h).",
          en: "Balance: Fortitude +8/lvl (4.0x), Shadowmane 0.65 res (+54% dmg), Andrewsarchus 0.75 res (145% max speed) & tribe-leave CD (2h/24h).",
          ja: "忍耐力+8/Lv(4倍)、シャドウメイン耐性0.65、アンドリュー耐性0.75(速度上限145%)、トライブ変更CD(2h/24h)。"
        }
      },
      {
        type: "new",
        cat: "economy",
        text: {
          es: "Banco del Mercado con precios dinámicos, Hora Dorada (+40% c/2h), 11 Artefactos vendibles (A1–A11) y Casino Z-MARKET.",
          en: "Dynamic Market Bank, Golden Hour (+40% every 2h), all 11 Ragnarok artifacts sellable (A1–A11) & Z-MARKET Casino.",
          ja: "動的マーケット銀行・ゴールデンアワー(+40%)・全11アーティファクト買取(A1〜11)・Z-MARKETカジノ実装。"
        },
        cmd: "/mercado"
      },
      {
        type: "new",
        cat: "pvp",
        text: {
          es: "Contratos PvE diarios (~30k/día), 2 Misiones PvP (10k–14k), Bounties Top 3 (10k–25k) y Radar silencioso (/rastrear).",
          en: "Daily PvE Contracts (~30k/day), 2 PvP Missions (10k–14k), Top 3 Auto Bounties (10k–25k) & silent Radar (/track).",
          ja: "PvE契約(約30k/日)・PvPミッション(10k〜14k)・上位3名自動バウンティ(10k〜25k)・無通知レーダー(/track)。"
        },
        cmd: "/misiones"
      },
      {
        type: "improve",
        cat: "economy",
        text: {
          es: "Tienda con IDs limpios (sin torretas/balas), Dinos Nvl 429, Tienda Élite (E1–E19), Titanes (G1–G3) y /maxlevel (25k pts).",
          en: "Clean category-ID shop (no turrets/ammo), Lvl 429 Dinos, Elite Shop (E1–E19), Titans (G1–G3) & /maxlevel (25k pts).",
          ja: "カテゴリ別IDショップ刷新（タレット除外）、Lv429恐竜、エリート/タイタン実装＆/maxlevel(25k pt)。"
        },
        cmd: "/maxlevel"
      },
      {
        type: "fix",
        cat: "qol",
        text: {
          es: "/balas toggle automático (180m), fix tameo pasivo Crystal Wyverns 150–300, rankings sin admins y gracia 60s Mesas Químicas.",
          en: "Auto-craft /craftarb toggle (180m), Lvl 150–300 Crystal Wyvern passive tame fix, player-only rankings & 60s Chem Bench grace.",
          ja: "/craftarb 180m自動トグル、Lv150〜300クリスタルワイバーン手渡し修正、管理者ランキング除外、化学作業台60秒猶予。"
        },
        cmd: "/balas"
      }
    ],
    comparison: [
      {
        cat: "pvp",
        label: { es: "Torretas por base", en: "Turret cap per base", ja: "拠点タレット上限" },
        before: { es: "200", en: "200", ja: "200基" },
        after: { es: "150 (daño 2.2x igual)", en: "150 (2.2x dmg kept)", ja: "150基（2.2倍維持）" }
      },
      {
        cat: "economy",
        label: { es: "Puntos por tiempo (c/15m)", en: "Timed points (15m)", ja: "時間報酬(15分毎)" },
        before: { es: "25 pts", en: "25 pts", ja: "25 pts" },
        after: { es: "100 pts (400/h)", en: "100 pts (400/hr)", ja: "100 pts (400/時)" }
      },
      {
        cat: "pvp",
        label: { es: "Fortaleza (por punto)", en: "Fortitude (per point)", ja: "忍耐力(1ptあたり)" },
        before: { es: "1.0x (+2)", en: "1.0x (+2)", ja: "1.0倍 (+2)" },
        after: { es: "4.0x (+8)", en: "4.0x (+8)", ja: "4.0倍 (+8)" }
      },
      {
        cat: "pvp",
        label: { es: "Shadowmane / Andrewsarchus", en: "Shadowmane / Andrewsarchus", ja: "シャドウ / アンドリュー耐性" },
        before: { es: "1.00 / 1.00", en: "1.00 / 1.00", ja: "1.00 / 1.00" },
        after: { es: "0.65 / 0.75 (vel. 145%)", en: "0.65 / 0.75 (145% spd)", ja: "0.65 / 0.75 (速度145%)" }
      }
    ],
    details: [
      {
        cat: "economy",
        title: {
          es: "Economía, Casino, Misiones, Tienda y Correcciones v2.0",
          en: "Economy, Casino, Missions, Shop & v2.0 Fixes",
          ja: "経済・カジノ・ミッション・ショップ＆修正詳細"
        },
        items: {
          es: [
            "Mercado y Casino: precios 0.6x–1.4x venta y 0.85x–1.3x compra, impuesto 3%–12%, Combo Trader +10%, RESTOCK +10%/+20%, Mecenas (600/300/150 pts), /daily 500–3,000 pts, Artefactos 1,800–3,500 pts (Laberinto = 10k). Casino (/slot, /dados, /riesgo): 100–5,000 pts, Jackpot 15k base (1/8,000).",
            "Misiones y Radar: 3 contratos PvE + bono 3k (sin impuestos, dino adulto >=15m), Bounties Top 3 >=25k pts (+10%/h, +2.5k si sobrevives 2h), entrada épica Top 3 /topkills, Radar 3 usos/día por 250 pts (protege en base >=3 estructuras).",
            "Tienda: prefijos D/S/P/C/M/T/E/G (C14 Repelente, M12 1,000 Perlas Negras 600 pts, D16 Giga 149 6k, D17 Argentavis 600, farmeo 500–1,200, E1–E19 100k–300k, S18 Andrewsarchus 1,800, G1–G3 Titanes 10M).",
            "QoL: /demanda y /completar separados, /shopsell recursos (R1–R15) y artefactos (A1–A11), Crystal Wyvern intervalo 0.15x y comida 10x, /help y Web actualizados a 3Man / 0 Alianzas."
          ],
          en: [
            "Market & Casino: 0.6x–1.4x sell / 0.85x–1.3x buy pricing, 3%–12% tax, Trader Combo +10%, RESTOCK +10%/+20%, Daily Patron (600/300/150), /daily 500–3,000 pts, Artifacts 1,800–3,500 pts (Labyrinth = 10k). Casino (/slot, /dice, /risk): 100–5,000 pts, 15k base Jackpot (1/8,000).",
            "Missions & Radar: 3 PvE contracts + 3k bonus (tax-free, adult >=15m), Top 3 Bounties >=25k pts (+10%/hr, +2.5k 2h survivor bonus), Top 3 /topkills arrival banner, Radar 3/day for 250 pts (protects players in base >=3 structures).",
            "Shop: D/S/P/C/M/T/E/G prefixes (C14 Bug Repellant, M12 1,000 Black Pearls 600 pts, D16 Giga 149 6k, D17 Argentavis 600, farmers 500–1,200, E1–E19 100k–300k, S18 Saddle 1,800, G1–G3 Titans 10M).",
            "QoL: /demand & /complete separated, /shopsell resources (R1–R15) & artifacts (A1–A11), Crystal Wyvern 0.15x interval / 10x food drain, /help & Web updated for 3Man / No Alliances."
          ],
          ja: [
            "市場＆カジノ：売却0.6〜1.4倍・購入0.85〜1.3倍・税率3〜12%・/daily 500〜3,000pt・アーティファクト1,800〜3,500pt（迷宮10k）。カジノ(/slot・/dice・/risk)100〜5,000pt、ジャックポット基本15k(1/8,000)。",
            "ミッション＆レーダー：PvE契約3件+3kボーナス、所持25k以上の上位3名バウンティ(+10%/時・2時間生存+2.5k)、/topkills上位3名降臨バナー、レーダー1日3回250pt(拠点内保護)。",
            "ショップ：D/S/P/C/M/T/E/G統一（採取恐竜500〜1,200、D16ギガ6k、E1〜19 100k〜300k、S18 1,800、タイタン10M）。",
            "QoL：/demandと/complete分離、クリスタルワイバーン0.15倍間隔＆空腹10倍、ガイド類を3Man仕様へ更新。"
          ]
        }
      }
    ]
  }
];
