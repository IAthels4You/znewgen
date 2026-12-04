// Z NEW GEN — Patch Notes Data (ES / EN / JA)
// Para agregar un nuevo parche en el futuro, anade un nuevo objeto AL PRINCIPIO del arreglo PATCH_NOTES
// y cambia `latest: false` en el parche anterior.

window.PATCH_NOTES = [
  {
    id: "v2.2",
    version: "v2.2",
    date: "2026-12-05",
    latest: true,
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
      es: "Este sábado estrenamos dos grandes mejoras juntas: (1) el Coliseo oficial 100% vanilla con 7 modalidades (1v1/3v3 Armas, Dinos Azul vs Verde, FFA Armas, Bola Royale y Solo Garrote), equipos con nombre, apuestas de puntos (tope 10k) y Top Semanal; y (2) una experiencia mucho más fácil para que nadie memorice comandos: entregas PvE automáticas en Z-Market con /yes o /no, ficha única /yo, Racha Diaria automática que NO se reinicia al Día 7 y solo 4 comandos maestros (/yo, /kit, /shop, /arena).",
      en: "This Saturday we launch two major upgrades together: (1) the 100% vanilla official Colosseum with 7 modes (1v1/3v3 Weapons, Blue vs Green Dinos, FFA Weapons, Bola Royale & Club KO), named teams, point betting (10k cap) & Weekly Top; and (2) a streamlined player experience: auto-detected Z-Market PvE deliveries with /yes or /no, unified /me profile, auto-claimed Daily Streak that NEVER resets at Day 7, and just 4 master commands (/me, /kit, /shop, /arena).",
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
              es: "Todos pelean en igualdad total con armadura Flak teñida en Azul y Verde reales y presets rotativos balanceados (125%–140% de daño: Escopeta, Franco, Longneck, Rifle de Asalto, Arco Compuesto, Espada/Pica y Látigo). Todas las armas llegan cargadas — incluido el Arpón ya cargado con Red y la cantimplora llena — y colocadas automáticamente en tus teclas 1–0 para que solo entres a pelear.",
              en: "Everyone fights on a level playing field with bright Blue vs Green dyed Flak armor and balanced rotating presets (125%–140% damage: Pump Shotgun, Fab Sniper, Longneck, Assault Rifle, Compound Bow, Sword/Pike & Whip). Every weapon spawns pre-loaded — including the Harpoon pre-loaded with a Net Projectile and a full Canteen — and auto-placed on hotbar keys 1–0 so you just jump in and fight.",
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
              es: "En 3v3 se generan 1 dino pesado rápido en espejo (Therizino, Dire Bear, Allosaurus, Woolly Rhino o Carno) + 2 dinos ágiles (Thylacoleo, Raptor, Sabertooth, Terror Bird, Direwolf, Deinonychus o Ravager) por lado, pintados Azul y Verde. Incluye regla suave de Ring-Out (3s) si suben a las escaleras; gana el equipo que elimine a todos los rivales.",
              en: "In 3v3, 1 mirrored fast heavy dino (Therizino, Dire Bear, Allosaurus, Woolly Rhino, or Carno) + 2 agile dinos (Thylacoleo, Raptor, Sabertooth, Terror Bird, Direwolf, Deinonychus, or Ravager) spawn per side in Blue vs Green. Includes a smooth 3s Ring-Out rule on the stairs; victory goes to the team that eliminates all opponents.",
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
              es: "Modos especiales organizados por administración sin afectar el ranking ELO (sin límite de participantes): en Bola Royale el primero que te atrapa con boleadora te elimina al instante; en Solo Garrote recibes un garrote irrompible y quien se duerme queda fuera.",
              en: "Special admin-hosted events that never affect Ranked ELO (no player cap): in Bola Royale getting bola'd eliminates you instantly; in Club Knockout everyone gets a high-durability club and falling unconscious eliminates you.",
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
              es: "Crea tu equipo con nombre (/equipo crear), invita amigos o ábrelo al público (/equipo abrir) para entrar juntos a 3v3 y competir en el Ranking Semanal. Los espectadores pueden apostar hasta 10,000 puntos durante la espera (3m en FFA; baja automáticamente a 60s cuando 1v1/3v3 se llena). Si alguien se deja ganar, el duelo se anula y se devuelven las apuestas.",
              en: "Create a named team (/team create), invite friends or open it to anyone (/team open) to queue together in 3v3 and climb the Weekly Ranking. Spectators can bet up to 10,000 points during the wait window (3m for FFA; auto-shortens to 60s when 1v1/3v3 fills). Match-fixing is automatically caught, annulling the match and refunding all bets.",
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
              es: "Ahora basta con escribir /duelo, /shop, /base o /misiones y responder con un número (/1, /2, /3... o /0 para cerrar): en /duelo eliges modalidad, Ranked o Casual y si es abierto al aire o reto directo con /retar <Jugador o Equipo> (aceptan con /yes); en /shop navegas categorías, páginas y compras x1/x5/x10 sin memorizar IDs.",
              en: "Simply type /duel, /shop, /base, or /missions and reply with a number (/1, /2, /3... or /0 to close): /duel walks you through mode, Ranked/Casual, and open match vs direct /challenge <Player or Team> (accepted with /yes); /shop lets you browse categories, pages, and buy x1/x5/x10 without memorizing item IDs.",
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
              en: "No more memorizing dozens of commands: bringing a PvE mission dino into Z-Market triggers an automatic popup—just reply /yes or /no. The exact same universal flow works for claiming free kits, accepting Colosseum team/match invites, and picking your language once on first join.",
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
              en: "Valhalla now announces 10 minutes early (18:50) revealing that match's Breedable Lvl 450 Elite Dino upfront. A temporary PvE Prep SafeZone (green bubble) spawns right outside the main dome—/valhalla (cooldown reduced from 90s to 10s) teleports you there to uncryo dinos and gear up safely before crossing into battle.",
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
              es: "Bóveda Suprema ajustada a 250 Elemento y Drops Rojos a 5–10 Elemento. Al caer el Guardián, los 500 Elemento se reparten al Top 3 de daño al Jefe (250 / 150 / 100 con 3+, 300 / 200 con 2, 500 con 1) y el Chibi Épico del Guardián se entrega al #1 en daño.",
              en: "Supreme Vault adjusted to 250 Element and Red Drops to 5–10 Element. On Guardian kill, 500 total Element is split among the Top 3 Boss damage dealers (250 / 150 / 100 for 3+, 300 / 200 for 2, 500 for 1) and the Epic Chibi goes to the #1 damage dealer.",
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
              en: "When killed in PvP, landing in the PvE Prep SafeZone via /valhalla shows your killer—getting Revenge awards 2x War Score (+80 WS). Your live rank (#X of Y) is sent privately every 45s without exposing the leader, and all alerts use large vivid-purple banners with an anti-overlap queue.",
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
              es: "Basado en el feedback de la comunidad: añadimos la Caña de Pescar Artesanal / Mastercraft (ID: T6 · 1,200 pts) en la tienda para ofrecer una alternativa sólida de farmeo de planos sin depender 24/7 del Gólem de Lava. Además, todos los Dinos Élite Nivel 450 (E1–E19) ahora se entregan con 100% Impronta al comprador, manteniéndose castrados para preservar el equilibrio: dinos fuertes listos para usar en tienda, mientras el tameo salvaje, la crianza, las mutaciones y los eventos siguen siendo el camino real para criar líneas superiores.",
              en: "Based on community feedback: added a Mastercraft Fishing Rod (ID: T6 · 1,200 pts) to the shop to give everyone a solid way to farm blueprints without having to grind Lava Golem 24/7. Additionally, all Level 450 Elite Shop dinos (E1–E19) are upgraded to 100% buyer imprint while staying neutered—giving you a strong, ready-to-go dino while keeping wild hunting, breeding, mutations, and events as the true path for breeders.",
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
              en: "Removed the escalating 60s / 120s / 240s PvP respawn penalty—respawns are now a flat 10 seconds for faster, non-stop PvP action.",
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
              es: "Ahora el Escudo de Novato (NPP) NUNCA se cancela por golpes accidentales al farmear o rozar estructuras/dinos; el daño PvP se bloquea en ambos sentidos y la única forma de desactivarlo antes de las 72h es escribir manualmente /npp off o /pvp.",
              en: "New Player Protection (NPP) is no longer lost accidentally when farming near structures or dinos—PvP damage is safely blocked both ways and the ONLY way to disable NPP early is typing /npp off or /pvp.",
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
