// Z NEW GEN - Patch Notes Data (ES / EN / JA)
// Para agregar un nuevo parche en el futuro, anade un nuevo objeto AL PRINCIPIO del arreglo PATCH_NOTES
// y cambia `latest: false` en el parche anterior.

window.PATCH_NOTES = [
  {
    id: "v2.4.1",
    version: "v2.4.1",
    date: "2026-12-07",
    latest: true,
    badge: {
      es: "VALHALLA, BALANCE Y FIXES",
      en: "VALHALLA, BALANCE & FIXES",
      ja: "ヴァルハラ・バランス修正"
    },
    title: {
      es: "Valhalla 17 Especies + Dinos de Hombro, Balance PvP, Fix Kit/Guardian, Tienda Limpia y Nanny 100%",
      en: "Valhalla 17 Species + Shoulder Pets, PvP Balance, Kit/Guardian Fixes, Clean Shop & 100% Nanny",
      ja: "ヴァルハラ17種＋肩乗り許可・PvPバランス・キット＆ボス修正・ショップ整理・ナニー100%修正"
    },
    summary: {
      es: "Ajustes de precision tras pruebas en vivo: lista oficial de 17 especies permitidas en Valhalla (incluyendo Carcharodontosaurus balanceado para Boss y todos los Wyverns) mas todos los dinos de hombro, proteccion No-Tek real, Guardian sin rebotes ni teletransporte, /vb desde cualquier lugar, fix del spam de kit al desmontar, tienda etiquetada [VALHALLA], eliminacion de Roll Rat del mapa y fix definitivo de Auto-Impronta al 100%.",
      en: "Precision fixes from live testing: official 17-species Valhalla roster (including Boss-viable Carcharodontosaurus and all Wyverns) plus all shoulder pets, strict No-Tek dome enforcement, walk-back Guardian leash without bounce or teleport, /vb from anywhere, dismount kit-spam fix, [VALHALLA]-tagged shop cleanup, complete Roll Rat removal, and guaranteed 100% Auto-Imprint fix.",
      ja: "実戦テストに基づく重要修正：ヴァルハラ公式17種（ボス特化カルカロ＆全ワイバーン含む）＋全肩乗りペット許可、TEK防具の厳格排除、ボスの自然な帰還移動、どこでも/vb返却、騎乗解除時のキット重複バグ修正、[VALHALLA]表記付きショップ整理、ロールラット完全削除、自動刷り込み100%到達修正を実施しました。"
    },
    sections: [
      {
        category: "valhalla",
        tone: "blood",
        title: {
          es: "Valhalla: Roster Oficial de 17 Especies, Dinos de Hombro y Balance PvP",
          en: "Valhalla: Official 17-Species Roster, Shoulder Pets & PvP Balance",
          ja: "ヴァルハラ：公式17種・肩乗りペット許可＆PvPバランス"
        },
        items: [
          {
            tag: { es: "Roster Oficial", en: "Official Roster", ja: "公式17種" },
            title: {
              es: "17 Especies Permitidas + Todos los Dinos de Hombro (Sin Armadura Tek)",
              en: "17 Allowed Species + All Shoulder Pets (No Tek Armor)",
              ja: "参戦可能17種＋全肩乗りペット許可（TEK防具禁止）"
            },
            detail: {
              es: "Whitelist oficial de Valhalla: Beelzebufo, Bloodstalker, Kaprosuchus, Deinonychus, Dinopithecus, Ferox, Daeodon, Andrewsarchus, Megalosaurus, Woolly Rhino (sin nerf), Therizinosaur, Yutyrannus, Reaper King, Rex, Spinosaurus, Carcharodontosaurus (dano reducido en PvP, 100% DPS contra el Guardian) y todos los Wyverns (Fire, Lightning, Poison, Ice, Crystal y Voidwyrm), ademas de todos los dinos de hombro (Fjordhawk, Sinomacrops, Otter, mascotas luminosas, etc.).",
              en: "Official Valhalla whitelist: Beelzebufo, Bloodstalker, Kaprosuchus, Deinonychus, Dinopithecus, Ferox, Daeodon, Andrewsarchus, Megalosaurus, Woolly Rhino (un-nerfed), Therizinosaur, Yutyrannus, Reaper King, Rex, Spinosaurus, Carcharodontosaurus (reduced PvP damage, 100% Guardian DPS), and all Wyverns (Fire, Lightning, Poison, Ice, Crystal, Voidwyrm), plus all shoulder pets (Fjordhawk, Sinomacrops, Otter, light pets, etc.).",
              ja: "公式ホワイトリスト：ベールゼブフォ、ブラッドストーカー、カプロスクス、デイノニクス、ディノピテクス、フェロクス、ダエオドン、アンドリューサルクス、メガロサウルス、ケブカサイ、テリジノ、ユウティラヌス、リーパーキング、レックス、スピノ、カルカロドントサウルス（PvP与ダメ軽減・ボス戦100%）、全ワイバーン、および全肩乗りペット（フィヨルドホーク等）。"
            }
          },
          {
            tag: { es: "Fixes Valhalla", en: "Valhalla Fixes", ja: "不具合修正" },
            title: {
              es: "No-Tek Real, Guardian Sin Rebotes, /vb Desde Cualquier Lugar y Kit Cada 3 Min",
              en: "Strict No-Tek Push, Walk-Back Guardian, /vb Anywhere & 3-Min Kit Fix",
              ja: "TEK防具排除・ボス移動改善・/vb制限撤廃・3分キット修正"
            },
            detail: {
              es: "Los jugadores con Armadura Tek son expulsados limpiamente fuera del domo sin perder equipo. El Guardian ahora regresa caminando hacia el centro si se aleja (sin rebotes ni teletransporte que lo trabe). /vb funciona desde cualquier ubicacion durante o despues de Valhalla. El Auto-Kit ahora detecta tu posicion real montado en dino para eliminar el spam al desmontar y entrega 1 set Flak + armas y consumibles clave cada 3 minutos.",
              en: "Players wearing Tek Armor are cleanly pushed outside the dome with zero item loss. The Guardian now walks back naturally toward the center without rim bounce loops or stuck teleports. /vb works from anywhere during or after Valhalla. The Auto-Kit now tracks your true world position while mounted so dismounting never spams duplicate kits, delivering 1 Flak set + core weapons and brews every 3 minutes.",
              ja: "TEK防具装備者はアイテム損失なしでドーム外へ押し出されます。ボスは境界で跳ねたりテレポートでスタックせず自然に中央へ戻ります。/vbは場所を問わず使用可能になり、自動キットは騎乗時の座標判定を修正して重複配布を解消、3分ごとに1セット＋主要武器・回復を配布します。"
            }
          }
        ]
      },
      {
        category: "shop",
        tone: "gold",
        title: {
          es: "Tienda Etiquetada [VALHALLA], Eliminacion de Roll Rat y Fix Nanny 100%",
          en: "[VALHALLA]-Tagged Shop, Roll Rat Removal & 100% Nanny Fix",
          ja: "[VALHALLA]表記ショップ・ロールラット削除＆ナニー100%修正"
        },
        items: [
          {
            tag: { es: "Tienda y Mapa", en: "Shop & Map", ja: "ショップ＆マップ" },
            title: {
              es: "Catalogo Limpio de 59 Articulos y Eliminacion Completa de Roll Rat",
              en: "Clean 59-Item Shop Catalog & Complete Roll Rat Removal",
              ja: "ショップ59品目へ整理＆ロールラット完全削除"
            },
            detail: {
              es: "La tienda ahora conserva solo los dinos utiles de base (/s 1), los dinos oficiales de Valhalla claramente marcados como [VALHALLA] (/s 2, /s 3 y /s 4) y los Elite/GOD. Ademas, la Rata Topo (Roll Rat) fue eliminada por completo de los spawns de Ragnarok.",
              en: "The shop now keeps only useful base dinos (/s 1), official Valhalla dinos clearly tagged [VALHALLA] (/s 2, /s 3, and /s 4), and Elite/GOD dinos. Roll Rat has also been completely removed from Ragnarok spawns.",
              ja: "ショップを拠点用（/s 1）、[VALHALLA]表記付きの公式参戦種（/s 2〜4）、エリート＆タイタンの計59品目へ整理し、ラグナロクのスポーンからロールラットを完全削除しました。"
            }
          },
          {
            tag: { es: "Nanny 100%", en: "100% Nanny", ja: "自動刷り込み修正" },
            title: {
              es: "Auto-Impronta Garantizada al 100% (Cesta de Maewing, Tek Trough y Crias Rapidas)",
              en: "Guaranteed 100% Auto-Imprint (Maewing Basket, Tek Trough & Fast Babies)",
              ja: "自動刷り込み100%到達保証（メイウィング籠・Tek餌箱・高速成長対応）"
            },
            detail: {
              es: "Corregimos la deteccion de crias dentro de las cestas del Maewing y el estado electrico (bIsPowered) de los Comederos Tek. Ahora revisa cada 10 segundos en un radio de 4000u y alcanza el 100% de impronta al llegar al 80% de maduracion para que ninguna cria rapida o en stasis quede incompleta.",
              en: "Fixed world-location detection for babies carried inside Maewing baskets and power detection (bIsPowered) on Tek Troughs. The nanny now ticks every 10 seconds within a 4000u radius and reaches 100% imprint by 80% maturation so fast breeders or brief stasis never miss full imprint.",
              ja: "メイウィングの籠内の赤ちゃん座標判定とTek餌箱の通電判定（bIsPowered）を修正しました。半径4000u内を10秒ごとに確認し、成長80%時点で確実に100%刷り込みへ到達します。"
            }
          }
        ]
      }
    ]
  },
  {
    id: "v2.4",
    version: "v2.4",
    date: "2026-12-06",
    latest: false,
    badge: {
      es: "CRIANZA, TIENDA Y PVE",
      en: "BREEDING, SHOP & PVE",
      ja: "育成・ショップ・PvE刷新"
    },
    title: {
      es: "Nanny Vanilla, Tienda en 8 Paginas con 40 Dinos Valhalla (420), Alphas 5k-10k pts y Spawns Balanceados",
      en: "Vanilla Nanny, 8-Page Shop with 40 Valhalla Dinos (420), 5k-10k Alpha Rewards & Balanced Spawns",
      ja: "バニラナニー・全8頁ショップ（ヴァルハラ恐竜40種Lv420）・アルファ報酬5k〜10k＆スポーン最適化"
    },
    summary: {
      es: "Gran actualizacion de calidad de vida, economia y rendimiento: Nanny Vanilla por Maewing y Comedero Tek encendido, impronta calibrada a 7 min 12 seg para Carbonemys y dinos rapidos, tienda reorganizada en 8 paginas con cambio instantaneo y los 40 dinos de Valhalla a Nvl 420 reproducibles con montura, Alphas pagando de 5,000 a 10,000 pts, Corazon de Giga a 4,500 pts, farmeo de Gusanos de la Muerte en el desierto, Carchas/Gigas capados a 4-6 y mejoras criticas de estabilidad y FPS.",
      en: "Major quality-of-life, economy and performance update: Vanilla Nanny via Maewing or powered Tek Trough, 7m 12s cuddle interval for Carbonemys and fast breeders, 8-page shop with instant screen replacement and all 40 Valhalla ground dinos at Lvl 420 breedable with saddles, 5k-10k pts for every Alpha kill, Giga Heart at 4,500 pts, desert Deathworm farming, Giga/Carcha capped to 4-6, and critical server stability and FPS fixes.",
      ja: "快適性・経済・安定性の大型アップデート！メイウィング＆稼働中Tek餌箱によるバニラ自動刷り込み、ケア間隔7分12秒化、画面即時切替の全8ページショップ刷新とヴァルハラ地上恐竜40種（Lv420繁殖可・サドル付）追加、全アルファ撃破5,000〜10,000pt、ギガの心臓4,500pt、砂漠デスワーム稼ぎ強化、ギガ＆カルカロ上限調整、そしてサーバーFPSと安定性の重大修正を実施しました。"
    },
    sections: [
      {
        category: "qol",
        tone: "emerald",
        title: {
          es: "Crianza Sin Esclavitud: Nanny Vanilla y Fix de Carbonemys",
          en: "Stress-Free Breeding: Vanilla Nanny & Carbonemys Imprint Fix",
          ja: "ストレスフリー育成：バニラ自動刷り込み＆カルボネミス修正"
        },
        items: [
          {
            tag: { es: "Nanny Vanilla", en: "Vanilla Nanny", ja: "自動刷り込み" },
            title: {
              es: "Auto-Impronta Progresiva por Maewing o Comedero Tek Encendido",
              en: "Progressive Auto-Imprint via Tribe Maewing or Powered Tek Trough",
              ja: "トライブのメイウィング・Tek餌箱による自動刷り込み"
            },
            detail: {
              es: "Cualquier cria de tu tribu que se encuentre en un radio de 3000 unidades de un Maewing adulto o de un Comedero Tek encendido recibe auto-impronta progresiva cada 30 segundos al ritmo de su crecimiento, alcanzando el 100 % automaticamente antes de hacerse adulta. Funciona en Steam y Epic sin instalar ningun mod.",
              en: "Any tribe baby within 3000 units of an adult tribe Maewing or a powered Tek Trough automatically gains imprint every 30 seconds in lockstep with its maturation, reaching 100% automatically before adulthood. Works seamlessly on both Steam and Epic with zero mods.",
              ja: "トライブの成体メイウィングまたは稼働中のTek餌箱から半径3000以内にいる赤ちゃん恐竜は、30秒ごとに成長度合いに合わせて自動で刷り込み値が上昇し、成体になる前に自動で100%へ到達します。MOD不要でSteam・Epic両対応です。"
            }
          },
          {
            tag: { es: "Fix Impronta", en: "Imprint Fix", ja: "刷り込み修正" },
            title: {
              es: "Intervalo de Caricia Calibrado a 7 min 12 seg (1 Caricia = 100 %)",
              en: "Cuddle Interval Tuned to 7m 12s (1 Cuddle = 100% Imprint)",
              ja: "ケア間隔を7分12秒に最適化（1回で100%達成）"
            },
            detail: {
              es: "Redujimos BabyCuddleIntervalMultiplier de 0.045 a 0.015 (7 min 12 seg). Con BabyImprintAmountMultiplier en 100 %, tanto el Carbonemys (madura en 21 min 22 seg) como los dinos pequenos de crecimiento rapido ahora disponen de amplio margen para lograr 100 % de impronta con una sola caricia manual.",
              en: "Lowered BabyCuddleIntervalMultiplier from 0.045 to 0.015 (7m 12s). Combined with 100% single-cuddle imprint, Carbonemys (21m 22s maturation) and all fast-growing dinos now have plenty of time to reach 100% imprint on the very first cuddle.",
              ja: "BabyCuddleIntervalMultiplierを0.045から0.015（7分12秒）へ短縮しました。1回のケアで100%になる設定と合わせ、成長が速いカルボネミス（約21分22秒）や小型恐竜でも余裕をもって100%刷り込みが可能になりました。"
            }
          }
        ]
      },
      {
        category: "shop",
        tone: "gold",
        title: {
          es: "Tienda Renovada en 8 Paginas y 40 Dinos Valhalla (Nvl 420)",
          en: "Redesigned 8-Page Shop & 40 Valhalla Ground Dinos (Lvl 420)",
          ja: "全8ページ新ショップ＆ヴァルハラ恐竜40種（Lv420）"
        },
        items: [
          {
            tag: { es: "8 Paginas", en: "8 Pages", ja: "全8ページ" },
            title: {
              es: "Clasificacion Limpia (/s 1 a /s 8) con Cambio Instantaneo en Pantalla",
              en: "Clean Category Split (/s 1 to /s 8) with Instant Screen Replacement",
              ja: "カテゴリ完全分離（/s 1〜8）＆画面即時切替"
            },
            detail: {
              es: "Separamos por completo cada categoria para evitar mezclas incoherentes: /s 1 Dinos de Base, /s 2 Valhalla Agiles (420), /s 3 Valhalla Pesados (420), /s 4 Elite 450 & Titanes GOD, /s 5 Combate PvP y Brebajes, /s 6 Tek, Cryopods y Materiales DLC, /s 7 Tameo y Crianza, y /s 8 Monturas DLC. Ademas, al pasar de una pagina a otra la anterior desaparece al instante.",
              en: "Every category is now cleanly separated with zero odd mixes: /s 1 Base Dinos, /s 2 Valhalla Agile (420), /s 3 Valhalla Heavy (420), /s 4 Elite 450 & GOD Titans, /s 5 PvP Combat & Brews, /s 6 Tek, Cryopods & DLC Materials, /s 7 Taming & Raising, and /s 8 DLC Saddles. Switching pages now replaces the previous screen immediately.",
              ja: "カテゴリを完全に整理しました：/s 1 拠点恐竜、/s 2 ヴァルハラ機動（Lv420）、/s 3 ヴァルハラ重量（Lv420）、/s 4 エリート450＆タイタン、/s 5 PvP戦闘・料理、/s 6 Tek・ポッド・素材、/s 7 テイム・育成、/s 8 DLCサドル。ページ切替時に前の表示が即座に置き換わります。"
            }
          },
          {
            tag: { es: "Valhalla 420", en: "Valhalla 420", ja: "ヴァルハラ420" },
            title: {
              es: "Todos los Dinos Terrestres de Valhalla a Nivel 420 Reproducibles con Montura",
              en: "All 40 Valhalla Ground Dinos at Level 420 Breedable with Saddles",
              ja: "ヴァルハラ地上恐竜40種すべてLv420・繁殖可・サドル付で追加"
            },
            detail: {
              es: "Agregamos las 40 especies terrestres de Valhalla a Nivel 420, todas reproducibles y con su montura incluida al comprar (entre 10,000 y 20,000 pts), junto a los 3 dinos de utilidad de base (Oviraptor, Achatina y Escarabajo Pelotero a Nvl 150). El Maewing de la tienda (E2) se mantiene castrado como nodriza, mientras que el Maewing reproducible se consigue en el Evento Dino Elite.",
              en: "Added all 40 Valhalla ground species at Level 420, all breedable with their saddle included (10,000 to 20,000 pts), alongside 3 base utility dinos (Oviraptor, Achatina, Dung Beetle at Lvl 150). The shop Maewing (E2) stays neutered for nursing while breedable Maewings come from the Elite Dino World Event.",
              ja: "ヴァルハラ対応の地上恐竜40種をすべてLv420・繁殖可能・サドル付き（10,000〜20,000pt）で追加し、拠点用3種（オヴィラプトル・マイマイ・フンコロガシLv150）も導入しました。ショップ産メイウィング（E2）は去勢済みのまま維持され、繁殖用はエリート恐竜イベントで入手できます。"
            }
          }
        ]
      },
      {
        category: "pve",
        tone: "sky",
        title: {
          es: "Spawns Balanceados, Alphas 5k-10k pts y Grindeo en el Desierto",
          en: "Balanced Spawns, 5k-10k Alpha Bounties & Desert Farming",
          ja: "スポーン最適化・アルファ報酬5k〜10k＆砂漠ポイント稼ぎ"
        },
        items: [
          {
            tag: { es: "Alphas + PvE", en: "Alphas + PvE", ja: "アルファ報酬" },
            title: {
              es: "Todos los Alphas Pagan 5,000 a 10,000 pts + Corazon de Giga (4,500 pts) y Desierto",
              en: "Every Alpha Pays 5,000 to 10,000 pts + Giga Heart (4,500 pts) & Deathworms",
              ja: "全アルファ撃破5,000〜10,000pt＋ギガ心臓4,500pt＆デスワーム強化"
            },
            detail: {
              es: "Ahora absolutamente todos los Alphas (Raptor, Carno, Megalodon, Leedsichthys, Rex, Mosasaurus, Karkinos, Basilisco, Tusoteuthis, Wyvern de Fuego, Wyvern Cristal Sangre y Deathworm) pagan entre 5,000 y 10,000 pts al matarlos. En /v eliminamos los Huevos Dorados y agregamos el Corazon de Giganoto individual (4,500 pts), Cuerno de Gusano de la Muerte individual (1,500 pts, hasta ~60k pts/hora en las dunas) y 10x Leche de Wyvern (5,000 pts).",
              en: "Every Alpha species (Raptor, Carno, Megalodon, Leedsichthys, Rex, Mosasaur, Karkinos, Basilisk, Tusoteuthis, Fire Wyvern, Blood Crystal Wyvern, and Deathworm) now awards 5,000 to 10,000 pts on kill. In /v, Golden Eggs were removed and replaced with individual Giga Hearts (4,500 pts), individual Deathworm Horns (1,500 pts for ~60k pts/hr desert farming), and 10x Wyvern Milk (5,000 pts).",
              ja: "全アルファ種（ラプトル・カルノ・メガロドン・リードシクティス・レックス・モサ・カルキノス・バジリスク・トゥソ・各種ワイバーン・デスワーム）の討伐報酬を5,000〜10,000ptへ引き上げました。/v買取では金の卵を廃止し、ギガの心臓1個4,500pt、デスワームの角1個1,500pt（砂漠で時給約6万pt）、ワイバーンミルク10個5,000ptに変更しました。"
            }
          },
          {
            tag: { es: "Spawns", en: "Spawns", ja: "スポーン調整" },
            title: {
              es: "Carchas y Gigas Capados (4-6), Mas Fjordhawks y Mas Gusanos de la Muerte",
              en: "Giga & Carcha Capped (4-6), More Fjordhawks & Faster Deathworm Respawns",
              ja: "ギガ＆カルカロ上限4〜6体・フィヨルドホーク増加・デスワーム高頻度出現"
            },
            detail: {
              es: "Limitamos la poblacion salvaje de Carcharodontosaurus y Giganotosaurus a un maximo equilibrado de 4 a 6 en el mapa, ampliamos los spawns de Fjordhawk a Highlands, Montanas y Centro, y potenciamos la aparicion y reaparicion de Gusanos de la Muerte en las dunas del desierto.",
              en: "Capped wild Carcharodontosaurus and Giganotosaurus population to a balanced 4 to 6, expanded Fjordhawk spawns across Highlands, Mountains, and Center, and boosted Deathworm spawn density and respawn speed in the desert dunes.",
              ja: "野生のカルカロドントサウルスとギガノトサウルスを4〜6体程度へ適正化し、フィヨルドホークをハイランド・山岳・中央へ拡大、砂漠のデスワーム出現率とリスポーン速度を大幅に強化しました。"
            }
          }
        ]
      },
      {
        category: "fixes",
        tone: "crimson",
        title: {
          es: "Estabilidad Critica, Server FPS y Eventos Sin Lag",
          en: "Critical Stability, Server FPS & Zero-Lag World Events",
          ja: "重大バグ修正・サーバーFPS改善＆イベント軽量化"
        },
        items: [
          {
            tag: { es: "Rendimiento", en: "Performance", ja: "安定・軽量化" },
            title: {
              es: "Hotfix de Proyectiles, Fin al Lag de 300ms y Domo de Eventos en Suelo Real",
              en: "Projectile Crash Hotfix, Lag/Disconnect Fix & Ground-Snapped Event Domes",
              ja: "弾丸クラッシュ修正・ラグ解消＆イベントドーム接地修正"
            },
            detail: {
              es: "Corregimos el crash de proyectiles en el motor de HitReg, reemplazamos el escaneo constante de dinos por una cache ligera cada 2s (eliminando la sensacion de 300ms y desconexiones por timeout), y optimizamos el inicio de Eventos Mundiales para que el domo rojo aparezca siempre a ras de suelo sin congelar el servidor.",
              en: "Fixed the projectile impact crash in the HitReg engine, replaced continuous full-map dino scans with a lightweight 2s nearby cache (eliminating high-latency feel and timeout disconnects), and optimized World Event spawns so red domes always sit cleanly on real terrain with zero server stalls.",
              ja: "HitRegの弾丸ヒット時クラッシュを修正し、常時全マップ恐竜スキャンを2秒間隔の近距離キャッシュへ刷新（遅延感や切断を解消）しました。さらにワールドイベントの開始ラグを除去し、赤いドームが常に正しい地表に接地するよう修正しました。"
            }
          }
        ]
      }
    ]
  },
  {
    id: "v2.3",
    version: "v2.3",
    date: "2026-12-05",
    latest: false,
    badge: {
      es: "BALANCE PVP GLOBAL",
      en: "GLOBAL PVP BALANCE",
      ja: "グローバルPvPバランス調整"
    },
    title: {
      es: "Mega Parche PvP: Balance Global, HitReg, Menos Recoil, Coliseo 2v2 y Valhalla 100 % Terrestre con Mega Premios",
      en: "Mega PvP Patch: Global Balance, HitReg, Lower Recoil, Colosseum 2v2 & Ground-Only Valhalla with Mega Rewards",
      ja: "大型PvPパッチ：全体バランス・命中改善・反動軽減・コロシアム2v2＆ヴァルハラ地上戦化＋超増額報酬"
    },
    summary: {
      es: "¡Adiós al cap diario de puntos! Abrimos una nueva etapa sin límites de ganancia junto al mayor parche del servidor: 39 dinos clásicos y de DLC rebalanceados en todo el mapa y en Valhalla (42 especies terrestres permitidas), kit PvP Ascendant automático cada 2 min y Establo Rápido de 7 slots (/vg, /vt, /vb) en Valhalla, Cajas Misteriosas (/cj), Reliquia Maldita, Zonas Calientes (/z), comandos ultra-minimalistas (/m), HitReg mejorado, menos recoil y Coliseo 2v2 con stats igualados.",
      en: "Daily points cap removed for good! Welcome to our biggest update yet: unlimited point progression, 39 classic & DLC dinos rebalanced server-wide and in Valhalla (42 allowed ground species), automatic fixed-stat Ascendant PvP kits every 2 min & 7-slot Fast Battle Stable (/vg, /vt, /vb) in Valhalla, Mystery Crates (/cj), Cursed Relic, Hot Zones (/z), minimalist commands (/m), server-side HitReg, lower weapon recoil, and equal-stats 2v2 Colosseum.",
      ja: "1日のポイント上限を完全撤廃！ポイント獲得制限なしの大型アップデート：クラシック＆DLC恐竜39種の総合リバランス（ヴァルハラ42種解禁）、ヴァルハラ2分毎アセンダント自動支給＆7枠高速厩舎（/vg・/vt・/vb）、ミステリークレート（/cj）、呪いの遺物、ホットゾーン（/z）、短縮コマンド刷新（/m）、HitReg改善、反動軽減、コロシアム2v2を一挙実装！"
    },
    sections: [
      {
        category: "qol",
        tone: "emerald",
        title: {
          es: "Economía Libre: Eliminación Definitiva del Cap de Puntos",
          en: "Cap-Free Economy: Daily Points Cap Permanently Removed",
          ja: "経済解放：1日のポイント上限を完全撤廃"
        },
        items: [
          {
            tag: { es: "Sin Límites", en: "No Cap", ja: "上限撤廃" },
            title: {
              es: "Se Elimina el Límite Diario de Puntos en Todo el Servidor",
              en: "Daily Points Cap Permanently Removed Server-Wide",
              ja: "サーバー全体の1日ポイント獲得上限を撤廃"
            },
            detail: {
              es: "A partir de este parche ya no existe ningún tope diario de puntos. Puedes farmear, vender recursos con /v, completar misiones diarias, reclamar Bóvedas, cazar en Zonas Calientes, ganar bajas PvP y pelear en Valhalla ganando todos los puntos que consigas sin frenos ni bloqueos.",
              en: "Starting with this patch, the daily points cap is completely gone. Farm, sell resources with /v, finish daily missions, claim Supply Vaults, hunt in Hot Zones, score PvP kills, and battle in Valhalla with zero daily earning limits.",
              ja: "本パッチより1日のポイント獲得制限を完全に撤廃しました。ファーム・/v一括売却・デイリーミッション・3大金庫・ホットゾーン・PvPキル・ヴァルハラで稼いだポイントはすべて上限なしでそのまま獲得できます。"
            },
            cmd: "/p"
          },
          {
            tag: { es: "Subasta Especial", en: "Special Auction", ja: "特別オークション" },
            title: {
              es: "Subastas Exclusivas de Evento (Solo Admin) con Puntos al Banco Z-Market",
              en: "Admin-Only Special Event Auctions Funding the Z-Market Bank",
              ja: "管理者主催の特別オークション（落札ポイントはZ-Market銀行へ）"
            },
            detail: {
              es: "Se eliminaron los dinos preconfigurados y la programación automática de subastas. Ahora las subastas son eventos especiales anunciados y dirigidos en vivo por el Administrador: los jugadores pujan desde cualquier lugar con /pujar Cantidad (reembolso automático al instante si te superan), los puntos del ganador se depositan directamente en el Banco Z-Market y el premio se entrega en mano.",
              en: "Preset auction pools and automated/player-triggered auctions were removed. Auctions are now live special events hosted exclusively by the Admin: players bid from anywhere with /bid Amount (instant automatic refund if outbid), winning points go straight into the Z-Market Bank, and the prize dino is delivered in person.",
              ja: "事前設定の恐竜プールと自動/投票オークションを廃止し、管理者主催の特別ライブイベントに刷新しました。プレイヤーはどこからでも /bid 金額 で入札でき（上回られた場合は即時返金）、落札ポイントはZ-Market銀行へ直接入金され、景品は管理者から手渡しされます。"
            },
            cmd: "/pujar"
          },
          {
            tag: { es: "Ranked 1v1", en: "Ranked 1v1", ja: "ランク1v1" },
            title: {
              es: "Coliseo Ranked 1v1 Dinámico con Matchmaking ELO Progresivo",
              en: "Dynamic 1v1 Ranked Colosseum with Expanding ELO Matchmaking",
              ja: "段階的ELOマッチング対応のランク1v1コロシアム"
            },
            detail: {
              es: "El modo Ranked del Coliseo pasa a ser 1v1 individual con cola rápida (/ranked) y emparejamiento automático por ELO (K=32) cuyo rango se amplía gradualmente cada 15s para que los duelos salten rápido incluso con pocos jugadores conectados, enviando un aviso global limpio cuando alguien busca rival. Los modos 2v2 y 3v3 quedan enfocados en duelos amistosos y Torneos oficiales.",
              en: "Colosseum Ranked is now solo 1v1 via a fast queue (/ranked) with real ELO (K=32) matchmaking whose rating window widens every 15s so matches pop quickly even at low population, broadcasting a clean global invite when someone is waiting. 2v2 and 3v3 remain dedicated to casual matches and official Tournaments.",
              ja: "コロシアムのランク戦をソロ1v1専用（/ranked）に刷新。実ELO（K=32）マッチングは15秒ごとに許容差を段階拡大するため少人数でも即対戦が成立し、待機中は全体募集通知を送信します。2v2・3v3はカジュアル戦および公式トーナメント専用となります。"
            },
            cmd: "/ranked"
          },
          {
            tag: { es: "Kit Inicio + Impronta", en: "Starter Kit + Imprint", ja: "初期キット・刷り込み" },
            title: {
              es: "Grifo Nvl 300 en Kit de Inicio, Impronta 100 % en 1 Caricia y Tienda Limpia",
              en: "Lvl 300 Griffin in Starter Kit, 100% Imprint in 1 Cuddle & Cleaner Shop",
              ja: "スターターキットにグリフィンLv300導入、1回ケアで刷り込み100%"
            },
            detail: {
              es: "El Kit de Inicio (/k 1) ahora entrega un Grifo Nivel 300 en lugar de Pteranodon para arrancar con movilidad inmediata en Ragnarok. Además, la crianza ahora otorga 100 % de impronta con 1 sola caricia (BabyImprintAmountMultiplier=100) y se retiró la Nevera Cryo de la tienda para fomentar su crafteo normal en base.",
              en: "The Starter Kit (/k 1) now grants a Level 300 Griffin instead of a Pteranodon for fast mobility right from the start. Breeding now grants 100% imprint on the very first cuddle (BabyImprintAmountMultiplier=100), and the Cryofridge was removed from the shop to keep normal base crafting relevant.",
              ja: "スターターキット (/k 1) のプテラノドンをグリフィン Lv300 に刷新し、開始直後から快適な移動が可能になりました。さらにブリーディングは1回のケアで刷り込み100%達成 (BabyImprintAmountMultiplier=100) となり、低温冷蔵庫をショップから除外しました。"
            },
            cmd: "/k 1"
          },
          {
            tag: { es: "Crossplay", en: "Crossplay", ja: "クロスプレイ" },
            title: {
              es: "Crossplay Oficial Steam + Epic Games con Soporte Completo de Plugins",
              en: "Official Steam + Epic Games Crossplay with Full Plugin Support",
              ja: "Steam + Epic Games クロスプレイ完全対応"
            },
            detail: {
              es: "El servidor ahora soporta jugadores de Steam y Epic Games en igualdad total de condiciones: mapeo nativo de IDs EOS para que los jugadores de Epic disfruten de tienda (/s 1..4), venta rápida (/v), kits (/k), misiones (/mis), Cajas Misteriosas (/cj), protección NPP (/npp), Coliseo (/ranked) y Valhalla sin restricciones.",
              en: "The server now welcomes both Steam and Epic Games players with full feature parity: native EOS ID mapping ensures Epic players get full access to the shop (/s 1..4), quick-sell (/v), kits (/k), missions (/mis), Mystery Crates (/cj), NPP (/npp), Colosseum (/ranked), and Valhalla seamlessly.",
              ja: "SteamとEpic Gamesのクロスプレイに対応しました。EOS IDのネイティブ変換により、Epicプレイヤーもショップ (/s 1..4)、一括売却 (/v)、キット (/k)、ミッション (/mis)、クレート (/cj)、初心者保護 (/npp)、コロシアム (/ranked)、ヴァルハラを制限なく利用できます。"
            },
            cmd: "/m"
          }
        ]
      },
      {
        category: "pvp",
        tone: "emerald",
        title: {
          es: "Balance Global de Combate PvP (ZRegulator)",
          en: "Global PvP Combat Balance (ZRegulator)",
          ja: "グローバルPvP戦闘バランス（ZRegulator）"
        },
        items: [
          {
            tag: { es: "Armaduras", en: "Armor", ja: "防具耐久" },
            title: {
              es: "Desgaste Controlado de Armaduras de Jugadores en PvP",
              en: "Controlled Player Armor Durability Wear in PvP",
              ja: "PvP時のプレイヤー防具耐久の適正化"
            },
            detail: {
              es: "Se incrementó el desgaste de durabilidad de las armaduras equipadas por jugadores al recibir impactos PvP de dinos enemigos (2.65x), balas, cohetes y explosivos. Así los sets altos ya no aguantan 15-20 golpes sin romperse, manteniendo intactas las monturas de dinos, las torretas y el PvE.",
              en: "Increased durability wear on player-equipped armor when taking PvP hits from enemy dinos (2.65x), firearms, rockets, and explosives. High-tier sets no longer tank 15-20 hits without breaking, while dino saddles, turrets, and PvE remain completely untouched.",
              ja: "敵恐竜（2.65倍）・銃器・ロケット・爆発物によるPvP被弾時のプレイヤー防具耐久消耗を強化。高品質防具が15〜20発耐え続ける状況を解消しつつ、恐竜サドル・タレット・PvEへの影響はゼロに維持しています。"
            }
          },
          {
            tag: { es: "Armas y Cohetes", en: "Weapons & Rockets", ja: "銃器＆ロケット" },
            title: {
              es: "Mayor Daño Efectivo de Armas de Fuego y Lanzacohetes en PvP",
              en: "Higher Effective Firearm & Rocket Launcher Damage in PvP",
              ja: "PvPにおける銃器＆ロケットランチャーの実効火力強化"
            },
            detail: {
              es: "Las armas de fuego (+50 % daño PvP y mayor desgaste a armaduras) y el Lanzacohetes (2.50x daño PvP a jugadores + fuerte ruptura de armadura) ahora permiten asegurar bajas en ráfagas bien conectadas o unos pocos cohetes directos, sin matar de un solo tiro a jugadores equipados y sin alterar el daño de raideo contra estructuras ni el de torretas.",
              en: "Firearms (+50% PvP damage plus faster armor wear) and Rocket Launchers (2.50x PvP damage vs players plus heavy armor shredding) now secure kills with clean bursts or a few direct rockets - without one-shotting armored players and without altering structure raid damage or turret damage.",
              ja: "銃器（対人ダメージ+50%＆防具削り強化）およびロケットランチャー（対人ダメージ2.50倍＆防具破壊力強化）を調整。防具着用プレイヤーを一撃死させることなく、的確な射撃や数発の直撃ロケットで確実にキルを狙えるようになりました。建築物レイドやタレット火力は従来通りです。"
            }
          },
          {
            tag: { es: "HitReg / Desync", en: "HitReg / Desync", ja: "命中判定改善" },
            title: {
              es: "Compensación de Latencia y Mejora de Hit Registration (Jugadores y Dinos)",
              en: "Server-Side Lag Compensation & Hit Registration Fix (Players & Dinos)",
              ja: "サーバー側ラグ補正＆ヒット判定改善（プレイヤー＆恐竜対応）"
            },
            detail: {
              es: "Nuevo motor de compensación de latencia en ZRegulator para disparos hitscan (Longneck, Franco, Escopeta, Rifle) y proyectiles (Arco Compuesto, Ballesta, Dardos/Flechas Tranq, Boleadoras, Cohetes) tanto contra jugadores como contra dinos en movimiento, con validación estricta anti-wallhack (línea de visión real), tope de rebobinado (220 ms) y cono de mira del servidor.",
              en: "Added a server-side lag-compensation engine in ZRegulator for hitscan firearms (Longneck, Fab Sniper, Shotgun, Rifle) and projectiles (Compound Bow, Crossbow, Tranq Arrows/Darts, Bolas, Rockets) against both moving players and dinos, backed by strict anti-wallhack Line-of-Sight raycasts, a 220ms rewind cap, and server view-cone validation.",
              ja: "ZRegulatorにサーバー側ラグ補正エンジンを導入。ヒットスキャン銃器（ライフル・スナイパー・ショットガン等）および弾道系（コンパウンドボウ・クロスボウ・麻酔矢・ボーラ・ロケット）の対プレイヤー＆対恐竜の命中判定を改善。厳格な射線チェック（壁抜き防止）・最大220ms補正上限・視点角検証で不正利用も完全に防止します。"
            }
          },
          {
            tag: { es: "Retroceso", en: "Recoil", ja: "反動軽減" },
            title: {
              es: "Reducción de Retroceso (Recoil) y Dispersión en Armas Cómodas",
              en: "Reduced Weapon Recoil & Firing Spread",
              ja: "主要銃器の反動（リコイル）＆拡散軽減"
            },
            detail: {
              es: "El Rifle de Asalto, Rifle Francotirador Fabricado, Pistola Fabricada, Escopeta Pump y Pistola Simple ahora tienen menor dispersión en ráfagas y control de retroceso real al equiparlas (sin requerir mod de cliente), haciendo el combate a pie mucho más cómodo y disfrutable.",
              en: "Assault Rifle, Fabricated Sniper, Fabricated Pistol, Pump Shotgun, and Simple Pistol now feature reduced burst spread and real recoil control while equipped (no client mod required), making on-foot gunplay much smoother and more enjoyable.",
              ja: "アサルトライフル・セミオートスナイパー・ファブリケートピストル・ポンプアクションショットガン・ピストルの射撃拡散と反動を軽減（クライアントMOD不要）。地上戦の撃ち合いが格段に快適になりました。"
            }
          }
        ]
      },
      {
        category: "events",
        tone: "gold",
        title: {
          es: "Mejoras y Correcciones del Coliseo (ZColosseum)",
          en: "Colosseum Upgrades & Fixes (ZColosseum)",
          ja: "コロシアム改善＆不具合修正（ZColosseum）"
        },
        items: [
          {
            tag: { es: "Nuevo 2v2", en: "New 2v2", ja: "新モード2v2" },
            title: {
              es: "Nuevo Modo 2v2 (Armas y Dinos) + Monturas Corregidas y Cámara Primitiva",
              en: "New 2v2 Mode (Weapons & Dinos) + Fixed Saddles & Primitive Camera",
              ja: "2v2モード（武器＆恐竜）新設＋サドル修正＆プリミティブカメラ"
            },
            detail: {
              es: "Ya puedes abrir duelos 2v2 (/duelo 2v2 y /duelo dinos2v2 con 1 dino pesado + 1 ágil por equipo). Además corregimos las monturas de Deinonychus y Ravager para que siempre aparezcan equipadas y cambiamos el Dron Tek de las gradas por una Cámara Primitiva de fotografías.",
              en: "You can now start 2v2 duels (/duel 2v2 and /duel dinos2v2 with 1 heavy + 1 agile dino per team). We also fixed Deinonychus and Ravager saddles so every dino spawns properly saddled, and replaced the Tek Scout Drone in the stands with a Primitive Photo Camera.",
              ja: "2v2決闘（/duel 2v2 および大型1体＋機動型1体の /duel dinos2v2）に対応！さらにデイノニクス＆ラベジャーのサドル不具合を修正し、観戦席での配布アイテムをテックドローンからプリミティブカメラへ変更しました。"
            },
            cmd: "/duelo 2v2"
          },
          {
            tag: { es: "Clima y Kits", en: "Climate & Kits", ja: "気候＆無限キット" },
            title: {
              es: "Clima Neutro, Limpieza de Debuffs, Munición Infinita y Armas Irrompibles",
              en: "Neutral Climate, Debuff Purge, Infinite Ammo & Unbreakable Duel Weapons",
              ja: "気候無効化・デバフ浄化・無限弾薬＆武器破損防止"
            },
            detail: {
              es: "Dentro del Coliseo el clima ahora es neutro (cero daño ni sed/hambre por calor o frío extremo), se purgan automáticamente huesos rotos y debuffs fuera de pelea, y cada duelo inicia al 100 % de vida, estamina, comida y agua. En duelos de armas, boleadoras, cohetes, munición y consumibles del kit son infinitos y las armas no se rompen durante el combate (con consumo cero cuando la arena está vacía).",
              en: "Inside the Colosseum climate is now neutral (zero extreme heat/cold damage or accelerated drain), broken bones and residual debuffs are purged automatically, and every duel starts at 100% HP, Stamina, Food, and Water. In weapon duels, bolas, rockets, ammo, and kit consumables stay infinite and weapons stay unbreakable (zero-overhead when the arena is empty).",
              ja: "コロシアム内は常時気候ニュートラル（猛暑・極寒ダメージや水分消耗なし）になり、骨折やデバフを自動浄化＆全ステータス100%で試合開始。武器戦ではボーラ・ロケット・弾薬・回復が無限＆武器耐久が減らない仕様へ進化しました（無人時は処理ゼロの軽量設計）。"
            }
          },
          {
            tag: { es: "Balance Dinos", en: "Dino Balance", ja: "恐竜バランス" },
            title: {
              es: "Control de Daño PvP de Dinos (Fin al One-Shot del Rinoceronte)",
              en: "Arena Dino PvP Damage Cap (No More Woolly Rhino One-Shots)",
              ja: "アリーナ恐竜ダメージ上限（サイのワンパン修正）"
            },
            detail: {
              es: "Los ataques cargados de dinos en la Arena (como el cuernazo del Woolly Rhino) ahora tienen un tope equilibrado por impacto (28 % de vida máx. contra dinos y 35 % contra jugadores): siguen premiando cargar el golpe con mucho daño, pero nunca matan de un solo toque.",
              en: "Charged dino attacks in the Arena (like the Woolly Rhino horn) are now capped per hit (28% max HP vs dinos, 35% vs players): charging still hits hard and feels rewarding, without ever one-shotting.",
              ja: "アリーナ内の恐竜のチャージ攻撃（ケブカサイの突進など）に1撃上限（対恐竜28%・対プレイヤー35%）を導入。チャージ攻撃の爽快な大ダメージは残しつつ、一撃死を防ぎます。"
            }
          },
          {
            tag: { es: "Igualdad Total", en: "Equal Stats", ja: "完全平等ステ" },
            title: {
              es: "Normalización Total de Stats de Jugadores en la Arena (750 HP)",
              en: "Full Player Stat Normalization Inside the Arena (750 HP)",
              ja: "アリーナ内の全プレイヤーステータス完全統一（HP750）"
            },
            detail: {
              es: "Al entrar a combatir en el Coliseo, todos los jugadores reciben exactamente los mismos atributos (750 Vida, 300 Estamina, 130 % Velocidad, 130 % Melee, 40 Fortaleza, 1,000 Peso y 200 Torpor máx.) para que gane la habilidad y no el nivel del personaje. Los 750 HP están calibrados con el nuevo balance para combates rápidos y emocionantes (2-5 impactos según arma, sin 1-shots). Al salir se restauran tus stats reales al 100 %.",
              en: "Upon entering a Colosseum match, all players receive identical stats (750 HP, 300 Stamina, 130% Speed, 130% Melee, 40 Fortitude, 1,000 Weight, and 200 max Torpor) so pure skill decides every fight. 750 HP is tuned to the new PvP balance for fast, punchy duels (2-5 clean hits depending on weapon, zero one-shots). Your real stats are 100% restored on exit.",
              ja: "コロシアム対戦時は全プレイヤーのステータスを完全統一（HP750・スタミナ300・移動速度130%・近接130%・忍耐力40・重量1000・気絶上限200）。キャラ育成差をなくし純粋な腕前勝負を実現しつつ、新PvPバランスに合わせてテンポ良く決着する設計です（終了時に元のステータスへ100%復元）。"
            }
          }
        ]
      },
      {
        category: "events",
        tone: "purple",
        title: {
          es: "Valhalla 100 % Terrestre + Anti-Campeo y Mega Recompensas de Puntos",
          en: "100% Ground-Combat Valhalla + Anti-Camping & Mega Point Rewards",
          ja: "ヴァルハラ完全地上戦化＋放置対策＆ポイント報酬超大幅増額"
        },
        items: [
          {
            tag: { es: "Sin Tek ni Vuelo", en: "Ground Only", ja: "地上戦限定" },
            title: {
              es: "Trajes Tek Deshabilitados y Lista Blanca Estricta de Dinos Terrestres",
              en: "Tek Suits Disabled & Strict Ground-Dino Whitelist",
              ja: "テック装備禁止＆地上恐竜ホワイトリスト制"
            },
            detail: {
              es: "Dentro del domo de Valhalla quedan prohibidos todos los Trajes Tek (se desequipan de vuelta a tu inventario al entrar y no se pueden equipar dentro) y TODOS los dinos voladores, planeadores o fuera de la lista terrestre permitida (incluso si se intentan sacar de Cryopod dentro).",
              en: "Inside the Valhalla dome, all Tek Armor pieces are disabled (auto-unequipped safely back to inventory and blocked from equipping) and ALL flyers, gliders, and unlisted dinos are banned (even if deployed from Cryopods inside).",
              ja: "ヴァルハラドーム内ではテック装備が全面禁止（自動でインベントリへ収納＆装備不可）となり、すべての飛行恐竜・滑空系・許可リスト外の恐竜も進入・クライオ展開不可となります。"
            }
          },
          {
            tag: { es: "Mega Puntos", en: "Mega Rewards", ja: "超増額報酬" },
            title: {
              es: "Recompensas de Puntos Multiplicadas + Combate Activo Obligatorio y Caza GPS",
              en: "Massively Boosted Point Rewards + Active Combat Requirement & Streak Bounty GPS",
              ja: "ポイント報酬超増額＋戦闘参加必須ルール＆連勝GPS賞金首"
            },
            detail: {
              es: "Escalamos los premios de Valhalla a lo grande para que ningún jugador se lo quiera perder: 15,000 pts base por Kill PvP (30,000 en Fase 2 y 45,000 en Fase 4) + bono del 8 % de la riqueza del rival abatido (hasta +25,000 pts extra, SIN restar puntos al jugador que muere), +15,000 pts por cortar racha (con caza GPS en racha 3+), 2,500-5,000 pts/min por combate activo (requiere acción en los últimos 90 s), 4,000 pts por Altar c/30 s, 50,000 pts por derrotar al Guardián y 120,000 / 75,000 / 50,000 pts al Podio (#1-#3).",
              en: "We scaled Valhalla payouts sky-high so nobody can afford to miss it: 15,000 base pts per PvP Kill (30,000 in Phase 2 & 45,000 in Phase 4) + an 8% bonus of the slain rival's point wealth (up to +25,000 extra pts, WITHOUT deducting any points from the dying player), +15,000 pts Shutdown bounty (with GPS alert at 3+ streak), 2,500-5,000 pts/min for active combat (requires action within 90s), 4,000 pts per Altar/30s, 50,000 pts for slaying the Guardian, and 120,000 / 75,000 / 50,000 pts for the Podium (#1-#3).",
              ja: "ヴァルハラ報酬を最大級にスケールアップ！PvPキル基本15,000pt（フェーズ2は30,000pt、フェーズ4は45,000pt）＋倒した相手の所持ポイント8%相当のボーナス（最大+25,000pt・死亡側のポイント減少なし）、連勝阻止+15,000pt（3連勝以上でGPS公開）、戦闘参加必須の毎分2,500〜5,000pt、祭壇4,000pt/30秒、ボス撃破50,000pt、表彰台120,000 / 75,000 / 50,000pt！"
            },
            cmd: "/valhalla"
          }
        ]
      },
      {
        category: "economy",
        tone: "cyan",
        title: {
          es: "Balance de Raideos y Economía Renovada (ZShop, ZBaseQoL, ZRegulator)",
          en: "Raid Balance & Economy Overhaul (ZShop, ZBaseQoL, ZRegulator)",
          ja: "レイドバランス＆経済システム刷新（ZShop・ZBaseQoL・ZRegulator）"
        },
        items: [
          {
            tag: { es: "Anti-Spam /fill", en: "Anti-Spam /fill", ja: "/fill制限" },
            title: {
              es: "Bloqueo de /fill por 30 Minutos Renovables en Raideo y 3 Minutos en PvP",
              en: "/fill Blocked for 30 Renewable Minutes Under Raid & 3 Minutes in PvP",
              ja: "レイド被弾時30分更新制＆PvP時3分間の/fillロック"
            },
            detail: {
              es: "Ahora /fill, /llenar y /torretas quedan bloqueados durante 30 minutos renovables cada vez que una estructura o dino de tu tribu recibe daño enemigo en raideo, y 3 minutos al entrar en combate PvP (además del bloqueo por enemigo cercano). Durante un asedio real, recargar torretas vuelve a ser manual.",
              en: "/fill and /turrets are now locked for 30 renewable minutes whenever any tribe structure or dino takes enemy raid damage, plus 3 minutes on personal PvP combat (in addition to enemy proximity blocking). During a real siege, turret refilling is manual again.",
              ja: "レイド中にトライブの建築物や恐竜が敵からダメージを受けると30分間（被弾ごとにリセット）、PvP戦闘時は3分間、/fill・/turretsがロックされます。攻城戦中のタレット補充は手動勝負になります。"
            }
          },
          {
            tag: { es: "Stacks y Fuel", en: "Stacks & Fuel", ja: "スタック＆燃料" },
            title: {
              es: "Control de Spam de Estructuras + Consumo de Combustible Vanilla (1.0x)",
              en: "Structure Spam Stack Control + Vanilla Fuel Consumption (1.0x)",
              ja: "建築スパム防止スタック調整＆燃料消費1.0倍（標準化）"
            },
            detail: {
              es: "Reducimos los stacks de estructuras de Metal/Tek (cimientos, paredes, techos, pilares y puertas a 25, torretas, marcos Dino/Behemoth, bóvedas y generadores a 5) y recursos base de construcción a 2,500 para frenar el spam instantáneo en defensa sin afectar la comodidad del farmeo x15. Además, el consumo de combustible vuelve al valor estándar 1.0x.",
              en: "Lowered Metal/Tek structure stacks (foundations, walls, ceilings, pillars & doors to 25, turrets, Dino/Behemoth gates, vaults & generators to 5) and core building resources to 2,500 to curb instant defense spam while keeping x15 farming smooth. Fuel consumption is also restored to standard 1.0x.",
              ja: "防衛時の建築スパムを防ぐため、金属/テック建築スタックを25、タレット・ゲート・金庫・発電機を5、主要建築素材を2,500に調整（x15採集の快適さは維持）。燃料消費速度も標準の1.0倍に戻しました。"
            }
          },
          {
            tag: { es: "Demoledores", en: "Siege Dinos", ja: "攻城恐竜強化" },
            title: {
              es: "Buff Equilibrado Contra Estructuras: Mek, Arthropleura y Demoledores",
              en: "Balanced Structure-Damage Buff: Mek, Arthropleura & Siege Dinos",
              ja: "対建築物ダメージ強化：MEK・アースロプレウラ等"
            },
            detail: {
              es: "Eliminamos el nerf del 50 % que arrastraba la Arthropleura y añadimos multiplicadores exclusivos contra estructuras enemigas en ZRegulator: Mek 1.85x, Arthropleura 1.65x, Magmasaur 1.50x, Exo-Mek 1.50x y Golem de Roca 1.40x. Limpiar spam de cimientos ahora es ágil sin tocar el tanqueo contra torretas ni el daño PvP.",
              en: "Removed the legacy 50% nerf on Arthropleura and added dedicated enemy-structure damage multipliers in ZRegulator: Mek 1.85x, Arthropleura 1.65x, Magmasaur 1.50x, Exo-Mek 1.50x, and Rock Elemental 1.40x. Clearing foundation spam is now fast without altering turret soaking or PvP damage.",
              ja: "アースロプレウラの旧50%弱体化を撤廃し、ZRegulatorに対敵建築物専用倍率を導入（MEK 1.85倍・アースロ1.65倍・マグマサウルス1.50倍・エクソMEK 1.50倍・ロックエレメンタル1.40倍）。タレットタンク性能や対人火力は維持したまま、土台処理が快適になります。"
            }
          },
          {
            tag: { es: "Economía ZShop", en: "ZShop Economy", ja: "ショップ経済刷新" },
            title: {
              es: "Nueva Economía Sin Caps + Polímero Duro Premium + Maewing Nvl 150 en Tienda",
              en: "Rebalanced Cap-Free Economy + Premium Hard Polymer + Maewing Lvl 150 Added",
              ja: "上限なし新経済バランス＋ポリマー高価買取＆メイウィングLv150追加"
            },
            detail: {
              es: "Eliminamos los materiales básicos de construcción (M4-M10) de la tienda para acabar con el spam comprado y alineamos todos los precios a la economía real sin caps ni trabas. El Polímero Duro (R8) ahora paga 3,000 pts por cada 200 uds (15,000 pts por 1,000), los Artefactos suben a 3,000-5,000 pts, los puntos pasivos suben a 350-600 c/15 min, todos los Kits (/kit 1-4) ahora se recargan automáticamente cada 20 minutos hasta 2 usos gratis y añadimos al Maewing Nodriza Nvl 150 (D19) por 15,000 pts.",
              en: "Removed basic building materials (M4-M10) from the shop to stop bought raid-spam and re-aligned all shop & sell prices to a cap-free, chill progression economy. Hard Polymer (R8) now pays 3,000 pts per 200 (15,000 pts per 1,000), Artifacts pay 3,000-5,000 pts, passive points rise to 350-600 per 15m, all Kits (/kit 1-4) now auto-recharge every 20 minutes up to 2 free uses, and Maewing Lvl 150 (D19) is now available for 15,000 pts.",
              ja: "ショップから基本建築素材（M4〜M10）を削除し、全価格を上限なしの快適な新経済へ最適化。ハードポリマー（R8）の買取を200個＝3,000pt（1,000個で15,000pt）へ大幅強化、アーティファクトも3,000〜5,000ptへ増額。さらに全キット（/kit 1〜4）が20分ごとに最大2回分まで自動チャージされるようになり、要望の多かったメイウィングLv150（D19）を15,000ptで追加しました。"
            },
            cmd: "/buy D19"
          },
          {
            tag: { es: "UX Minimalista", en: "Minimal UX", ja: "超シンプル操作" },
            title: {
              es: "Rediseño Total de Comandos: Menú /m, Tienda /s 1..4, Venta /v en 1 Clic y Coliseo Unificado /a",
              en: "Complete Command UX Overhaul: /m Quick Menu, /s 1..4 Shop, 1-Step /v Auto-Sell & Unified /a Colosseum",
              ja: "コマンドUX全面刷新：/m短縮メニュー・/s 1〜4ショップ・/v一括売却・/aコロシアム統合"
            },
            detail: {
              es: "Rediseñamos todos los comandos para que sean ultra-rápidos e intuitivos (conservando 100 % los comandos viejos y /yes /no): /m abre un menú limpio de 6 líneas con todos los esenciales (/s 1..4 tienda por página fija, /b <num o nombre> compra directa, /v vende TODO tu inventario en 1 línea, /k kits, /p puntos, /ml maxear dino, /c curar, /mk mercado, /mis misiones, /e entregar, /r radar, /d mis dinos GPS, /f llenar torretas) y /a unifica todo el Coliseo en un solo comando inteligente (TP, unirse, abrir duelo, retar y apostar).",
              en: "Rebuilt all player commands to be ultra-clean and effortless (keeping 100% legacy compatibility and /yes /no prompts): /m opens a clean 6-line quick menu with every essential (/s 1..4 fixed-category shop pages, /b <num or name> instant buy, /v 1-step auto-sell all inventory, /k kits, /p points, /ml max dino, /c heal, /mk market, /mis missions, /e deliver, /r radar, /d my dinos GPS, /f fill turrets), and /a unifies the entire Colosseum into one smart command (TP, auto-join, open duel, challenge & bet).",
              ja: "全プレイヤーコマンドを直感的な短縮体系へ刷新（旧コマンド＆/yes /noは100%維持）：/m で主要機能6行メニューを表示（/s 1〜4固定カテゴリ店・/b 番号/名前購入・/v インベントリ一括売却・/k キット・/p ポイント・/ml 恐竜LvMAX・/c 回復・/mk 市場・/mis ミッション・/e 納品・/r レーダー・/d 恐竜GPS・/f タレット補充）、さらに /a 1つでコロシアム全操作を統合しました。"
            },
            cmd: "/m"
          },
          {
            tag: { es: "Tienda Limpia", en: "Clean Shop", ja: "ショップ厳選" },
            title: {
              es: "Tienda 100 % Exclusiva/PvP + Spawns de Giga, Carcha y Golem Tameable + Nerf PvP al Shadowmane",
              en: "100% Exclusive/PvP Shop + Giga, Carcha & Tameable Golem Spawns + Shadowmane PvP Nerf",
              ja: "ショップ限定品厳選＋ギガ/カルカロ/ゴーレム湧き改善＋シャドウメインPvP弱体化"
            },
            detail: {
              es: "Simplificamos la tienda a 44 artículos 100 % exclusivos de otros DLCs, equipamiento PvP y dependencias obligatorias de tameo/crianza (Veneno Nameless, Ámbar Gris, Cristal Primigenio, Cestas de Pesca, Madera Fúngica y Gemas/Gas Aberration), retirando todos los dinos e ítems que ya se consiguen en Ragnarok y eliminando al Astrodelphis. A cambio, reorganizamos los spawns del mapa (cada dino DLC en una sola zona bien definida, Ice/Crystal Wyverns sin sobrepoblación, Giga/Carcha/Golem tameable reforzados y Dino Wipe automático cada 4 h), subimos el nivel máximo base del personaje a 130 con TODOS los engramas Tek/DLC desbloqueados, renovamos los premios de Valhalla (sin Desmodus ni Astrodelphis, entran Fenrir y Astrocetus Nvl 450 + Maewing Mítico) y aplicamos un nerf equilibrado al Shadowmane (-35 % de daño solo en PvP).",
              en: "Trimmed the shop down to 44 clean items: exclusively cross-DLC dinos, PvP gear, and required taming/raising dependencies (Nameless Venom, Ambergris, Primal Crystal, Fish Baskets, Fungal Wood, Aberration Gems/Gas), removing everything farmable/tameable in Ragnarok and dropping Astrodelphis. In return, we reorganized map spawns (one dedicated zone per DLC dino, trimmed Ice/Crystal Wyvern overpopulation, boosted Giga/Carcha/tameable Golem, and 4h auto wild dino wipes), raised the base character level cap to 130 with ALL Tek/DLC engrams unlocked, refreshed Valhalla dino prizes (removed Desmodus & Astrodelphis, added Fenrir & Astrocetus Lvl 450 + Mythic Maewing), and applied a balanced PvP-only Shadowmane nerf (-35% PvP damage).",
              ja: "ショップを他DLC限定恐竜・PvP装備・必須素材のみの全44品目へ厳選（アストロデルフィス撤去）。マップ湧きを再編し（各DLC恐竜を1エリア集約・アイス/クリスタルワイバーン過密解消・ギガ/カルカロ/ゴーレム改善・4時間ごと自動ワイプ）、キャラクターの基本最大レベルを130へ引き上げて全テック/DLCエングラムを解放！さらにヴァルハラ報酬からデスモダス＆アストロデルフィスを撤去し、フェンリル＆アストロセタスLv450＋神話メイウィングを追加、シャドウメインはPvP限定ダメージ-35%へ調整しました。"
            }
          },
          {
            tag: { es: "Colores 1:1", en: "1:1 Colors", ja: "染色1:1同期" },
            title: {
              es: "Paleta de Colores de Dinos (/color) 100 % Sincronizada entre la Web y el Servidor",
              en: "Dino Paint Palette (/color) 100% Synced Between Website & Server",
              ja: "恐竜カラーパレット（/color）をWebとサーバー間で100%完全同期"
            },
            detail: {
              es: "Corregimos los 100 IDs de color (1-100) en la paleta web extrayéndolos directamente de los archivos oficiales del juego (ColorDefinitions), eliminando el desfase que pintaba colores erróneos (como #82 BlackSands en lugar de #68 DeepPink). Además, /color en ZMarket ahora persiste y replica el color al instante y muestra en pantalla el nombre oficial del color aplicado.",
              en: "Rebuilt all 100 dino color IDs (1-100) on the website directly from the server's official game data (ColorDefinitions), fixing mismatched swatches (such as #82 BlackSands showing as pink instead of #68 DeepPink). /color in ZMarket now also persists and replicates the paint immediately and displays the official color name applied.",
              ja: "Webの恐竜カラーパレット全100色（ID 1〜100）をサーバー実データ（ColorDefinitions）と1:1完全同期し、ピンク選択時に黒（#82 BlackSands）になる等のズレを解消（本物のDeepPinkは#68）。さらにZMarketの /color で即時同期・永続化と適用カラー名の表示に対応しました。"
            },
            cmd: "/color 0 68"
          },
          {
            tag: { es: "Eventos & Cajas", en: "Events & Crates", ja: "イベント＆宝箱刷新" },
            title: {
              es: "Reestructuración Total de Eventos: Cajas Misteriosas (/cj), Reliquia Maldita, Zonas Calientes (/z), 3 Bóvedas +10k y Baja Directa PvP",
              en: "Full Event Overhaul: Mystery Crates (/cj), Cursed Relic, Hot Zones (/z), 10k Vaults & Direct PvP Kills",
              ja: "イベント全面刷新：ミステリークレート(/cj)・呪いの遺物・ホットゾーン(/z)・3大金庫強化＆直接PvP報酬"
            },
            detail: {
              es: "Eliminamos los eventos obsoletos (Miniboss, King of the Hill y Racha de Kills) para dar paso a un ciclo 100 % activo y adictivo: (1) Nuevo sistema de Cajas Misteriosas (/cj abrir) en 4 rarezas (Común, Rara, Épica y Legendaria) con puntos, Elemento equilibrado (15-30 hasta 150-200 en Legendaria), planos PvP/Tek, estructuras Tek, Mek/Skiff y dinos reproducibles, (2) Nuevo evento PvP Reliquia Maldita (El Portador): sobrevive 10 min sin TP mientras se anuncia tu GPS cada 30 s - si alguien te mata, roba la reliquia y el reloj se reinicia desde cero - premio masivo de 30,000 pts + 2 Legendarias + 2 Épicas + 150 Elemento, (3) 3 Bóvedas mejoradas con +10,000 pts, 2 Cajas Misteriosas (25 % upgrade a Legendaria), 40-75 Elemento y 2 planos PvP top, (4) Dinos de Élite renovados con 10 dinos top PvP 100 % tameables y reproducibles (Giga, Carcha, Shadowmane, Managarmr, Snow Owl, Stego, Maewing, Velonasaur, Thyla y Rex), dejando en la tienda solo Titanes y dinos exclusivos no tameables, (5) Zonas Calientes rotativas cada 45 min (/z) con +400 pts por actividad y Cajas, (6) Baja Directa PvP (+1,500 pts + 35 % Caja desde la 1.ª baja con enfriamiento de 10 min por víctima), (7) Optimización anti-congelamiento al spawnear eventos (pre-carga gradual de assets, spawn escalonado de Bóvedas y escritura asíncrona), y todos los participantes activos de Valhalla ahora reciben 2 Cajas Legendarias + 1 Épica por igual.",
              en: "Removed obsolete events (Mini-Boss, KOTH, and Kill Streaks) in favor of an addictive PvP-driven loop: (1) New Mystery Crates (/cj open) across 4 rarities (Common, Rare, Epic, Legendary) dropping points, balanced Element (15-30 up to 150-200 in Legendary), PvP/Tek blueprints, Tek structures, Mek/Skiff jackpots, and breedable dinos, (2) New PvP Event Cursed Relic (The Carrier): survive 10 full minutes with teleports blocked while your GPS broadcasts every 30s - if killed, the killer steals it and the timer resets from zero - rewarding 30,000 pts + 2 Legendary + 2 Epic Crates + 150 Element, (3) Upgraded 3 Supply Vaults granting +10,000 pts, 2 Mystery Crates (25% Legendary upgrade), 40-75 Element, and 2 high-tier PvP blueprints, (4) Elite Wild Dinos trimmed to 10 top PvP breedable/tameable dinos (Giga, Carcha, Shadowmane, Managarmr, Snow Owl, Stego, Maewing, Velonasaur, Thyla, Rex), leaving only Titans and non-tameable exclusives in the shop, (5) Rotating Hot Zones every 45m (/z) awarding +400 active pts and Crate drops, (6) Direct PvP Kill rewards (+1,500 pts + 35% Crate chance from kill #1 with a strict 10-min per-victim cooldown), (7) Anti-freeze event spawn optimization (gradual blueprint pre-warm, staggered Vault spawns, and async disk I/O), plus all active Valhalla participants now equally earn 2 Legendary + 1 Epic Mystery Crates.",
              ja: "不人気イベント（ミニボス・KOTH・連続キル）を廃止し、PvPと周回が熱い新サイクルへ刷新：(1) 4レア度のミステリークレート（/cj open）導入（ポイント・適正エレメント最大150〜200・PvP/Tek設計図・Mek/Skiff・繁殖可能恐竜）；(2) 新PvPイベント『呪いの遺物』：TP不可＆30秒ごとGPS公開で10分間生存（倒されると強奪されタイマー0からリセット）、達成で30,000pt＋レジェンダリー2箱＋エピック2箱＋エレメント150；(3) 3大金庫を+10,000pt＋クレート2箱＋エレメント40〜75へ大幅強化；(4) エリート恐竜をPvP主力10種（繁殖可能）へ厳選し、ショップはタイタンと限定種のみへ整理；(5) 45分ごとに回転するホットゾーン（/z）で活動ボーナス＆箱ドロップ；(6) 初回キルから即+1,500pt＆35%クレートの直接PvP報酬（同一対象10分CD）；(7) イベント湧き時のフリーズ対策（事前キャッシュ・段階スポーン・非同期I/O）；さらにヴァルハラ参加者全員へ均等にレジェンダリー2箱＋エピック1箱を付与！"
            },
            cmd: "/cj"
          },
          {
            tag: { es: "Establo Valhalla", en: "Valhalla Stable", ja: "ヴァルハラ厩舎" },
            title: {
              es: "Nuevo Establo Rápido de Valhalla (7 Slots): /vg, /vt y /vb sin Cryopods ni Cryo Sickness",
              en: "New Valhalla Fast Battle Stable (7 Slots): /vg, /vt & /vb with Zero Cryo Sickness",
              ja: "ヴァルハラ高速バトル厩舎（7枠）新設：/vg・/vt・/vb でクライオ不要の即出撃"
            },
            detail: {
              es: "Eliminamos la fricción de volver a base tras morir en Valhalla: monta tus dinos terrestres permitidos en base y vincúlalos con /vg 1 a /vg 7. Durante Valhalla, desde la Zona Segura PvE de preparación escribe /vt para traer al instante a tus pies tu siguiente dino vivo (o /vt 1..7 y /vt ver), sin usar Cryopods ni esperar Cryo Sickness. Al terminar o en el intermedio, escribe /vb para devolver tus dinos vivos a su lugar exacto en base.",
              en: "Removed the downtime of running back to base after dying in Valhalla: ride your allowed ground dinos at base and link them with /vg 1 to /vg 7. Inside the Valhalla Prep SafeZone, type /vt to instantly summon your next live dino next to you (or /vt 1..7 and /vt list) with zero Cryopods or Cryo Sickness. Type /vb afterward to safely return your live dinos back to their original base spots.",
              ja: "ヴァルハラでの死亡後に拠点へ戻る手間を解消！拠点で許可恐竜に騎乗して /vg 1〜7 で最大7枠まで登録しておけば、ヴァルハラ安全地帯から /vt だけで次の生存恐竜を即座に呼び出せます（クライオポッド・クライオ酔い不要）。終了後は /vb で元の拠点位置へ安全に帰還可能です。"
            },
            cmd: "/vt"
          },
          {
            tag: { es: "Dinos Clásicos", en: "Classic Dinos", ja: "クラシック恐竜強化" },
            title: {
              es: "Rebalanceo Integral de 39 Dinos Clásicos y DLC + Spawns en Ragnarok + Lista Completa de 42 Dinos de Valhalla",
              en: "Full Rebalance of 39 Classic & DLC Dinos + Ragnarok Spawns + Complete 42-Dino Valhalla Whitelist",
              ja: "クラシック＆DLC恐竜39種総合強化＋ラグナロク湧き追加＋ヴァルハラ許可42種完全リスト"
            },
            detail: {
              es: "Revivimos 39 especies clásicas y de DLC domesticadas en todo el mapa y en Valhalla (excluyendo soakers como Stego y Trike, voladores, Tek y Shadowmane) con calibración individual de Daño solo en PvP (sin tocar estructuras ni PvE), Vida, Estamina y Velocidad (incluyendo buff extra al Thorny Dragon y tope anti-one-shot del 65 % HP al Woolly Rhino). Dinos DLC salvajes en Ragnarok: Ferox (Nieve), Velonasaur (Dunas), Dinopithecus (Secuoyas), Andrewsarchus y Ravager (Montañas), Bloodstalker y Karkinos (Pantano) y Roll Rat (Cañón Central), en la tienda (/s) ahora tienes Deinonychus Nvl 450 reproducible, Basilisk, 100x Blood Packs y 20x Miel de Abeja. Lista completa de 42 dinos permitidos en Valhalla - Movilidad/Desmonte: Kaprosuchus, Thylacoleo, Megaloceros, Terror Bird, Raptor, Sabertooth, Procoptodon, Gallimimus, Deinonychus, Ravager, Bloodstalker, Iguanodon y Microraptor, Artillería/Veneno/Torpor: Chalicotherium, Arthropluera, Basilisk, Thorny Dragon, Beelzebufo, Velonasaur, Dinopithecus, Equus y Megalania, Comandantes/Luchadores/Emboscada: Yutyrannus, Allosaurus, Megalosaurus, Therizinosaurus, Woolly Rhino, Dire Bear, Carnotaurus, Baryonyx, Spinosaurus, Direwolf, Ferox, Andrewsarchus, Roll Rat, Karkinos, Mantis, Purlovia y Sarcosuchus, Apoyo clásico: Rex, Daeodon y Megatherium.",
              en: "Revived 39 tamed classic & DLC species server-wide and inside Valhalla (excluding soakers like Stego & Trike, flyers, Tek, and Shadowmane) with individual tuning for PvP-only Damage (structures and PvE untouched), Health, Stamina, and Speed (including an extra boost for Thorny Dragon and a 65% max-HP anti-one-shot cap on Woolly Rhino). Wild DLC spawns on Ragnarok: Ferox (Snow), Velonasaur (Dunes), Dinopithecus (Redwoods), Andrewsarchus & Ravager (Mountains), Bloodstalker & Karkinos (Swamp), and Roll Rat (Central Canyon), the shop (/s) now stocks breedable Lvl 450 Deinonychus, Basilisk, 100x Blood Packs, and 20x Giant Bee Honey. Complete 42-dino Valhalla whitelist - Mobility/Dismount: Kaprosuchus, Thylacoleo, Megaloceros, Terror Bird, Raptor, Sabertooth, Procoptodon, Gallimimus, Deinonychus, Ravager, Bloodstalker, Iguanodon & Microraptor, Artillery/Venom/Torpor: Chalicotherium, Arthropluera, Basilisk, Thorny Dragon, Beelzebufo, Velonasaur, Dinopithecus, Equus & Megalania, Commanders/Brawlers/Ambush: Yutyrannus, Allosaurus, Megalosaurus, Therizinosaurus, Woolly Rhino, Dire Bear, Carnotaurus, Baryonyx, Spinosaurus, Direwolf, Ferox, Andrewsarchus, Roll Rat, Karkinos, Mantis, Purlovia & Sarcosuchus, Classic Support: Rex, Daeodon & Megatherium.",
              ja: "マップ全体＆ヴァルハラでクラシック＆DLC恐竜39種（テイム済み限定・建築/PvE影響なし・タンク/飛行/テック/シャドウメイン除外）のPvP火力・HP・スタミナ・速度を個別強化（ソーニードラゴン特別強化・サイ1撃65%上限）。ラグナロク野生湧き：フェロクス(雪山)、ヴェロナサウルス(砂丘)、ディノピテクス(レッドウッド)、アンドリューサルクス＆ラベジャー(山岳)、ブラッドストーカー＆カルキノス(沼地)、ロールラット(中央渓谷)。ショップ(/s)に繁殖可能デイノニクスLv450・バジリスク・血液パック100個・ハチミツ20個を追加。ヴァルハラ許可42種を完全公開！"
            }
          },
          {
            tag: { es: "Kit Valhalla", en: "Valhalla Kit", ja: "ヴァルハラ装備" },
            title: {
              es: "Entrega Automática de Equipo Ascendant Fijo y Consumibles PvP en Valhalla (Al Entrar y Cada 2 Min)",
              en: "Automatic Fixed-Stat Ascendant Gear & PvP Consumables in Valhalla (On Entry & Every 2 Min)",
              ja: "ヴァルハラ自動装備配布（固定値アセンダント防具・武器＆PvP消費アイテムを入場時＆2分毎）"
            },
            detail: {
              es: "Ahora cada vez que entres o regreses a Valhalla - y automáticamente cada 2 minutos mientras permanezcas en el evento - recibirás sin necesidad de traer nada: 2 sets completos de Flak Ascendant con estadísticas fijas equilibradas (260 de armadura y 420 de durabilidad por pieza, cero RNG roto), Arco Compuesto (245 %), Francotirador Fabricado (235 %), Escopeta Pump (230 %), Rifle Tek (220 % + 5 Elemento), Arpón con 6 Redes, toda su munición, 30 Medical Brews, 15 Energy Brews, 5 Cervezas y sopas PvP clásicas (Battle Tartare, Enduro Stew, Focal Chili, Calien Soup, Fria Curry, Lazarus Chowder y Lesser Antidote). Todos son ítems normales (cero planos) y si sobrevives y escapas te quedas con todo.",
              en: "Every time you enter or re-enter Valhalla - and automatically every 2 minutes while active in the event - you now receive a full combat loadout with zero prep required: 2 complete Ascendant Flak sets with fixed balanced stats (260 armor and 420 durability per piece, zero broken RNG), Compound Bow (245%), Fabricated Sniper (235%), Pump Shotgun (230%), Tek Rifle (220% + 5 Element), Harpoon Launcher with 6 Net Projectiles, full ammo, 30 Medical Brews, 15 Energy Brews, 5 Beer Jars, and classic PvP soups (Battle Tartare, Enduro Stew, Focal Chili, Calien Soup, Fria Curry, Lazarus Chowder, and Lesser Antidote). Strictly normal items (zero blueprints) and you keep everything if you survive and escape.",
              ja: "ヴァルハラ入場時・再入場時および2分ごとに、準備不要で完全PvPキットを自動支給：固定値アセンダントフラック2セット（防具260・耐久420でRNG暴走なし）、コンパウンドボウ（245%）、セミオートスナイパー（235%）、ポンプショットガン（230%）、テックライフル（220%＋エレメント5）、ハープーン＆ネット弾6発、各種弾薬、回復/スタミナ薬、ビール＆定番PvPスープ全種。すべて通常アイテム（設計図なし）で、生還すればそのまま持ち帰り可能！"
            }
          }
        ]
      }
    ]
  },
  {
    id: "v2.2",
    version: "v2.2",
    date: "2026-12-05",
    latest: false,
    badge: {
      es: "ESTRENO ESTE SABADO",
      en: "LAUNCHING THIS SATURDAY",
      ja: "今週土曜リリース"
    },
    title: {
      es: "Coliseo de Duelos y Torneos + Nueva Experiencia Sin Memorizar Comandos (/yes y /no) y Racha Acumulable 7+",
      en: "Colosseum Duels & Tournaments + Easier Experience Without Memorizing Commands (/yes & /no) & Day 7+ Streak",
      ja: "コロシアム決闘＆トーナメント＋コマンド暗記不要の新体験(/yes・/no)＆継続デイリーボーナス"
    },
    summary: {
      es: "Este sábado estrenamos dos grandes mejoras juntas: (1) el Coliseo oficial 100% vanilla con 7 modalidades (1v1/3v3 Armas, Dinos Azul vs Verde, FFA Armas, Bola Royale y Solo Garrote), equipos con nombre, apuestas de puntos (tope 10k) y Top Semanal, y (2) una experiencia mucho más fácil para que nadie memorice comandos: entregas PvE automáticas en Z-Market con /yes o /no, ficha única /yo, Racha Diaria automática que NO se reinicia al Día 7 y solo 4 comandos maestros (/yo, /kit, /shop, /arena).",
      en: "This Saturday we launch two major upgrades together: (1) the 100% vanilla official Colosseum with 7 modes (1v1/3v3 Weapons, Blue vs Green Dinos, FFA Weapons, Bola Royale & Club KO), named teams, point betting (10k cap) & Weekly Top, and (2) a streamlined player experience: auto-detected Z-Market PvE deliveries with /yes or /no, unified /me profile, auto-claimed Daily Streak that NEVER resets at Day 7, and just 4 master commands (/me, /kit, /shop, /arena).",
      ja: "今週土曜日、2大大型アップデートを同時公開！(1) 100%バニラ公式コロシアム全7モード・チーム作成・ポイント賭け・週間Top、(2) コマンド暗記不要の新体験：Z-Marketでの /yes・/no 自動納品、統合プロフィール /me、7日目以降も最大報酬が維持される自動デイリーボーナス、基本4コマンド（/me・/kit・/shop・/arena）へ刷新！"
    },
    sections: [
      {
        category: "events",
        tone: "gold",
        title: {
          es: "7 Modalidades de Combate (Ranking ELO y Amistoso)",
          en: "7 Combat Modes (Ranked ELO & Friendly)",
          ja: "全7種類の対戦モード（ランク戦＆フレンドリー戦）"
        },
        items: [
          {
            tag: { es: "1v1 / 3v3", en: "1v1 / 3v3", ja: "1v1 / 3v3" },
            title: {
              es: "Armas Primitivas Rotativas con Munición y Curas Abundantes",
              en: "Rotating Primitive Weapons with Abundant Ammo & Med Brews",
              ja: "弾薬＆回復たっぷり！武器ローテーション決闘"
            },
            detail: {
              es: "Todos pelean en igualdad total con armadura Flak teñida en Azul y Verde reales y presets rotativos balanceados (125%-140% de daño: Escopeta, Franco, Longneck, Rifle de Asalto, Arco Compuesto, Espada/Pica y Látigo). Todas las armas llegan cargadas - incluido el Arpón ya cargado con Red y la cantimplora llena - y colocadas automáticamente en tus teclas 1-0 para que solo entres a pelear.",
              en: "Everyone fights on a level playing field with bright Blue vs Green dyed Flak armor and balanced rotating presets (125%-140% damage: Pump Shotgun, Fab Sniper, Longneck, Assault Rifle, Compound Bow, Sword/Pike & Whip). Every weapon spawns pre-loaded - including the Harpoon pre-loaded with a Net Projectile and a full Canteen - and auto-placed on hotbar keys 1-0 so you just jump in and fight.",
              ja: "全員同一条件（青・緑の染色金属防具＋125%〜140%火力調整済みの武器ローテ）。すべての武器とネット弾装填済みのハープーン、水筒が自動でホットバー1〜0に配置された状態で開始するため、インベントリ整理なしで即バトル可能！"
            },
            cmd: "/duelo"
          },
          {
            tag: { es: "Dinos", en: "Dinos", ja: "恐竜戦" },
            title: {
              es: "Dinos de Combate Normalizados (Equipo Azul vs Equipo Verde)",
              en: "Normalized Combat Dinos (Blue Team vs Green Team)",
              ja: "ステータス統一の対戦恐竜（青チーム vs 緑チーム）"
            },
            detail: {
              es: "En 3v3 se generan 1 dino pesado rápido en espejo (Therizino, Dire Bear, Allosaurus, Woolly Rhino o Carno) + 2 dinos ágiles (Thylacoleo, Raptor, Sabertooth, Terror Bird, Direwolf, Deinonychus o Ravager) por lado, pintados Azul y Verde. Incluye regla suave de Ring-Out (3s) si suben a las escaleras, gana el equipo que elimine a todos los rivales.",
              en: "In 3v3, 1 mirrored fast heavy dino (Therizino, Dire Bear, Allosaurus, Woolly Rhino, or Carno) + 2 agile dinos (Thylacoleo, Raptor, Sabertooth, Terror Bird, Direwolf, Deinonychus, or Ravager) spawn per side in Blue vs Green. Includes a smooth 3s Ring-Out rule on the stairs, victory goes to the team that eliminates all opponents.",
              ja: "3v3では大型枠1体（テリジノ・ダイアベア・アロサウルス・サイ・カルノ）＋機動力枠2体（ティラコレオ・ラプトル・サーベル・テラーバード・ダイアウルフ・デイノニクス・ラベジャー）を青・緑でスポーン。階段上での3秒リングアウト制も導入。"
            },
            cmd: "/duelo dinos3v3"
          },
          {
            tag: { es: "Eventos Admin", en: "Admin Events", ja: "管理者イベント" },
            title: {
              es: "Modos Especiales FFA: Armas, Bola Royale y Solo Garrote (Sin Ranking)",
              en: "Special FFA Events: Weapons, Bola Royale & Club Knockout (Unranked)",
              ja: "特別FFAイベント：武器戦・ボーラ戦・こん棒気絶戦（ランク外）"
            },
            detail: {
              es: "Modos especiales organizados por administración sin afectar el ranking ELO (sin límite de participantes): en Bola Royale el primero que te atrapa con boleadora te elimina al instante, en Solo Garrote recibes un garrote irrompible y quien se duerme queda fuera.",
              en: "Special admin-hosted events that never affect Ranked ELO (no player cap): in Bola Royale getting bola'd eliminates you instantly, in Club Knockout everyone gets a high-durability club and falling unconscious eliminates you.",
              ja: "ランクに影響しない管理者主催の人数無制限特別イベント！ボーラ戦は絡められた瞬間に脱落、こん棒戦は気絶させられたら脱落。"
            },
            cmd: "/unirse"
          }
        ]
      },
      {
        category: "pvp",
        tone: "emerald",
        title: {
          es: "Seguridad Total, Equipos con Nombre, Apuestas y Cola Justa",
          en: "Zero Loot Loss, Custom Teams, Betting & Fair Queue",
          ja: "アイテム完全保護・カスタムチーム・賭け・公平キュー"
        },
        items: [
          {
            tag: { es: "Sin Pérdidas", en: "Safe Combat", ja: "完全保護" },
            title: {
              es: "Inventario 100% Seguro, Sin Caída de Bolsas y Duelos entre la Misma Tribu",
              en: "100% Safe Inventory, Zero Loot Drops & Same-Tribe Duels",
              ja: "所持品完全保護＆同トライブ同士の対戦に対応"
            },
            detail: {
              es: "Tu inventario, armadura y barra rápida se guardan de forma segura antes de entrar y se te devuelven completos al salir (incluso si te desconectas). Al caer eliminado vuelves automáticamente a las gradas sin soltar bolsa y puedes pelear contra compañeros sin salir de tu tribu real.",
              en: "Your inventory, armor, and hotbar are safely saved before entering and restored in full on exit (even if you disconnect). Eliminated players return straight to the stands with zero loot dropped, and you can fight tribemates without leaving your real tribe.",
              ja: "入場前に所持品・防具・ホットバーを安全に保存し、終了時に完全復元（切断時も自動復旧）。倒れてもバッグを落とさず観客席へ帰還し、トライブを抜けずに仲間同士で対戦可能です。"
            },
            cmd: "/arena"
          },
          {
            tag: { es: "Equipos & Apuestas", en: "Teams & Bets", ja: "チーム＆賭け" },
            title: {
              es: "Equipos Personalizados (/equipo), Apuestas de Puntos (Máx 10k) y Anti-Amaño",
              en: "Named Custom Teams (/team), Point Betting (10k Cap) & Anti-Fixing",
              ja: "オリジナルチーム(/team)・ポイント賭け(上限1万)・不正防止"
            },
            detail: {
              es: "Crea tu equipo con nombre (/equipo crear), invita amigos o ábrelo al público (/equipo abrir) para entrar juntos a 3v3 y competir en el Ranking Semanal. Los espectadores pueden apostar hasta 10,000 puntos durante la espera (3m en FFA, baja automáticamente a 60s cuando 1v1/3v3 se llena). Si alguien se deja ganar, el duelo se anula y se devuelven las apuestas.",
              en: "Create a named team (/team create), invite friends or open it to anyone (/team open) to queue together in 3v3 and climb the Weekly Ranking. Spectators can bet up to 10,000 points during the wait window (3m for FFA, auto-shortens to 60s when 1v1/3v3 fills). Match-fixing is automatically caught, annulling the match and refunding all bets.",
              ja: "名前付きチームを作成し3v3で週間上位を目指せます。観戦者は待機中に最大10,000ポイントを賭け可能（満員時は賭け時間60秒へ短縮）。不正行為は自動検知し無効化・全額返金します。"
            },
            cmd: "/apostar"
          }
        ]
      },
      {
        category: "qol",
        tone: "sky",
        title: {
          es: "Más Fácil que Nunca: Responde /yes o /no + Solo 4 Comandos Maestros",
          en: "Easier Than Ever: Just Reply /yes or /no + 4 Master Commands",
          ja: "さらに快適に：/yes・/no＆基本4コマンドで超シンプルに"
        },
        items: [
          {
            tag: { es: "Asistentes /1-/9", en: "Wizards /1-/9", ja: "案内メニュー /1-/9" },
            title: {
              es: "Asistentes Interactivos Paso a Paso en /duelo, /shop, /base y /misiones + Reto Directo /retar",
              en: "Step-by-Step Interactive Wizards for /duel, /shop, /base & /missions + Direct /challenge",
              ja: "/duel・/shop・/base・/missions の番号選択式ガイドメニュー＆直接対戦 /challenge"
            },
            detail: {
              es: "Ahora basta con escribir /duelo, /shop, /base o /misiones y responder con un número (/1, /2, /3... o /0 para cerrar): en /duelo eliges modalidad, Ranked o Casual y si es abierto al aire o reto directo con /retar <Jugador o Equipo> (aceptan con /yes), en /shop navegas categorías, páginas y compras x1/x5/x10 sin memorizar IDs.",
              en: "Simply type /duel, /shop, /base, or /missions and reply with a number (/1, /2, /3... or /0 to close): /duel walks you through mode, Ranked/Casual, and open match vs direct /challenge <Player or Team> (accepted with /yes), /shop lets you browse categories, pages, and buy x1/x5/x10 without memorizing item IDs.",
              ja: "/duel・/shop・/base・/missions と入力して番号（/1〜/9、/0で終了）を選ぶだけで操作可能！/duel ではモード・ランク/カジュアル・全体募集か /challenge で指名対戦まで対話形式で完結。/shop もカテゴリ選択から個数確認までID暗記不要で購入できます。"
            },
            cmd: "/duelo"
          },
          {
            tag: { es: "/yes y /no", en: "/yes & /no", ja: "/yes・/no" },
            title: {
              es: "Sistema Universal /yes y /no + Detección Automática en Z-Market",
              en: "Universal /yes & /no Prompts + Auto-Detection in Z-Market",
              ja: "共通 /yes・/no 確認＆Z-Market自動検知納品"
            },
            detail: {
              es: "Ya no tienes que memorizar decenas de comandos: al llevar un dino de misión PvE a Z-Market aparece un aviso automático y solo respondes /yes o /no. El mismo patrón universal funciona para reclamar kits gratis, aceptar invitaciones de equipo/duelos en el Coliseo y elegir tu idioma una sola vez en tu primer ingreso.",
              en: "No more memorizing dozens of commands: bringing a PvE mission dino into Z-Market triggers an automatic popup - just reply /yes or /no. The exact same universal flow works for claiming free kits, accepting Colosseum team/match invites, and picking your language once on first join.",
              ja: "大量のコマンド暗記は不要！PvEミッション恐竜をZ-Marketへ連れて行くと自動確認が表示され、/yes か /no だけで完了。無料キット受取、コロシアム招待、初回言語選択もすべて /yes・/no に統一。"
            },
            cmd: "/yes"
          },
          {
            tag: { es: "4 Comandos", en: "4 Commands", ja: "基本4コマンド" },
            title: {
              es: "Solo 4 Comandos Maestros (/yo, /kit, /shop, /arena) + Todos los Antiguos como Alias",
              en: "Only 4 Master Commands (/me, /kit, /shop, /arena) + All Legacy Aliases Kept",
              ja: "基本4コマンド（/me・/kit・/shop・/arena）へ集約＆旧コマンドも継続対応"
            },
            detail: {
              es: "Nuevo comando unificado /yo (/me) que muestra tus puntos, rango/VIP, kits listos y misiones PvE en una sola ficha limpia. Los comandos de veteranos (/points, /fill, /turrets, /entregar, /duelo, etc.) siguen funcionando igual como alias ocultos para no romper ningún hábito.",
              en: "New unified /me (/yo) card displays your points, rank/VIP, ready kits & active PvE missions in one clean view. All veteran commands (/points, /fill, /turrets, /deliver, /duel, etc.) remain active as hidden aliases so nothing breaks.",
              ja: "ポイント・ランク・キット・デイリーミッションを1画面で確認できる /me (/yo) を新設。既存の熟練者向けコマンドも隠しエイリアスとして100%維持されます。"
            },
            cmd: "/yo"
          },
          {
            tag: { es: "Racha 7+", en: "Streak 7+", ja: "継続ボーナス" },
            title: {
              es: "Racha Diaria Automática y Acumulable (NO se reinicia al llegar al Día 7)",
              en: "Auto-Claimed Cumulative Daily Streak (NEVER Resets at Day 7)",
              ja: "自動付与＆7日目以降もリセットされない継続デイリーボーナス"
            },
            detail: {
              es: "Tu recompensa diaria ahora se acredita sola a los pocos segundos de conectarte (sin escribir /daily). Además, al llegar al Día 7 tu racha ya NO vuelve al Día 1: sigue subiendo (Día 8, 9, 10...) manteniendo el premio MÁXIMO todos los días mientras no faltes.",
              en: "Your daily reward now auto-credits seconds after logging in (no /daily command required). Plus, hitting Day 7 NO LONGER resets you back to Day 1: your streak keeps climbing (Day 8, 9, 10...) at the MAX daily payout every day you stay active.",
              ja: "ログイン数秒後にデイリー報酬が自動付与されます。さらに7日目到達後も1日目に戻らず、8日目・9日目…と最大報酬ランクを維持したまま継続します！"
            },
            cmd: "/yo"
          }
        ]
      },
      {
        category: "balance",
        tone: "amber",
        title: {
          es: "Balance de Valhalla, Blindaje de Zona Segura y Comandos Cortos",
          en: "Valhalla Balance, Safe Zone Fixes & Shorter Commands",
          ja: "ヴァルハラ調整・安全地帯修正＆短縮コマンド"
        },
        items: [
          {
            tag: { es: "Valhalla", en: "Valhalla", ja: "ヴァルハラ" },
            title: {
              es: "Sin Dinos Apex Gigantes (Peso <= 550) + Guías Automáticas en cada Fase",
              en: "No Giant Apex Dinos (Drag Weight <= 550) + Live Phase Briefings",
              ja: "大型Apex恐竜を制限（重量550以下）＆各フェーズのライブ案内"
            },
            detail: {
              es: "Para devolver la esencia táctica al Valhalla, ahora solo se permiten dinos desde Rex, Spino, Wyvern y Reaper King hacia abajo (Peso <= 550). Gigas, Carchas, Titanes, Meks, Brontos y Golems son empujados suavemente fuera del domo sin morir ni hacer daño. Además, el servidor explica de forma clara cada fase al iniciar (premios de daño al Jefe, captura de altares, WarScore y Luna de Sangre).",
              en: "To restore Valhalla's tactical essence, only dinos from Rex, Spino, Wyvern, and Reaper King down (Drag Weight <= 550) are allowed. Gigas, Carchas, Titans, Meks, Brontos, and Golems are gently pushed outside the dome without harm and deal zero damage inside. Plus, concise live briefings now explain every phase as it starts (Boss damage split, Altars, WarScore & Blood Moon).",
              ja: "戦略的なバトルを守るため、ヴァルハラ内はレックス・スピノ・ワイバーン・リーパー以下（重量550以下）のみ参加可能に。ギガ・カルカロ・タイタン等は傷つけずドーム外へ押し出されます。さらに各フェーズ開始時にルールと報酬配分を画面案内します。"
            },
            cmd: "/valhalla"
          },
          {
            tag: { es: "Fix PvP", en: "SafeZone Fix", ja: "安全地帯修正" },
            title: {
              es: "Blindaje Total en Z-Market (Golpe Cargado Tek y Sillas Corregidos)",
              en: "Full Z-Market Protection (Tek Charged Punch & Chair Bug Fixed)",
              ja: "Z-Market完全保護（Tekチャージ攻撃＆椅子バグ修正）"
            },
            detail: {
              es: "Corregidos dos fallos en la zona segura: el golpe cargado del traje Tek ya no puede dañar a jugadores montados en dinos dentro del mercado, y sentarse en sillas o bancos ya no desactiva la protección PvP.",
              en: "Fixed two Safe Zone bypasses: the Tek Suit charged punch can no longer damage players mounted on dinos inside the market, and sitting on chairs or benches no longer triggers PvP.",
              ja: "安全地帯内の2つの不具合を修正：恐竜騎乗中のプレイヤーへのTekチャージパンチ貫通と、椅子に座るとPvPが有効になる問題を完全に解消しました。"
            },
            cmd: "/shop"
          },
          {
            tag: { es: "Comandos", en: "Shortcuts", ja: "短縮コマンド" },
            title: {
              es: "Nuevos Hubs (/base y /arena) + Alias Cortos y /yes en Demanda Caliente",
              en: "New Hubs (/base & /arena) + Short Aliases & /yes Hot Demand",
              ja: "統合コマンド(/base・/arena)＆短縮エイリアス＋/demの/yes納品"
            },
            detail: {
              es: "Ahora /base agrupa todas las herramientas de tribu (/base fill, torretas, off, on, balas, dinos, spy), /arena acepta subcomandos directos (/arena duelo, equipo, apostar, top, cola), /points abre directamente tu ficha /yo, y /dem en Z-Market te ofrece entregar al instante con /yes. Además, atajos cortos: /topcol, /toparena, /salirq, /leaveq, /alerta, /alert, /nivel y /maxlvl.",
              en: "Now /base groups all base tools (/base fill, turrets, off, on, arb, dinos, spy), /arena supports direct subcommands (/arena duel, team, bet, top, queue), /points opens your unified /me card, and /dem inside Z-Market offers instant /yes delivery. Plus short aliases: /toparena, /topcol, /leaveq, /salirq, /alert, /alerta, /maxlvl & /nivel.",
              ja: "/base で拠点ツールを一元化、/arena にサブコマンド追加、/points は /me 統合画面へ統一、Z-Marketでの /dem は /yes で即納品に対応。短縮版（/toparena・/leaveq・/alert・/maxlvl）も追加しました。"
            },
            cmd: "/base"
          }
        ]
      }
    ]
  },
  {
    id: "v2.1.1",
    version: "v2.1.1",
    date: "2026-12-03",
    latest: false,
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
    summary: {
      es: "Aumentamos el límite diario de venta directa (/sell) para jugadores en tribus de 2+ miembros de 100,000 a 150,000 pts/día por jugador (hasta 300k en Dúos y 450k en Tríos), manteniendo el equilibrio con los Solo Players (300k/día). Aplicado en vivo sin reinicio.",
      en: "Raised the daily /sell cap for players in 2+ member tribes from 100,000 to 150,000 pts/day per player (up to 300k for Duos and 450k for Trios), ensuring fair balance alongside Solo Players (300k/day). Applied live with zero downtime.",
      ja: "2人以上トライブ所属プレイヤーの /sell 日次上限を1人あたり100,000 ptsから150,000 ptsへ引き上げました（2人トライブ最大30万／3人トライブ最大45万）。ソロプレイヤー（30万/日）との公平なバランスを維持しつつ、再起動なしでライブ適用済みです。"
    },
    sections: [
      {
        category: "economy",
        tone: "gold",
        title: {
          es: "Balance Económico en Vivo",
          en: "Live Economy Balance",
          ja: "ライブ経済バランス調整"
        },
        items: [
          {
            tag: { es: "Ventas", en: "Sell Cap", ja: "売却上限" },
            title: {
              es: "Tope diario en /sell subido de 100k a 150k por integrante en tribus de 2+",
              en: "Daily /sell cap raised from 100k to 150k per member in 2+ tribes",
              ja: "2人以上トライブの /sell 上限を1人10万 → 15万pts/日へ上方修正"
            },
            detail: {
              es: "Para mantener un equilibrio justo entre todos los tamaños de tribu: Solo Players mantienen 300,000 pts/día, los Dúos ahora igualan ese techo con 300,000 pts/día totales (150k c/u) y los Tríos (3Man) alcanzan hasta 450,000 pts/día (150k c/u). El contador se reinicia todos los días a las 18:00 (UTC-6 / 00:00 UTC).",
              en: "To keep progression fair across all group sizes: Solo Players remain at 300,000 pts/day, Duos now match that ceiling at 300,000 pts/day total (150k each), and full 3-man Trios reach up to 450,000 pts/day (150k each). The daily cap resets every day at 00:00 UTC (6:00 PM UTC-6).",
              ja: "全編成サイズで公平な成長バランスを保つため、ソロは30万pts/日を維持し、2人トライブは合計30万pts/日（1人15万）、3人トライブは最大45万pts/日（1人15万）まで売却可能になりました。上限は毎日00:00 UTC（日本時間09:00）にリセットされます。"
            },
            cmd: "/shopsell"
          }
        ]
      }
    ]
  },
  {
    id: "v2.1",
    version: "v2.1",
    date: "2026-12-02",
    latest: false,
    badge: {
      es: "NUEVO PARCHE",
      en: "NEW PATCH",
      ja: "最新パッチ"
    },
    title: {
      es: "Valhalla 2.0 (1 Hora y Luna de Sangre), Paridad Solo Player y Mejoras PvP",
      en: "Valhalla 2.0 (1-Hour Blood Moon), Solo Player Parity & PvP Upgrades",
      ja: "ヴァルハラ2.0（1時間・ブラッドムーン）・ソロプレイヤー均衡化＆PvP改善"
    },
    summary: {
      es: "Valhalla evoluciona a un Mega-Evento de 1 hora con 4 fases (incluyendo Fase 4: Luna de Sangre + KillRace), 3 fases de furia del Guardián, cúpulas temáticas neón, Zona Segura PvE de preparación, podio completo con Lobo Solitario, Mártir Glorioso y Venganza x2, respawn PvP en 10s, paridad económica para Solo Players (300 pts/15m y cap 300k/día) y catch-up de 5 días para nuevos jugadores.",
      en: "Valhalla evolves into a 1-hour, 4-phase Mega-Event (featuring Phase 4: Blood Moon + automatic KillRace), 3 Guardian rage phases, neon boss-themed domes, a PvE Prep SafeZone, full War Score podium with Lone Wolf, Glorious Martyr & 2x Revenge, flat 10s PvP respawn, Solo Player economic parity (300 pts/15m & 300k/day sell cap), and 5-day new-player catch-up.",
      ja: "ヴァルハラが1時間・4フェーズ構成へ進化（フェーズ4「ブラッドムーン＋KillRace自動発動」追加）、ボス3段階激怒、ボス別ネオンドーム、PvE準備セーフゾーン、War Score表彰台・一匹狼・栄光の殉教者・リベンジ2倍、PvPリスポーン10秒固定、ソロ勢の経済均衡化（15分毎300pts＆売却上限30万/日）、新規5日間キャッチアップを実装。"
    },
    sections: [
      {
        category: "events",
        tone: "purple",
        title: {
          es: "Mega-Evento VALHALLA 2.0: 1 Hora, 4 Fases y Zona Segura PvE",
          en: "VALHALLA 2.0 Mega-Event: 1 Hour, 4 Phases & PvE Prep SafeZone",
          ja: "大型イベント VALHALLA 2.0：1時間構成・4フェーズ＆PvE準備セーフゾーン"
        },
        items: [
          {
            tag: { es: "1 Hora", en: "1 Hour", ja: "1時間構成" },
            title: {
              es: "Nueva Fase 4: LUNA DE SANGRE (16m) + KillRace automático tras 7m de Extracción",
              en: "New Phase 4: BLOOD MOON (16m) + Auto KillRace after 7m Extraction",
              ja: "新フェーズ4「ブラッドムーン（16分）」＋KillRace自動発動（撤収7分後）"
            },
            detail: {
              es: "Tras Fase 2 (Altares) la Cúpula Dorada se abre 7 minutos para saquear la Bóveda y guardar botín en base. Luego vuelve a sellarse en ROJO por 16 minutos para LUNA DE SANGRE con KillRace automático, Kills PvP x3 (+1,500 pts), bono Shutdown (+1,000 pts al cortar racha de 3+), Drops Rojos cada 45s, +400 pts/min y premio final Señor de la Sangre (+3,000 pts + 150 Elemento).",
              en: "After Phase 2 (Altars), the Gold Dome opens for 7 minutes so winners can extract loot and regroup. It then re-seals in RED for 16 minutes of BLOOD MOON featuring an automatic KillRace, 3x PvP Kills (+1,500 pts), Shutdown bonus (+1,000 pts for ending a 3+ streak), faster Red Drops every 45s, +400 pts/min, and the Blood Lord closing prize (+3,000 pts + 150 Element).",
              ja: "フェーズ2終了後、金ドームが7分間開放され戦利品を回収・再装備できます。その後再び赤ドームが16分間封印され「ブラッドムーン」が開幕。KillRace自動連動、PvPキル3倍（+1,500 pts）、3連キル阻止シャットダウン（+1,000 pts）、45秒毎の赤ドロップ、毎分+400 pts、最終賞「血の覇者（+3,000 pts＋エレメント150）」が発動します。"
            },
            cmd: "/valhalla"
          },
          {
            tag: { es: "Guardián", en: "Guardian", ja: "ボス激怒" },
            title: {
              es: "3 Fases de Furia del Guardián y Cúpula Inicial Temática Neón",
              en: "3 Guardian Rage Phases & Boss-Themed Neon Opening Dome",
              ja: "ガーディアン3段階激怒フェーズ＆ボス別ネオン開始ドーム"
            },
            detail: {
              es: "El Guardián ahora escala su daño dinámicamente al 50% HP (Modo Furia: +25% daño) y al 25% HP (Modo Berserker: +55% daño) en todas las dificultades (Fácil, Normal y Difícil). Al iniciar el evento, la cúpula adopta el color neón del Jefe: Morado venenoso (Broodmother), Naranja lava (Megapithecus), Verde radiactivo (Forest Titan) o Cyan fosforescente (Ice Titan).",
              en: "The Guardian now dynamically escalates its damage at 50% HP (Enraged Mode: +25% damage) and 25% HP (Berserker Mode: +55% damage) across Easy, Normal and Hard. During Prep & Phase 1, the dome glows with the Guardian's signature neon color: Venom Purple (Broodmother), Lava Orange (Megapithecus), Radioactive Green (Forest Titan) or Neon Cyan (Ice Titan).",
              ja: "ガーディアンは難易度（Easy/Normal/Hard）を問わずHP50%で激怒モード（与ダメ+25%）、HP25%でバーサーカーモード（与ダメ+55%）へ段階強化されます。準備＆フェーズ1のドームもボス固有ネオン色（クモ:毒紫／ゴリラ:溶岩オレンジ／森タイタン:蛍光緑／氷タイタン:蛍光シアン）で発光します。"
            }
          },
          {
            tag: { es: "Zona PvE", en: "PvE Zone", ja: "準備エリア" },
            title: {
              es: "Preaviso 10 min antes (con Dino #1 anunciado) + Zona Segura PvE + /valhalla en 10s",
              en: "10-Min Pre-Notice (with #1 Dino Revealed) + PvE Prep SafeZone + 10s /valhalla",
              ja: "10分前予告（1位恐竜の事前発表）＋PvE準備セーフゾーン＆/valhalla 10秒CD"
            },
            detail: {
              es: "Valhalla avisa ahora 10 minutos antes (18:50) revelando desde el principio el Dino Élite Nvl 450 sin castrar del día. Se crea una Zona Segura PvE temporal (burbuja verde) justo afuera del domo principal donde te lleva /valhalla (CD bajado de 90s a 10s) para sacar dinos de Cryopod y equiparte antes de cruzar al combate.",
              en: "Valhalla now announces 10 minutes early (18:50) revealing that match's Breedable Lvl 450 Elite Dino upfront. A temporary PvE Prep SafeZone (green bubble) spawns right outside the main dome - /valhalla (cooldown reduced from 90s to 10s) teleports you there to uncryo dinos and gear up safely before crossing into battle.",
              ja: "開催10分前（18:50）から当日の1位賞品Lv.450恐竜を事前発表。メインドーム直外に緑色の一時PvEセーフゾーンが出現し、/valhalla（クールダウン90秒→10秒短縮）で安全に転送されて恐竜展開・装備準備を行えます。"
            },
            cmd: "/valhalla"
          },
          {
            tag: { es: "Elemento", en: "Element", ja: "エレメント" },
            title: {
              es: "Nueva economía de Elemento y reparto al Top 3 de daño al Guardián",
              en: "Rebalanced Element economy & Top 3 Guardian Damage split",
              ja: "エレメント経済の最適化＆ボス与ダメTop3分配"
            },
            detail: {
              es: "Bóveda Suprema ajustada a 250 Elemento y Drops Rojos a 5-10 Elemento. Al caer el Guardián, los 500 Elemento se reparten al Top 3 de daño al Jefe (250 / 150 / 100 con 3+, 300 / 200 con 2, 500 con 1) y el Chibi Épico del Guardián se entrega al #1 en daño.",
              en: "Supreme Vault adjusted to 250 Element and Red Drops to 5-10 Element. On Guardian kill, 500 total Element is split among the Top 3 Boss damage dealers (250 / 150 / 100 for 3+, 300 / 200 for 2, 500 for 1) and the Epic Chibi goes to the #1 damage dealer.",
              ja: "至高の宝物庫をエレメント250個、赤ドロップを5〜10個へ調整。ボス討伐時のエレメント500個は与ダメージTop3へ分配（3人以上:250/150/100、2人:300/200、1人:500）され、エピックチビは与ダメ1位へ授与されます。"
            }
          },
          {
            tag: { es: "Podio", en: "Podium", ja: "表彰台" },
            title: {
              es: "Podio War Score ampliado, Pool PvP curado (11 dinos), Lobo Solitario y Mártir Glorioso",
              en: "Expanded War Score Podium, Curated 11-Dino PvP Pool, Lone Wolf & Glorious Martyr",
              ja: "War Score表彰台拡大・精選PvP恐竜11種・一匹狼＆栄光の殉教者"
            },
            detail: {
              es: "#1 Campeón (+5,000 pts + Cryopod Nvl 450 SIN CASTRAR de 11 dinos meta PvP: Giga, Carcha, Shadowmane, Managarmr, Rhyniognatha, Reaper King, Voidwyrm, Astrodelphis, Andrewsarchus, Golem de Roca y Noglin), #2 Escudo de Odín (+3,000 pts + 150 Elemento), #3 Guerrero de Sangre (+2,000 pts + 100 Elemento), #4+ con >=50 WS (+1,000 pts). Además: Bono Lobo Solitario (+35% War Score automático al pelear solo contra tribus de 2+) y Mártir Glorioso (+2,000 pts + 100 Elemento al guerrero con más muertes peleando).",
              en: "#1 Champion (+5,000 pts + Breedable Lvl 450 Cryopod from 11 curated PvP dinos: Giga, Carcha, Shadowmane, Managarmr, Rhyniognatha, Reaper King, Voidwyrm, Astrodelphis, Andrewsarchus, Rock Elemental & Noglin), #2 Shield of Odin (+3,000 pts + 150 Element), #3 Blood Warrior (+2,000 pts + 100 Element), #4+ with >=50 WS (+1,000 pts). Plus: automatic Lone Wolf (+35% War Score when fighting solo vs 2+ tribes) and Glorious Martyr (+2,000 pts + 100 Element for most active combat deaths).",
              ja: "1位（+5,000 pts＋精選PvP恐竜11種Lv.450クライオ：ギガ、カルカロ、シャドウメイン、マナガルム、リニオグナタ、リーパー、ヴォイドワーム、アストロデルフィス、アンドリュー、ゴーレム、ノグリン）、2位（+3,000 pts＋エレメント150）、3位（+2,000 pts＋エレメント100）、4位以下WS50以上（+1,000 pts）。さらに一匹狼ボーナス（War Score+35%）と栄光の殉教者（+2,000 pts＋エレメント100）を追加。"
            }
          },
          {
            tag: { es: "Remontada", en: "Comeback", ja: "逆転要素" },
            title: {
              es: "Venganza x2 War Score, Ranking Privado y Alertas Moradas sin solapamiento",
              en: "2x War Score Revenge, Private Live Rank & Non-Overlapping Purple Alerts",
              ja: "リベンジWar Score2倍・個人順位通知＆視認性向上"
            },
            detail: {
              es: "Al morir en PvP, al aterrizar con /valhalla en la Zona Segura PvE verás quién te mató: si te vengas ganas x2 War Score (+80 WS). Durante el evento tu posición (#X de Y) se envía en privado cada 45s sin revelar al líder, y todas las alertas usan estilo morado grande con cola espaciada para que nunca se encimen.",
              en: "When killed in PvP, landing in the PvE Prep SafeZone via /valhalla shows your killer - getting Revenge awards 2x War Score (+80 WS). Your live rank (#X of Y) is sent privately every 45s without exposing the leader, and all alerts use large vivid-purple banners with an anti-overlap queue.",
              ja: "PvPで倒された後、/valhalla で準備セーフゾーンへ戻ると自分を倒した相手が表示され、リベンジ達成でWar Score2倍（+80 WS）。進行中は自分の順位（#X/Y）のみ45秒ごとに個別通知され、全アラートは重なり防止キュー付きの見やすい大型パープル表示へ刷新しました。"
            }
          }
        ]
      },
      {
        category: "economy",
        tone: "gold",
        title: {
          es: "Paridad para Solo Players, Catch-Up Nuevos y Protección del Mercado",
          en: "Solo Player Parity, New-Player Catch-Up & Market Protection",
          ja: "ソロプレイヤー均衡化・新規救済＆マーケット保護"
        },
        items: [
          {
            tag: { es: "Solo", en: "Solo", ja: "ソロ優遇" },
            title: {
              es: "Paridad 1:1 para Solo Players: 300 pts/15m y cap diario de 300,000 pts en /sell",
              en: "1:1 Solo Player Parity: 300 pts/15m & 300,000 pts/day /sell cap",
              ja: "ソロ勢1:1均衡化：15分毎300 pts＆/sell上限300,000 pts/日"
            },
            detail: {
              es: "Los jugadores verdaderamente solos (sin tribu o tribu de 1 solo miembro real) ahora reciben 300 pts cada 15 minutos y un límite diario de venta directa de 300,000 pts/día para competir de igual a igual frente a tribus de 3. Incluye un candado persistente de 24 horas al salir de una tribu de 2+ miembros para evitar abusos.",
              en: "True solo players (no tribe or a 1-member tribe total) now earn 300 pts every 15 minutes and get a 300,000 pts/day /sell cap for fair parity against 3-man tribes. Includes a persistent 24-hour anti-exploit cooldown after leaving any 2+ member tribe.",
              ja: "完全なソロプレイヤー（無所属または実質1名トライブ）は、3人トライブと対等に渡り合えるよう時間報酬300 pts/15分・/sell日次上限300,000 ptsへ引き上げました。2人以上のトライブ脱退後は不正防止のため24時間のクールダウンが適用されます。"
            },
            cmd: "/shopsell"
          },
          {
            tag: { es: "Nuevos", en: "Newbies", ja: "新規支援" },
            title: {
              es: "5 días sin tope diario en /sell para jugadores nuevos (hasta alcanzar al Top #1)",
              en: "5-day uncapped /sell catch-up for new players (up to Top #1 balance)",
              ja: "新規プレイヤー向け5日間/sell上限解除（1位残高到達まで）"
            },
            detail: {
              es: "Quienes ingresen nuevos al servidor pueden vender sin tope diario durante sus primeros 5 días para alcanzar a los veteranos. En cuanto igualen el saldo del Top #1 actual, el tope diario normal se activa automáticamente.",
              en: "New players joining the server bypass the daily /sell cap during their first 5 days so they can catch up fairly. As soon as their balance reaches the current #1 player, the regular daily cap activates automatically.",
              ja: "新規参加プレイヤーは最初の5日間、/sellの日次上限なしで稼ぐことができます。現在のポイント1位の残高に追いついた時点で自動的に通常上限が適用されます。"
            }
          },
          {
            tag: { es: "Tienda", en: "Shop", ja: "ショップ" },
            title: {
              es: "Nueva Caña de Pescar Artesanal (T6 · Farmeo de Planos) y Dinos Élite con 100% Impronta",
              en: "New Mastercraft Fishing Rod (T6 · BP Farming) & 100% Imprint on All Elite Dinos",
              ja: "新商品「名工の釣り竿（T6・設計図集め用）」追加＆全エリート恐竜100%刷り込み対応"
            },
            detail: {
              es: "Basado en el feedback de la comunidad: añadimos la Caña de Pescar Artesanal / Mastercraft (ID: T6 · 1,200 pts) en la tienda para ofrecer una alternativa sólida de farmeo de planos sin depender 24/7 del Gólem de Lava. Además, todos los Dinos Élite Nivel 450 (E1-E19) ahora se entregan con 100% Impronta al comprador, manteniéndose castrados para preservar el equilibrio: dinos fuertes listos para usar en tienda, mientras el tameo salvaje, la crianza, las mutaciones y los eventos siguen siendo el camino real para criar líneas superiores.",
              en: "Based on community feedback: added a Mastercraft Fishing Rod (ID: T6 · 1,200 pts) to the shop to give everyone a solid way to farm blueprints without having to grind Lava Golem 24/7. Additionally, all Level 450 Elite Shop dinos (E1-E19) are upgraded to 100% buyer imprint while staying neutered - giving you a strong, ready-to-go dino while keeping wild hunting, breeding, mutations, and events as the true path for breeders.",
              ja: "コミュニティの意見を受け、溶岩ゴーレム周回に頼らず設計図を集められる「名工の釣り竿（ID: T6 · 1,200 pts）」をショップに追加しました。また、全Lv.450エリート恐竜（E1〜E19）を購入者への刷り込み100%へ強化（去勢済み仕様は維持）。即戦力としての強さと、野生厳選・ブリーディング・変異・イベントの価値を両立しています。"
            },
            cmd: "/buy T6"
          },
          {
            tag: { es: "Mercado", en: "Market", ja: "経済調整" },
            title: {
              es: "Piso protegido de reserva (10,000), curación en 25k y /toppoints privado",
              en: "Protected Market Reserve floor (10,000), 25k heal bypass & private /toppoints",
              ja: "マーケットリザーブ下限10,000保護・回復25k調整＆/toppoints非公開化"
            },
            detail: {
              es: "La reserva del Banco del Mercado nunca bajará de 10,000 aunque las ventas excedan el balance. El pago para saltar el cooldown de /curar sube a 25,000 pts (la curación gratis cada 5h se mantiene intacta). /toppoints ahora es privado para dar mayor suspenso a la economía y los bounties.",
              en: "The Market Bank reserve is now floored at 10,000 so heavy selling never drains it below that mark. Bypassing the 5-hour free /heal cooldown now costs 25,000 pts. /toppoints is now private to keep economy rankings and bounties exciting.",
              ja: "マーケット銀行リザーブの下限を10,000に保護。5時間毎の無料/healのクールダウン解除費用を25,000 ptsへ調整し、/toppointsを非公開化しました。"
            },
            cmd: "/curar"
          }
        ]
      },
      {
        category: "pvp",
        tone: "sky",
        title: {
          es: "PvP Frenético y Correcciones Críticas",
          en: "Fast-Paced PvP & Critical Fixes",
          ja: "PvPテンポ改善＆重要不具合修正"
        },
        items: [
          {
            tag: { es: "Respawn", en: "Respawn", ja: "リスポーン" },
            title: {
              es: "Reaparición por muerte PvP fijada en 10 segundos",
              en: "PvP death respawn timer lowered to a flat 10 seconds",
              ja: "PvP死亡時のリスポーン待機時間を10秒固定へ短縮"
            },
            detail: {
              es: "Se elimina la penalización escalada de 60s / 120s / 240s al morir en PvP: ahora siempre puedes reaparecer en 10 segundos para mantener el combate ágil y frenético.",
              en: "Removed the escalating 60s / 120s / 240s PvP respawn penalty - respawns are now a flat 10 seconds for faster, non-stop PvP action.",
              ja: "PvP死亡時の60秒→120秒→240秒と伸びる待機ペナルティを撤廃し、常に10秒固定で素早く戦線復帰できるようになりました。"
            }
          },
          {
            tag: { es: "Discord", en: "Discord", ja: "Discord通知" },
            title: {
              es: "Alertas de Raideo por Mensaje Privado en Discord (/raidalerta)",
              en: "Private Discord DM Raid Alerts (/raidalert)",
              ja: "Discord DMによるレイド警報システム（/raidalert）"
            },
            detail: {
              es: "Vincula tu cuenta de Discord en el juego con /raidalerta <TuDiscordUserID> (y /raidalerta off para quitarlo). Recibirás un DM de prueba al instante y, cada vez que una estructura o torreta de tu tribu reciba daño enemigo, el Bot oficial te avisará al privado con la estructura y coordenadas GPS (debes estar en nuestro Discord oficial con DMs abiertos).",
              en: "Link your Discord account in-game with /raidalert <YourDiscordUserID> (or /raidalert off to disable). You get an instant test DM, and whenever any structure or turret of your tribe takes enemy damage, our official Bot sends a private DM with the structure name and GPS coordinates (requires being in our Discord server with DMs open).",
              ja: "ゲーム内で /raidalert <DiscordユーザーID> と入力して連携（解除は /raidalert off）。即座にテストDMが届き、トライブの建築物やタレットが敵からダメージを受けると公式Botから建築名とGPS座標がDMで通知されます（公式Discord参加＆DM開放が必要）。"
            },
            cmd: "/raidalerta"
          },
          {
            tag: { es: "Novatos", en: "NPP", ja: "初心者保護" },
            title: {
              es: "Escudo de Novato (NPP 72h) protegido contra pérdida accidental",
              en: "72h New Player Protection (NPP) safeguarded against accidental loss",
              ja: "72時間初心者保護（NPP）の誤解除を防止"
            },
            detail: {
              es: "Ahora el Escudo de Novato (NPP) NUNCA se cancela por golpes accidentales al farmear o rozar estructuras/dinos, el daño PvP se bloquea en ambos sentidos y la única forma de desactivarlo antes de las 72h es escribir manualmente /npp off o /pvp.",
              en: "New Player Protection (NPP) is no longer lost accidentally when farming near structures or dinos - PvP damage is safely blocked both ways and the ONLY way to disable NPP early is typing /npp off or /pvp.",
              ja: "採取時の誤爆や建築物への接触などで初心者保護（NPP）が意図せず解除されないよう修正。PvPダメージは双方ブロックされ、72時間未満で解除する方法は /npp off または /pvp の手動入力のみとなりました。"
            },
            cmd: "/npp"
          },
          {
            tag: { es: "Fixes", en: "Fixes", ja: "不具合修正" },
            title: {
              es: "Silla S18 de Andrewsarchus (80 Arm / 300% Daño), Bounties PvP y Subasta Élite",
              en: "Andrewsarchus Saddle S18 (80 Arm / 300% Dmg), PvP Bounties & Elite Auction fixes",
              ja: "アンドリューサルクスサドルS18（防御80／攻撃300%）・バウンティ・オークション修正"
            },
            detail: {
              es: "Corregida la silla S18 de Andrewsarchus para entregar siempre calidad Ascendente real con 80 de Armadura y 300% de Daño. Corregida la detección de muertes en Bounties PvP para garantizar el pago completo y anuncio morado, y eliminado el spam del aviso recordatorio de Subasta Élite.",
              en: "Fixed Andrewsarchus Saddle S18 to reliably deliver true Ascendant quality with 80 Armor and 300% Damage. Fixed PvP Bounty kill detection so full bounty payouts and purple alerts always trigger, and removed the repeating Elite Auction reminder spam.",
              ja: "S18アンドリューサルクスサドルが確実に至高（防御80・攻撃300%）で付与されるよう修正。PvPバウンティの討伐報酬付与・通知漏れ修正、およびエリートオークションの通知連投不具合を解消しました。"
            }
          }
        ]
      }
    ]
  },
  {
    id: "v2.0",
    version: "v2.0",
    date: "2026-12-01",
    latest: false,
    badge: {
      es: "GRAN ACTUALIZACION",
      en: "MAJOR UPDATE",
      ja: "大型アップデート"
    },
    title: {
      es: "Rebalanceo PvP, Economía Dinámica, Misiones Diarias y Tienda Renovada",
      en: "PvP Rebalance, Dynamic Economy, Daily Missions & Overhauled Shop",
      ja: "PvPバランス調整・動的経済・デイリーミッション＆ショップ全面刷新"
    },
    summary: {
      es: "Rebalanceo completo de torretas y PvP competitivo [3Man | 0 Alianzas], nuevo Banco del Mercado con precios dinámicos, venta de los 11 artefactos de Ragnarok, Contratos PvE (~30k/día), Misiones PvP, Bounties automáticos, Radar silencioso, Tienda reorganizada por categorías, Dinos Nvl 429, Tienda Élite/Titanes y /maxlevel.",
      en: "Full turret and competitive PvP rebalance [3Man | No Alliances], new Market Bank with dynamic pricing, all 11 Ragnarok artifacts sellable, daily PvE Contracts (~30k/day), PvP Missions, auto Bounties, silent PvP Radar, category-indexed Shop, Lvl 429 Dinos, Elite/Titan Shop & /maxlevel.",
      ja: "3Man・同盟なし環境向けのタレット＆PvPバランス調整、動的価格のマーケット銀行、ラグナロク全11アーティファクト買取、PvE契約（約30k/日）、PvPミッション、自動バウンティ、無通知PvPレーダー、カテゴリ別ショップ刷新、Lv.429恐竜、エリート＆タイタンショップ、/maxlevelを実装。"
    },
    sections: [
      {
        category: "pvp",
        tone: "amber",
        title: {
          es: "Rebalanceo PvP, Torretas y Anti-Soak",
          en: "PvP Rebalance, Turrets & Anti-Soak",
          ja: "PvPバランス・タレット上限・アンチソーク"
        },
        items: [
          {
            tag: { es: "Torretas", en: "Turrets", ja: "タレット" },
            title: {
              es: "Nuevo límite de 150 torretas por base (daño 2.2x intacto)",
              en: "New 150-turret cap per base (2.2x damage unchanged)",
              ja: "拠点タレット上限を150基に調整（2.2倍ダメージは維持）"
            },
            detail: {
              es: "El límite por base baja de 200 a 150 torretas para raideos reales y dinámicos dentro de la ventana diaria.",
              en: "Base turret limit lowered from 200 to 150 for balanced, completable raids within the daily raid window.",
              ja: "レイド時間帯内で現実的に攻防が成立するよう、拠点ごとのタレット上限を200基から150基へ調整しました。"
            }
          },
          {
            tag: { es: "Munición", en: "Ammo", ja: "弾薬上限" },
            title: {
              es: "Límite de slots en torretas sin tocar tus stacks globales",
              en: "Per-turret slot caps without reducing global inventory stacks",
              ja: "インベントリのスタック数を維持したタレット装填スロット制限"
            },
            detail: {
              es: "Tus stacks globales siguen en 1,500 balas / 5,000 fragmentos. Dentro de cada torreta: Pesada máx. 4 slots (6,000 balas), Tek máx. 1 slot (5,000 fragmentos) y Auto-Torreta bloqueada (0 slots). /llenar respeta estos topes automáticamente.",
              en: "Global inventory stacks remain 1,500 ARB / 5,000 Shards. Inside turrets: Heavy max 4 slots (6,000 ARB), Tek max 1 slot (5,000 Shards), Auto-Turret disabled (0 slots). /fill respects these caps automatically.",
              ja: "インベントリのスタック数（AR弾1,500／シャード5,000）はそのまま維持。タレット内の上限はヘビー4枠（6,000発）、Tek1枠（5,000シャード）、オートタレット不可（0枠）となります。/fillも自動対応します。"
            },
            cmd: "/llenar"
          },
          {
            tag: { es: "No-Raid", en: "No-Raid", ja: "非レイド保護" },
            title: {
              es: "Anti-Soak reforzado fuera de horario de raideo",
              en: "Reinforced Anti-Soak during No-Raid hours",
              ja: "非レイド時間帯のアンチソーク強化"
            },
            detail: {
              es: "Recibir disparos de Pesadas/Tek fuera de horario da 3 advertencias de 10s (acumuladas durante 30 min para evitar reiniciar saliendo y entrando). Al superarlo, se activa muerte instantánea por 30 min (incluye dinos sin jinete).",
              en: "Taking Heavy/Tek turret hits outside raid hours gives 3 warnings (10s each, persisting for 30 min to prevent peek-resetting). Exceeding them triggers a 30-min insta-kill flag (including riderless soakers).",
              ja: "非レイド時間帯にヘビー／Tekタレットの射撃を受けると10秒ごとに3回警告（30分間累積するため出入りリセット不可）。超過すると30分間、騎乗者なし恐竜を含め即死ペナルティが発動します。"
            },
            cmd: "/raidtime"
          },
          {
            tag: { es: "Balance", en: "Balance", ja: "ステータス調整" },
            title: {
              es: "Fortaleza +8/nvl, Shadowmane y Andrewsarchus balanceados",
              en: "Fortitude +8/lvl, Shadowmane & Andrewsarchus tuned",
              ja: "忍耐力+8/Lv・シャドウメイン＆アンドリューサルクス調整"
            },
            detail: {
              es: "Fortaleza (Fortitude) sube a +8 por punto (4.0x). Shadowmane recibe +54% más daño (resistencia 0.65). Andrewsarchus recibe +33% más daño (resistencia 0.75) y su velocidad máxima queda limitada al 145%.",
              en: "Player Fortitude raised to +8 per point (4.0x). Shadowmane takes +54% more damage (0.65 resistance). Andrewsarchus takes +33% more damage (0.75 resistance) and movement speed is capped at 145%.",
              ja: "プレイヤーの忍耐力が1ポイントあたり+8（4.0倍）に上昇。シャドウメインの被ダメージ+54%（耐性0.65）、アンドリューサルクスの被ダメージ+33%（耐性0.75）＆移動速度上限145%を適用しました。"
            }
          },
          {
            tag: { es: "Anti-Exploit", en: "Anti-Exploit", ja: "不正対策" },
            title: {
              es: "Cooldown al salir o cambiar de tribu",
              en: "Tribe-leave / tribe-switch PvP cooldown",
              ja: "トライブ脱退・変更時のPvPクールダウン"
            },
            detail: {
              es: "Abandonar o cambiar de tribu aplica un cooldown de 2 horas para puntuar en eventos PvP (KillRace / recompensas) y 24 horas para cobrar Bounties.",
              en: "Leaving or switching tribes applies a 2-hour cooldown on PvP events (KillRace / kill rewards) and a 24-hour cooldown on claiming Bounties.",
              ja: "トライブの脱退・変更を行うと、PvPイベント（KillRace／キル報酬）は2時間、バウンティ獲得は24時間のクールダウンが発生します。"
            }
          }
        ]
      },
      {
        category: "economy",
        tone: "gold",
        title: {
          es: "Economía Dinámica, Banco del Mercado y Artefactos",
          en: "Dynamic Economy, Market Bank & Artifacts",
          ja: "動的経済・マーケット銀行・アーティファクト買取"
        },
        items: [
          {
            tag: { es: "Mercado", en: "Market", ja: "動的価格" },
            title: {
              es: "Precios dinámicos por oferta y demanda (tope 100,000 pts/día)",
              en: "Live supply & demand pricing (100,000 pts/day sell cap)",
              ja: "需給連動の動的価格（売却上限100,000 pts/日）"
            },
            detail: {
              es: "Los precios fluctúan entre 0.6x-1.4x en ventas y 0.85x-1.3x en compras según la actividad del servidor. El tope de venta directa en /sell es de 100,000 pts/día (misiones, bounties, demanda caliente y eventos no cuentan para este tope).",
              en: "Prices dynamically scale between 0.6x-1.4x on sell and 0.85x-1.3x on buy based on server activity. Direct /sell cap is 100,000 pts/day (missions, bounties, hot demand & events do not count toward this cap).",
              ja: "サーバー全体の取引量に応じて売却0.6〜1.4倍、購入0.85〜1.3倍に価格が変動します。/sell の1日あたり売却上限は100,000 pts（ミッション・バウンティ・ホット需要・イベント報酬は対象外）です。"
            },
            cmd: "/shopsell"
          },
          {
            tag: { es: "Banco", en: "Bank", ja: "銀行" },
            title: {
              es: "Banco del Mercado, Hora Dorada (+40%) y Mecenas del Día",
              en: "Market Bank, Golden Hour (+40%) & Daily Patron",
              ja: "マーケット銀行・ゴールデンアワー（+40%）・本日のパトロン"
            },
            detail: {
              es: "Reserva compartida del servidor con impuesto dinámico (3%-12%), Hora Dorada (+40% durante 30 min cada 2h), Combo Trader (hasta +10%), racha diaria, bonos RESTOCK (+10%/+20%) y premio diario Mecenas del Día (600 / 300 / 150 pts).",
              en: "Shared server reserve with dynamic tax (3%-12%), Golden Hour (+40% payout for 30m every 2h), Trader Combo (up to +10%), daily sell streak, RESTOCK bonuses (+10%/+20%) and Daily Patron rewards (600 / 300 / 150 pts).",
              ja: "サーバー共通リザーブによる変動税率（3〜12%）、2時間ごとに30分発生するゴールデンアワー（+40%）、トレーダーコンボ（最大+10%）、連続売却ボーナス、RESTOCK（+10%/+20%）、デイリーパトロン報酬（600/300/150 pts）を導入。"
            },
            cmd: "/mercado"
          },
          {
            tag: { es: "Recompensas", en: "Rewards", ja: "報酬強化" },
            title: {
              es: "Puntos por tiempo (100 pts/15m) y Racha Diaria (/daily hasta 3,000 pts)",
              en: "Timed Points (100 pts/15m) & Daily Streak (/daily up to 3,000 pts)",
              ja: "時間報酬（15分毎100 pts）＆デイリー報酬（最大3,000 pts）大幅アップ"
            },
            detail: {
              es: "Subimos los puntos periódicos de 25 a 100 pts cada 15 minutos (400 pts/hora solo por jugar) y la racha diaria /daily de 500 pts (Día 1) hasta 3,000 pts (Día 7).",
              en: "Timed points increased from 25 to 100 pts every 15 minutes (400 pts/hour just for playing), and /daily streak raised from 500 pts (Day 1) up to 3,000 pts (Day 7).",
              ja: "15分ごとの時間報酬を25→100 pts（1時間400 pts）へ増量し、/daily 連続ログイン報酬も1日目500 ptsから7日目最大3,000 ptsへ強化しました。"
            },
            cmd: "/daily"
          },
          {
            tag: { es: "Cuevas", en: "Caves", ja: "洞窟" },
            title: {
              es: "Los 11 Artefactos de Ragnarok vendibles en /shopsell (A1-A11)",
              en: "All 11 Ragnarok Artifacts sellable in /shopsell (A1-A11)",
              ja: "ラグナロク全11アーティファクト買取対応（A1〜A11）"
            },
            detail: {
              es: "Ahora puedes vender artefactos de cuevas entre 1,800 y 3,500 pts cada uno. Un run completo del Laberinto del Desierto (4 artefactos: A3-A6) paga 10,000 pts.",
              en: "Cave artifacts can now be sold for 1,800 to 3,500 pts each. A full Life's Labyrinth run (4 artifacts: A3-A6) pays 10,000 pts.",
              ja: "各洞窟のアーティファクトを1個1,800〜3,500 ptsで売却可能になりました。砂漠の迷宮（Life's Labyrinth）全4種コンプリートで10,000 pts獲得できます。"
            },
            cmd: "/shopsell"
          },
          {
            tag: { es: "Casino", en: "Casino", ja: "カジノ" },
            title: {
              es: "Nuevo Casino Z-MARKET (/slot, /dados, /riesgo y Jackpot Progresivo)",
              en: "New Z-MARKET Casino (/slot, /dice, /risk & Progressive Jackpot)",
              ja: "新機能：Z-MARKETカジノ（/slot・/dice・/risk・プログレッシブジャックポット）"
            },
            detail: {
              es: "Apuestas de 100 a 5,000 pts solo dentro de Z-MARKET (cooldown 4s): Tragamonedas ARK con Jackpot Progresivo (1 en 8,000, base automática de 15,000 pts, 5% de cada tirada suma al bote y 24h de cooldown al ganador), Dados 1-100 (hasta 5x) y Escalera de Riesgo 5 pasos (hasta 10x con /subir y /retirar).",
              en: "100-5,000 pts bets inside Z-MARKET (4s cooldown): ARK Slots with Progressive Jackpot (1 in 8,000, auto-reseeds to 15,000 pts base, 5% per spin feeds the pool, 24h winner cooldown), Dice 1-100 (up to 5x) & 5-step Risk Ladder (up to 10x via /push & /cashout).",
              ja: "Z-MARKET限定・賭け金100〜5,000 pts（クールダウン4秒）：プログレッシブジャックポット付きスロット（確率1/8,000・当選後は自動で15,000 ptsへ補充・当選者は24時間クールダウン）、ダイス1〜100（最大5倍）、5段階リスクラダー（/push と /cashout で最大10倍）を実装。"
            },
            cmd: "/casino"
          }
        ]
      },
      {
        category: "missions",
        tone: "emerald",
        title: {
          es: "Misiones Diarias PvE/PvP, Bounties y Radar Silencioso",
          en: "Daily PvE/PvP Missions, Auto Bounties & Silent Radar",
          ja: "PvE/PvPデイリーミッション・自動バウンティ・無通知レーダー"
        },
        items: [
          {
            tag: { es: "PvE", en: "PvE", ja: "PvE契約" },
            title: {
              es: "Contratos Diarios de Entrega de Dinos (~30,000-32,000 pts/día)",
              en: "Personal Daily Dino Delivery Contracts (~30,000-32,000 pts/day)",
              ja: "個人別デイリー恐竜納品契約（約30,000〜32,000 pts/日）"
            },
            detail: {
              es: "Cada jugador recibe 3 contratos únicos diarios (Tier 1, Tier 2 y Tier 3) más un bono de 3,000 pts al completar 3/3, totalmente libres de impuestos. Se entregan en Z-MARKET con /completar 1|2|3 (requiere dino adulto, no castrado, sin inventario y tameado hace >= 15 min).",
              en: "Each player gets 3 unique daily dino contracts (Tier 1, 2 & 3) plus a 3,000 pts 3/3 bonus - completely tax-free. Turn them in at Z-MARKET with /complete 1|2|3 (adult, non-neutered, empty inventory, >= 15m old).",
              ja: "毎日プレイヤーごとに異なる恐竜納品契約3件（Tier1〜3）＋全達成ボーナス3,000 pts（非課税）を付与。Z-MARKET内で /complete 1|2|3 にて納品できます（成体・未去勢・インベントリ空・テイム後15分以上）。"
            },
            cmd: "/misiones"
          },
          {
            tag: { es: "PvP", en: "PvP", ja: "PvPミッション" },
            title: {
              es: "2 Misiones PvP Diarias (10,000-14,000 pts)",
              en: "2 Personal Daily PvP Missions (10,000-14,000 pts)",
              ja: "デイリーPvPミッション2種（10,000〜14,000 pts）"
            },
            detail: {
              es: "Objetivos PvP diarios personales con pago automático al conseguir la baja. Consulta tu progreso con /completar pvp o /bounty.",
              en: "Personal daily PvP objectives with automatic payout on kill. Check progress anytime with /complete pvp or /bounty.",
              ja: "キル達成時に自動支給される個人別PvPミッションを毎日2件配信。進捗は /complete pvp または /bounty で確認できます。"
            },
            cmd: "/completar pvp"
          },
          {
            tag: { es: "Bounty", en: "Bounty", ja: "賞金首" },
            title: {
              es: "Bounties Automáticos sobre los Top 3 más ricos (10k-25k pts)",
              en: "Automatic Bounties on Top 3 Richest Online Players (10k-25k pts)",
              ja: "オンライン資産上位3名への自動バウンティ（10k〜25k pts）"
            },
            detail: {
              es: "Si estás entre los 3 jugadores más ricos conectados (>= 25,000 pts), se activa un Bounty de 10,000 a 25,000 pts (+10%/hora). Si sobrevives 2 horas, cobras un bono de supervivencia de +2,500 pts.",
              en: "The Top 3 richest online players (>= 25,000 pts) receive an automatic 10,000-25,000 pts Bounty (+10%/hour). Surviving 2 hours awards a +2,500 pts survivor bonus.",
              ja: "所持ポイント25,000以上のオンライン上位3名に自動で10,000〜25,000 ptsの賞金が掛かります（1時間ごとに+10%）。2時間生存すると+2,500 ptsの生存ボーナスを獲得できます。"
            },
            cmd: "/bounty"
          },
          {
            tag: { es: "Prestigio PvP", en: "PvP Prestige", ja: "PvP栄誉" },
            title: {
              es: "Entrada Épica para el Top 3 PvP Kills + Recordatorio WANTED en morado gigante",
              en: "Epic Arrival Banners for Top 3 PvP Killers + Periodic WANTED Reminders",
              ja: "PvPキル上位3名の降臨バナー＆WANTED定期アナウンス（特大パープル表示）"
            },
            detail: {
              es: "Cuando se conecta uno de los Top 3 asesinos PvP del servidor (/topkills), todo Ragnarok recibe un cartel morado gigante anunciando su llegada (con protección anti-spam de 30 min). Además, los Bounties WANTED activos se recuerdan en 1 cartel épico cada 25 min para mantener viva la cacería.",
              en: "Whenever a Top 3 PvP Killer (/topkills) joins the server, all of Ragnarok gets a giant vivid-purple arrival banner announcing their entry (30m anti-spam cooldown). Active WANTED Bounties also send a single non-intrusive reminder banner every 25 min.",
              ja: "PvPキルランキング上位3名（/topkills）がログインすると、サーバー全体へ特大パープルバナーで降臨を告知（30分連投防止）。さらにアクティブなWANTED賞金首も25分ごとに1枚のバナーで定期告知されます。"
            },
            cmd: "/topkills"
          },
          {
            tag: { es: "Radar", en: "Radar", ja: "レーダー" },
            title: {
              es: "Radar PvP Silencioso en Z-MARKET (/rastrear)",
              en: "Silent PvP Radar inside Z-MARKET (/track)",
              ja: "Z-MARKET限定・無通知PvPレーダー（/track）"
            },
            detail: {
              es: "3 usos al día por 250 pts. No avisa al objetivo, actualiza coordenadas cada 20s durante 15 min (o hasta que muera) y protege automáticamente a jugadores que estén dentro de su base (>= 3 estructuras de tribu).",
              en: "3 uses/day for 250 pts. Sends zero alert to the target, refreshes every 20s for 15 min (or until death), and automatically protects players inside their own base (>= 3 tribe structures).",
              ja: "1日3回・250 ptsで利用可能。対象に通知せず20秒ごとに15分間（または死亡まで）位置を更新します。拠点内（トライブ建造物3個以上）にいるプレイヤーは自動保護されます。"
            },
            cmd: "/rastrear"
          }
        ]
      },
      {
        category: "shop",
        tone: "sky",
        title: {
          es: "Tienda Renovada (/shop), Dinos Nvl 429, Élite, Titanes y /maxlevel",
          en: "Overhauled Shop (/shop), Lvl 429 Dinos, Elite, Titans & /maxlevel",
          ja: "ショップ刷新・Lv.429恐竜・エリート＆タイタン・/maxlevel"
        },
        items: [
          {
            tag: { es: "Catálogo", en: "Catalog", ja: "ID整理" },
            title: {
              es: "IDs limpios por categoría y retiro de torretas de la tienda",
              en: "Clean category-prefixed IDs & turrets removed from shop",
              ja: "カテゴリ別ID統一＆タレット関連をショップから除外"
            },
            detail: {
              es: "Todos los ítems ahora tienen prefijo claro: D (Dinos), S (Monturas), P (PvP), C (Consumibles + nuevo C14 Repelente de Insectos), M (Materiales + nuevo M12 1,000x Perlas Negras por 600 pts), T (Tecnología - Cryopod = T1), E (Élite) y G (Titanes). Se retiraron torretas/balas de /shop y Perlas Negras de /shopsell.",
              en: "Every item now uses clear category prefixes: D (Dinos), S (Saddles), P (PvP), C (Consumables + new C14 Bug Repellant), M (Materials + new M12 1,000x Black Pearls for 600 pts), T (Tech - Cryopod = T1), E (Elite) & G (Titans). Turrets/ammo removed from /shop and Black Pearls removed from /shopsell.",
              ja: "全商品のIDをカテゴリ別に統一：D（恐竜）・S（サドル）・P（PvP）・C（消耗品＋新C14虫除け）・M（素材＋新M12黒真珠1,000個 600 pts）・T（Tek／クライオ=T1）・E（エリート）・G（タイタン）。タレット関連を /shop から、黒真珠を /shopsell から除外しました。"
            },
            cmd: "/shop"
          },
          {
            tag: { es: "Dinos", en: "Dinos", ja: "恐竜強化" },
            title: {
              es: "Dinos normales (D1-D15) Nvl 429, farmeo más barato + Giga D16 y Argentavis D17",
              en: "Shop dinos (D1-D15) Lvl 429, cheaper farmers + Giga D16 & Argentavis D17",
              ja: "通常恐竜Lv.429・採取恐竜値下げ＋ギガノトD16＆アルゲンタヴィスD17追加"
            },
            detail: {
              es: "Los dinos normales salen Nivel 429 (300 + 129 efectividad, castrados con montura). Bajamos los dinos de farmeo para nuevos jugadores (Ankylo, Doedicurus, Anglerfish y nuevo D17 Argentavis a 600 pts, Achatina/Abeja a 500 pts, Theri a 1,200 pts) y añadimos D16 Giganotosaurus Nivel 149 por 6,000 pts.",
              en: "Regular dinos now spawn at Level 429 (300 + 129 taming bonus, neutered with saddle). Farming dinos lowered for new players (Ankylo, Doedicurus, Anglerfish & new D17 Argentavis at 600 pts, Achatina/Queen Bee 500 pts, Theri 1,200 pts) plus D16 Level 149 Giganotosaurus for 6,000 pts.",
              ja: "通常恐竜がLv.429（去勢済・サドル付）に。新規向けに採取恐竜を大幅値下げ（アンキロ・ドエディ・アンコウ・新D17アルゲンタヴィス各600 pts、アフリカマイマイ／女王蜂500 pts、テリジノ1,200 pts）＆Lv.149ギガノトD16（6,000 pts）を追加。"
            },
            cmd: "/shop dinos"
          },
          {
            tag: { es: "Endgame", en: "Endgame", ja: "エンドゲーム" },
            title: {
              es: "Nueva Tienda Élite (E1-E19 · 100% Impronta), Silla Andrewsarchus S18 y Titanes (G1-G3)",
              en: "New Elite Shop (E1-E19 · 100% Imprint), Ascendant Andrewsarchus Saddle S18 & Titans (G1-G3)",
              ja: "エリートショップ（E1〜E19・刷り込み100%）・至高アンドリューサドルS18＆タイタン（G1〜G3）"
            },
            detail: {
              es: "19 dinos Élite Nivel 450 con 100% de impronta al comprador (100,000-300,000 pts, incluye nuevo E19 Andrewsarchus), nueva Montura Ascendente de Andrewsarchus (S18: armadura 85, daño 160%, 1,800 pts) y los 3 Titanes permanentes (10,000,000 pts, sin cryopod).",
              en: "19 Level 450 Elite dinos with 100% buyer imprint (100,000-300,000 pts, including new E19 Andrewsarchus), new Ascendant Andrewsarchus Saddle (S18: 85 armor, 160% dmg, 1,800 pts) and all 3 permanent Titans (10,000,000 pts, no cryo).",
              ja: "購入者へ刷り込み100%付与のLv.450エリート恐竜19種（100,000〜300,000 pts・新E19アンドリューサルクス追加）、至高アンドリューサルクスサドル（S18：防御85・攻撃160%・1,800 pts）、永久タイタン3種（10,000,000 pts）を実装。"
            },
            cmd: "/shop elite"
          },
          {
            tag: { es: "Nuevo Cmd", en: "New Cmd", ja: "新コマンド" },
            title: {
              es: "/maxlevel (/subirnivel) en Z-MARKET por 25,000 pts",
              en: "/maxlevel in Z-MARKET for 25,000 pts",
              ja: "Z-MARKET限定 /maxlevel（25,000 pts）"
            },
            detail: {
              es: "Sube instantáneamente al nivel máximo de experiencia al dino tameado de tu tribu que estés montando dentro de Z-MARKET (no aplica a Titanes ni dinos ya al máximo).",
              en: "Instantly grants max XP levels to the mounted tribe dino inside Z-MARKET (excludes Titans and already-maxed dinos).",
              ja: "Z-MARKET内で騎乗中のトライブ恐竜の経験値レベルを一瞬で最大にします（タイタンおよび最大Lv済みの恐竜は対象外）。"
            },
            cmd: "/maxlevel"
          }
        ]
      },
      {
        category: "qol",
        tone: "lavender",
        title: {
          es: "Comandos Unificados, Estabilidad y Portal Web",
          en: "Unified Commands, Stability & Web Portal",
          ja: "コマンド統合・安定性修正・Webポータル更新"
        },
        items: [
          {
            tag: { es: "Comandos", en: "Commands", ja: "コマンド" },
            title: {
              es: "/demanda para Demanda Caliente y /completar para Misiones",
              en: "/demand for Hot Demand & /complete for PvE/PvP Missions",
              ja: "ホット需要は /demand、ミッション達成は /complete に統一"
            },
            detail: {
              es: "Se eliminaron colisiones de comandos: /demanda (/demand) sirve únicamente para entregar Demanda Caliente y /completar (/complete) unifica misiones PvE (1|2|3) y PvP (pvp).",
              en: "Command collisions cleaned up: /demand is dedicated to Hot Demand deliveries, and /complete handles both PvE (1|2|3) and PvP (pvp) missions.",
              ja: "コマンドの重複を解消しました。/demand はホット需要専用、/complete はPvE（1|2|3）およびPvP（pvp）ミッション専用となります。"
            },
            cmd: "/demanda"
          },
          {
            tag: { es: "Base QoL", en: "Base QoL", ja: "拠点QoL" },
            title: {
              es: "/balas (/craftarb) ahora es Toggle automático (180m) + /shopsell categorizado",
              en: "/craftarb (/balas) is now an Auto-Craft Toggle (180m) + categorized /shopsell",
              ja: "/craftarb（/balas）を180m自動生産トグル化＆/shopsellカテゴリ整理"
            },
            detail: {
              es: "Activa /balas una vez para que tus Fabricators y Tek Replicators encendidos (hasta 180m) sigan encolando balas ARB automáticamente mientras tengan materiales (escribe /balas otra vez para apagar). Además, /shopsell ahora se divide limpiamente en /shopsell recursos (R1-R15) y /shopsell artefactos (A1-A11).",
              en: "Toggle /craftarb ON once so powered tribe Fabricators & Tek Replicators (up to 180m) keep queuing ARB automatically while materials exist (type /craftarb again to stop). Also split /shopsell cleanly into /shopsell resources (R1-R15) and /shopsell artifacts (A1-A11).",
              ja: "/craftarb を1回ONにするだけで、180m以内の稼働中旋盤・レプリケーターに素材がある限り自動でAR弾を生産キューへ追加し続けます（再入力でOFF）。また /shopsell を資源（R1〜R15）とアーティファクト（A1〜A11）に整理しました。"
            },
            cmd: "/balas"
          },
          {
            tag: { es: "Fix", en: "Fix", ja: "不具合修正" },
            title: {
              es: "Fix de tameo pasivo en Crystal Wyverns nivel 150-300",
              en: "Fixed passive taming for Level 150-300 Crystal Wyverns",
              ja: "Lv.150〜300 クリスタルワイバーンの手渡しテイム修正"
            },
            detail: {
              es: "Ajustado el intervalo pasivo (0.15x) y drenaje de comida salvaje (10x) para que los Crystal Wyverns de nivel 150 hasta 300 se puedan tamear limpiamente tanto con Cristal Primigenio como con cristal normal sin que se estanquen ni pierdan progreso.",
              en: "Tuned passive tame interval (0.15x) and wild food drain (10x) so Level 150-300 Crystal Wyverns tame smoothly with both Primal Crystal and regular Crystal without stalling or losing progress.",
              ja: "手渡し間隔（0.15倍）と野生空腹倍率（10倍）を最適化し、Lv.150〜300のクリスタルワイバーンがプライマルクリスタル／通常クリスタル両方で進行が止まらずスムーズにテイムできるよう修正しました。"
            }
          },
          {
            tag: { es: "Rankings", en: "Rankings", ja: "ランキング" },
            title: {
              es: "Rankings públicos (/toppoints, /topkills) exclusivos para jugadores",
              en: "Public rankings (/toppoints, /topkills) player-only",
              ja: "公開ランキング（/toppoints・/topkills）から管理者アカウントを自動除外"
            },
            detail: {
              es: "Las cuentas de administración quedan excluidas automáticamente de /toppoints, /topkills, /stats y Bounties automáticos para mantener rankings 100% limpios.",
              en: "Admin accounts are now automatically excluded from /toppoints, /topkills, /stats and automatic Bounties to keep public rankings 100% fair.",
              ja: "公開ランキングの公平性を保つため、管理者アカウントを /toppoints・/topkills・/stats・自動バウンティ対象から自動除外しました。"
            },
            cmd: "/toppoints"
          },
          {
            tag: { es: "Fix", en: "Fix", ja: "不具合修正" },
            title: {
              es: "Protección anti-apagado en Mesas Químicas inalámbricas",
              en: "Stasis grace window for wireless Chemistry Benches",
              ja: "ワイヤレス電源の化学作業台・自動停止防止"
            },
            detail: {
              es: "Se añadió una ventana de gracia (~60s) en el generador inalámbrico para evitar que las Mesas Químicas se apaguen por micro-cortes de Stasis o desconexiones.",
              en: "Added a ~60s grace window to wireless power overrides so UE4 Stasis hiccups or disconnects never shut off Chemistry Benches.",
              ja: "ワイヤレス発電機に約60秒の猶予判定を追加し、Stasisや切断時に化学作業台の電源が落ちる現象を防止しました。"
            }
          },
          {
            tag: { es: "Guía", en: "Guide", ja: "ガイド" },
            title: {
              es: "/help, avisos in-game y Web actualizados a 3Man / 0 Alianzas",
              en: "/help, in-game tips & Website updated for 3Man / No Alliances",
              ja: "/help・ゲーム内案内・公式サイトを3Man／同盟なし仕様へ更新"
            },
            detail: {
              es: "Reescrita toda la guía in-game (/help misiones, /info), avisos rotativos y portal web con las nuevas mecánicas y esta nueva sección multilingüe de Notas del Parche.",
              en: "Updated in-game /help (including /help missions), rotating tips, web portal and launched this multilingual Patch Notes page.",
              ja: "ゲーム内ヘルプ・自動アナウンス・Webサイトを最新仕様へ更新し、3言語対応のパッチノートページを新設しました。"
            },
            cmd: "/help"
          }
        ]
      }
    ]
  }
];
