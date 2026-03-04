// multiplayer.js の中身

let peer = null;
window.conn = null; // ここで宣言しておく
let opponentReady = false;
// ホストとして部屋を作成（PeerID発行）
// ホストとして部屋を作成（数字4桁版）
window.createOnlineRoom = () => {
    window.isHost = true;
    // 0000から9999までのランダムな数字を生成
    const shortId = Math.floor(Math.random() * 10000).toString().padStart(4, '0');
    
    // PeerJSをその数字IDで初期化
    peer = new Peer(shortId);

    peer.on('open', (id) => {
        console.log('My ID:', id);
        // HTML側の表示場所（generated-id-display）を更新
        const display = document.getElementById('generated-id-display');
        if (display) display.innerText = id;
        
       // 修正前: alert("ID [" + id + "] を発行しました...");
showLobbyNotice("ROOM CREATED", "ID [" + id + "] を発行しました。\n対戦相手に伝えてください。");
    });

    peer.on('error', (err) => {
        if (err.type === 'unavailable-id') {
            alert("IDが既に使用されています。もう一度発行してください。");
        } else {
            console.error("PeerJS Error:", err);
        }
    });

    peer.on('connection', (connection) => {
        window.conn = connection; // window.conn に代入
        setupCommunication();
    });
};

// ゲストとして部屋に参加
window.joinOnlineRoom = () => {
    window.isHost = false;
    const targetId = document.getElementById('join-id-input').value;
    //if (!targetId) return alert("IDを入力してください");

    peer = new Peer();
    peer.on('open', () => {
        window.conn = peer.connect(targetId); // window.conn に代入
        setupCommunication();
    });
};

// multiplayer.js

