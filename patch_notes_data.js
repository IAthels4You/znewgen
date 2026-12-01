// Z NEW GEN — Patch Notes Data (ES / EN / JA)
// Para agregar un nuevo parche en el futuro, anade un nuevo objeto AL PRINCIPIO del arreglo PATCH_NOTES
// y cambia `latest: false` en el parche anterior.

window.PATCH_NOTES = [
  {
    id: "v2.0",
    version: "v2.0",
    date: "2026-12-01",
    latest: true,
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
              es: "Los precios fluctúan entre 0.6x–1.4x en ventas y 0.85x–1.3x en compras según la actividad del servidor. El tope de venta directa en /sell es de 100,000 pts/día (misiones, bounties, demanda caliente y eventos no cuentan para este tope).",
              en: "Prices dynamically scale between 0.6x–1.4x on sell and 0.85x–1.3x on buy based on server activity. Direct /sell cap is 100,000 pts/day (missions, bounties, hot demand & events do not count toward this cap).",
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
              es: "Reserva compartida del servidor con impuesto dinámico (3%–12%), Hora Dorada (+40% durante 30 min cada 2h), Combo Trader (hasta +10%), racha diaria, bonos RESTOCK (+10%/+20%) y premio diario Mecenas del Día (600 / 300 / 150 pts).",
              en: "Shared server reserve with dynamic tax (3%–12%), Golden Hour (+40% payout for 30m every 2h), Trader Combo (up to +10%), daily sell streak, RESTOCK bonuses (+10%/+20%) and Daily Patron rewards (600 / 300 / 150 pts).",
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
              es: "Los 11 Artefactos de Ragnarok vendibles en /shopsell (A1–A11)",
              en: "All 11 Ragnarok Artifacts sellable in /shopsell (A1–A11)",
              ja: "ラグナロク全11アーティファクト買取対応（A1〜A11）"
            },
            detail: {
              es: "Ahora puedes vender artefactos de cuevas entre 1,800 y 3,500 pts cada uno. Un run completo del Laberinto del Desierto (4 artefactos: A3–A6) paga 10,000 pts.",
              en: "Cave artifacts can now be sold for 1,800 to 3,500 pts each. A full Life's Labyrinth run (4 artifacts: A3–A6) pays 10,000 pts.",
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
              es: "Apuestas de 100 a 5,000 pts solo dentro de Z-MARKET (cooldown 4s): Tragamonedas ARK con Jackpot Progresivo (1 en 8,000, base automática de 15,000 pts, 5% de cada tirada suma al bote y 24h de cooldown al ganador), Dados 1–100 (hasta 5x) y Escalera de Riesgo 5 pasos (hasta 10x con /subir y /retirar).",
              en: "100–5,000 pts bets inside Z-MARKET (4s cooldown): ARK Slots with Progressive Jackpot (1 in 8,000, auto-reseeds to 15,000 pts base, 5% per spin feeds the pool, 24h winner cooldown), Dice 1–100 (up to 5x) & 5-step Risk Ladder (up to 10x via /push & /cashout).",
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
              es: "Contratos Diarios de Entrega de Dinos (~30,000–32,000 pts/día)",
              en: "Personal Daily Dino Delivery Contracts (~30,000–32,000 pts/day)",
              ja: "個人別デイリー恐竜納品契約（約30,000〜32,000 pts/日）"
            },
            detail: {
              es: "Cada jugador recibe 3 contratos únicos diarios (Tier 1, Tier 2 y Tier 3) más un bono de 3,000 pts al completar 3/3, totalmente libres de impuestos. Se entregan en Z-MARKET con /completar 1|2|3 (requiere dino adulto, no castrado, sin inventario y tameado hace >= 15 min).",
              en: "Each player gets 3 unique daily dino contracts (Tier 1, 2 & 3) plus a 3,000 pts 3/3 bonus — completely tax-free. Turn them in at Z-MARKET with /complete 1|2|3 (adult, non-neutered, empty inventory, >= 15m old).",
              ja: "毎日プレイヤーごとに異なる恐竜納品契約3件（Tier1〜3）＋全達成ボーナス3,000 pts（非課税）を付与。Z-MARKET内で /complete 1|2|3 にて納品できます（成体・未去勢・インベントリ空・テイム後15分以上）。"
            },
            cmd: "/misiones"
          },
          {
            tag: { es: "PvP", en: "PvP", ja: "PvPミッション" },
            title: {
              es: "2 Misiones PvP Diarias (10,000–14,000 pts)",
              en: "2 Personal Daily PvP Missions (10,000–14,000 pts)",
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
              es: "Bounties Automáticos sobre los Top 3 más ricos (10k–25k pts)",
              en: "Automatic Bounties on Top 3 Richest Online Players (10k–25k pts)",
              ja: "オンライン資産上位3名への自動バウンティ（10k〜25k pts）"
            },
            detail: {
              es: "Si estás entre los 3 jugadores más ricos conectados (>= 25,000 pts), se activa un Bounty de 10,000 a 25,000 pts (+10%/hora). Si sobrevives 2 horas, cobras un bono de supervivencia de +2,500 pts.",
              en: "The Top 3 richest online players (>= 25,000 pts) receive an automatic 10,000–25,000 pts Bounty (+10%/hour). Surviving 2 hours awards a +2,500 pts survivor bonus.",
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
              es: "Todos los ítems ahora tienen prefijo claro: D (Dinos), S (Monturas), P (PvP), C (Consumibles + nuevo C14 Repelente de Insectos), M (Materiales + nuevo M12 1,000x Perlas Negras por 600 pts), T (Tecnología — Cryopod = T1), E (Élite) y G (Titanes). Se retiraron torretas/balas de /shop y Perlas Negras de /shopsell.",
              en: "Every item now uses clear category prefixes: D (Dinos), S (Saddles), P (PvP), C (Consumables + new C14 Bug Repellant), M (Materials + new M12 1,000x Black Pearls for 600 pts), T (Tech — Cryopod = T1), E (Elite) & G (Titans). Turrets/ammo removed from /shop and Black Pearls removed from /shopsell.",
              ja: "全商品のIDをカテゴリ別に統一：D（恐竜）・S（サドル）・P（PvP）・C（消耗品＋新C14虫除け）・M（素材＋新M12黒真珠1,000個 600 pts）・T（Tek／クライオ=T1）・E（エリート）・G（タイタン）。タレット関連を /shop から、黒真珠を /shopsell から除外しました。"
            },
            cmd: "/shop"
          },
          {
            tag: { es: "Dinos", en: "Dinos", ja: "恐竜強化" },
            title: {
              es: "Dinos normales (D1–D15) Nvl 429, farmeo más barato + Giga D16 y Argentavis D17",
              en: "Shop dinos (D1–D15) Lvl 429, cheaper farmers + Giga D16 & Argentavis D17",
              ja: "通常恐竜Lv.429・採取恐竜値下げ＋ギガノトD16＆アルゲンタヴィスD17追加"
            },
            detail: {
              es: "Los dinos normales salen Nivel 429 (300 + 129 efectividad, castrados con montura). Bajamos los dinos de farmeo para nuevos jugadores (Ankylo, Doedicurus, Anglerfish y nuevo D17 Argentavis a 600 pts; Achatina/Abeja a 500 pts; Theri a 1,200 pts) y añadimos D16 Giganotosaurus Nivel 149 por 6,000 pts.",
              en: "Regular dinos now spawn at Level 429 (300 + 129 taming bonus, neutered with saddle). Farming dinos lowered for new players (Ankylo, Doedicurus, Anglerfish & new D17 Argentavis at 600 pts; Achatina/Queen Bee 500 pts; Theri 1,200 pts) plus D16 Level 149 Giganotosaurus for 6,000 pts.",
              ja: "通常恐竜がLv.429（去勢済・サドル付）に。新規向けに採取恐竜を大幅値下げ（アンキロ・ドエディ・アンコウ・新D17アルゲンタヴィス各600 pts、アフリカマイマイ／女王蜂500 pts、テリジノ1,200 pts）＆Lv.149ギガノトD16（6,000 pts）を追加。"
            },
            cmd: "/shop dinos"
          },
          {
            tag: { es: "Endgame", en: "Endgame", ja: "エンドゲーム" },
            title: {
              es: "Nueva Tienda Élite (E1–E19 · 100% Impronta), Silla Andrewsarchus S18 y Titanes (G1–G3)",
              en: "New Elite Shop (E1–E19 · 100% Imprint), Ascendant Andrewsarchus Saddle S18 & Titans (G1–G3)",
              ja: "エリートショップ（E1〜E19・刷り込み100%）・至高アンドリューサドルS18＆タイタン（G1〜G3）"
            },
            detail: {
              es: "19 dinos Élite Nivel 450 con 100% de impronta al comprador (100,000–300,000 pts, incluye nuevo E19 Andrewsarchus), nueva Montura Ascendente de Andrewsarchus (S18: armadura 85, daño 160%, 1,800 pts) y los 3 Titanes permanentes (10,000,000 pts, sin cryopod).",
              en: "19 Level 450 Elite dinos with 100% buyer imprint (100,000–300,000 pts, including new E19 Andrewsarchus), new Ascendant Andrewsarchus Saddle (S18: 85 armor, 160% dmg, 1,800 pts) and all 3 permanent Titans (10,000,000 pts, no cryo).",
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
              es: "Activa /balas una vez para que tus Fabricators y Tek Replicators encendidos (hasta 180m) sigan encolando balas ARB automáticamente mientras tengan materiales (escribe /balas otra vez para apagar). Además, /shopsell ahora se divide limpiamente en /shopsell recursos (R1–R15) y /shopsell artefactos (A1–A11).",
              en: "Toggle /craftarb ON once so powered tribe Fabricators & Tek Replicators (up to 180m) keep queuing ARB automatically while materials exist (type /craftarb again to stop). Also split /shopsell cleanly into /shopsell resources (R1–R15) and /shopsell artifacts (A1–A11).",
              ja: "/craftarb を1回ONにするだけで、180m以内の稼働中旋盤・レプリケーターに素材がある限り自動でAR弾を生産キューへ追加し続けます（再入力でOFF）。また /shopsell を資源（R1〜R15）とアーティファクト（A1〜A11）に整理しました。"
            },
            cmd: "/balas"
          },
          {
            tag: { es: "Fix", en: "Fix", ja: "不具合修正" },
            title: {
              es: "Fix de tameo pasivo en Crystal Wyverns nivel 150–300",
              en: "Fixed passive taming for Level 150–300 Crystal Wyverns",
              ja: "Lv.150〜300 クリスタルワイバーンの手渡しテイム修正"
            },
            detail: {
              es: "Ajustado el intervalo pasivo (0.15x) y drenaje de comida salvaje (10x) para que los Crystal Wyverns de nivel 150 hasta 300 se puedan tamear limpiamente tanto con Cristal Primigenio como con cristal normal sin que se estanquen ni pierdan progreso.",
              en: "Tuned passive tame interval (0.15x) and wild food drain (10x) so Level 150–300 Crystal Wyverns tame smoothly with both Primal Crystal and regular Crystal without stalling or losing progress.",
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