window.isHost = false; // 自分がホストかどうか
// 通信のセットアップ
// 通信のセットアップ
function setupCommunication() {
    window.conn.on('open', () => {
        window.isOnlineMode = true;
        if (peer.id.length === 4) { 
            window.isHost = true; // 4桁IDを発行したならホスト
            console.log("あなたは PLAYER 1 (HOST) です");
        } else {
            window.isHost = false; // 接続した側ならゲスト
            console.log("あなたは PLAYER 2 (GUEST) です");
        }
 
        // 自分がホスト（PeerIDが4桁）の場合
        if (peer.id.length === 4) { // 自分がホスト
    let selectedStage = document.getElementById('online-stage-select').value;
    
    // ★ ホスト側でランダム抽選を行う
    if (selectedStage === 'random') {
        const stageSelect = document.getElementById('online-stage-select');
        const options = Array.from(stageSelect.options).filter(opt => opt.value !== 'random');
        selectedStage = options[Math.floor(Math.random() * options.length)].value;
        console.log("🎲 ホストがランダムステージを決定しました:", selectedStage);
    }

    const selectedTime = document.getElementById('online-time-limit').value;
    const selectedWin = document.getElementById('online-win-condition').value;
    const selectedWeather = document.getElementById('online-weather-select').value; // 追加

    // ゲーム本体のセレクトボックスに抽選結果を反映
    document.getElementById('stage-select').value = selectedStage;
    document.getElementById('time-limit').value = selectedTime;
    document.getElementById('win-condition').value = selectedWin;
    document.getElementById('weather-select').value = selectedWeather;

    if(window.saveGameSettings) window.saveGameSettings();

    // ゲストには「確定したステージ名」を送る
    const roomRules = {
        type: 'ROOM_RULES',
        stage: selectedStage, // ここが確定した名前になっている
        time: selectedTime,
        winCondition: selectedWin,
        weather: selectedWeather // ★追加
    };
    window.conn.send(roomRules);
            console.log("ホスト：自分自身にルールを適用し、ゲストへ送信しました", roomRules);
        }
        
        // 修正前: alert("マッチング成功！");
showLobbyNotice("CONNECTION ESTABLISHED", "マッチングに成功しました！\nまもなくカスタマイズ画面に移動します。");

// 2秒後に自動で画面を切り替える（UX向上）
setTimeout(() => {
        window.closeLobbyNotice();
        window.goToOnlineCustom(); // カスタム画面を表示

        // 画面が表示された直後に、実際の関数 updateCustomTank を実行する
        setTimeout(() => {
            const p1TabBtn = document.getElementById('tab-p1'); // IDで取得
            const p2TabBtn = document.getElementById('tab-p2');

            if (window.isHost) {
                if (p2TabBtn) p2TabBtn.style.display = 'none'; // 2Pタブを隠す
                if (p1TabBtn) p1TabBtn.style.display = 'block';
                if (window.updateCustomTank) window.updateCustomTank('p1'); // 1Pとして初期化
            } else {
                if (p1TabBtn) p1TabBtn.style.display = 'none'; // 1Pタブを隠す
                if (p2TabBtn) p2TabBtn.style.display = 'block';
                if (window.updateCustomTank) window.updateCustomTank('p2'); // 2Pとして初期化
            }
        }, 150); // HTML側の処理が終わるのを少し待ってから実行

    }, 2000);
});

    // 相手からのデータ受信
    // 相手からのデータ受信
    window.conn.on('data', (data) => {
        if (data.type === 'ROOM_RULES') {
            document.getElementById('stage-select').value = data.stage;
            document.getElementById('time-limit').value = data.time;
            document.getElementById('win-condition').value = data.winCondition;
            document.getElementById('weather-select').value = data.weather; // ★追加
            if(window.saveGameSettings) window.saveGameSettings();
            // ★追加：ここで即座に霧を反映させる
        if (window.updateFog) {
            const weatherVal = data.weather;
            // 数値ならその天候を適用、randomならその時点では何もしない(開始時に決まるため)
            if (weatherVal !== 'random') {
                window.updateFog(parseInt(weatherVal));
            }
        }
        }
        

if (data.type === 'READY_SIGNAL') {
    // 自分がホストなら相手は p2、ゲストなら相手は p1
    const opponentId = window.isHost ? 'p2' : 'p1';
    
    // スキルデータを保存
    playerSkills[opponentId] = data.skills;
    
    // ★重要：相手のオブジェクト（p1またはp2）にステータスを反映
    const opponentObj = (opponentId === 'p1') ? window.p1 : window.p2;
    if (opponentObj && window.applySkillsToPlayer) {
        window.applySkillsToPlayer(opponentObj, data.skills);
        console.log(`相手(${opponentId})のステータススキルを同期しました`, data.skills);
    }

    opponentReady = true;
    checkBothReady();
}

  if (data.type === 'TRANSFORM') {
    // ログを追加して、データが届いているか確認
    // console.log("受信データ:", data); 

    const p1 = window.p1;
    const p2 = window.p2;
   

    if (!p1 || !p2) {
        console.error("同期エラー: window.p1/p2 が未定義です");
        return;
    }

    const targetTank = window.isHost ? p2 : p1; 
    
   // multiplayer.js の TRANSFORM 受信部分
if (targetTank && targetTank.mesh) {
    targetTank.mesh.position.x = data.x;
    targetTank.mesh.position.z = data.z;
    targetTank.mesh.rotation.y = data.ry;
    
    // ここを修正：turretが存在する場合のみ実行する
    if (targetTank.turret && targetTank.turret.rotation) {
        targetTank.turret.rotation.y = data.turretRy;
    }
}
}
 
  // 射撃同期 (TRANSFORMのif文が終わった後に書く)
      // multiplayer.js の受信部分
if (data.type === 'SHOOT') {
    console.log("★SHOOTデータを受信！ 撃った人:", data.shooterId);
    const shooter = (data.shooterId === 'p1') ? window.p1 : window.p2;
    console.log("特定されたオブジェクト:", shooter);
    console.log("window.shootの有無:", typeof window.shoot);

    if (shooter && window.shoot) {
        window.shoot(shooter); 
    }
}
// conn.on('data', (data) => { ... }) の中
if (data.type === 'USE_SKILL') {
    const shooter = (data.shooterId === 'p1') ? window.p1 : window.p2;
    if (shooter) {
        shooter.actionType = data.skillType; 
        if (window.triggerActionStart) {
            // 第2引数に true を渡して強制発動
            window.triggerActionStart(shooter, true);
        }
    }
}
// multiplayer.js の中
if (data.type === 'HIT') {
    const victim = (data.victimId === 'p1') ? window.p1 : window.p2;
    const attacker = (data.attackerId === 'p1') ? window.p1 : window.p2;

    if (victim && attacker) {
        // ★ victim.isAlive のチェックをあえて外すことで、
        // 自分の画面で避けていても相手の「当たり」を優先して同期させます。
        console.log("★強制HIT同期を受信:", data.victimId);

        // すでに死んでいる場合でも、念のため playerHit を呼んでスコアと復活を確実に合わせる
        if (window.playerHit) {
            window.playerHit(victim, attacker);
        }
    }
}
if (data.type === 'READY_SIGNAL') {
    // 相手のIDを特定
    const opponentId = window.isHost ? 'p2' : 'p1';
    
    // 届いたスキルをグローバル変数に保存（これが startGame で使われる）
    playerSkills[opponentId] = data.skills;
    
    console.log(`【READY受信】相手(${opponentId})のスキルを保存しました:`, data.skills);

    // すでにゲームオブジェクト(p1/p2)が存在している場合のみ即時反映
    const opponentObj = (opponentId === 'p1') ? window.p1 : window.p2;
    if (opponentObj && window.applySkillsToPlayer) {
        window.applySkillsToPlayer(opponentObj, data.skills);
    }

    opponentReady = true;
    checkBothReady();
}
// multiplayer.js の data 受信部
if (data.type === 'FOG_SYNC') {
    console.log("霧データを受信:", data.fogIndex);
    if (window.updateFog) {
        window.updateFog(data.fogIndex); // 届いた番号を渡して実行
    } else {
        console.error("updateFog 関数が見つかりません");
    }
}
// --- アイテム出現の同期 ---
if (data.type === 'ITEM_SPAWN') {
    console.log("アイテム出現を受信:", data.type);
    if (window.itemManager) {
        window.itemManager.createItemMesh(data.id, data.x, data.z, data.itemType);
    }
}

// --- アイテム取得の同期 ---
if (data.type === 'ITEM_PICKUP') {
    console.log("アイテム取得を受信:", data.itemId, "拾った人:", data.playerId);
    if (window.itemManager) {
        window.itemManager.removeItem(data.itemId);
        // 拾ったプレイヤーにエフェクトを適用
        if (window.applyItemEffect) {
            window.applyItemEffect(data.itemType, data.playerId);
        }
    }
}
    });
    
};


// multiplayer.js の sendReadySignal 関数
window.sendReadySignal = () => {
    if (!window.conn) return;

    // 自分の役割 (Host=p1, Guest=p2)
    const myRole = window.isHost ? 'p1' : 'p2';

    // 1. タンクバトル.html の保存形式(tank_battle_settings)から読み出す
    const data = localStorage.getItem('tank_battle_settings');
    let mySkills = [null, null, null];

    if (data) {
        const config = JSON.parse(data);
        // ホストなら p1Skills、ゲストなら p2Skills を取得
        mySkills = (window.isHost) ? config.p1Skills : config.p2Skills;
    }

    // 2. 自分のブラウザ上の playerSkills 変数にも反映させておく
    if (typeof playerSkills !== 'undefined') {
        playerSkills[myRole] = mySkills;
    }

    console.log(`【READY送信】自分の役割(${myRole})のスキルを送ります:`, mySkills);

    // 3. 相手に送信
    window.conn.send({
        type: 'READY_SIGNAL',
        skills: mySkills
    });
};

// 両者の準備完了をチェック
function checkBothReady() {
    const readyBtn = document.getElementById('online-ready-btn');
    // 自分がボタンを押済み かつ 相手がREADY
    if (readyBtn && readyBtn.disabled && opponentReady) {
        setTimeout(() => {
            window.startGame();
        }, 500);
    }
}

// 自分の位置・回転を送信
// multiplayer.js の sendMyTransform 関数を修正
// multiplayer.js の一番最後
window.sendMyTransform = () => {
    if (!conn || !conn.open) return;

    const p1 = window.p1;
    const p2 = window.p2;

    if (!p1 || !p2) return;

    const myTank = window.isHost ? p1 : p2;

    conn.send({
        type: 'TRANSFORM',
        x: myTank.mesh.position.x,
        z: myTank.mesh.position.z,
        ry: myTank.mesh.rotation.y,
        // ★ ここを修正（myTank.turret が無い場合に備える）
        turretRy: (myTank.turret && myTank.turret.rotation) ? myTank.turret.rotation.y : 0
    });
};
// 通知を表示する関数
function showLobbyNotice(title, text) {
    document.getElementById('lobby-notice-title').innerText = title;
    document.getElementById('lobby-notice-text').innerText = text;
    document.getElementById('lobby-notification').style.display = 'flex';
}

// 通知を閉じる関数
window.closeLobbyNotice = () => {
    document.getElementById('lobby-notification').style.display = 'none';
};
