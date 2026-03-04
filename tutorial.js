const TutorialData = {
    categories: [
        {
            id: 'basic',
            title: '基本操作',
            content: `
                <div class="manual-section">
                    <h3>■ 移動（PC / スマホ）</h3>
                    <p>・前進/後退: [W][S] / 左スティック上下<br>・旋回: [A][D] / 左スティック左右</p>
                    <h3>■ 攻撃</h3>
                    <p>・射撃: [Q] / 右ボタン<br>・リロード: 弾を撃ち尽くすと自動で開始されます。</p>
                    <h3>■ アクションスキル</h3>
                    <p>・発動: [Shift] / スキルボタン<br>※スキルゲージが満タンの時のみ使用可能です。</p>
                    <h3>■ 操作設定について</h3>
                    <p>操作設定は変えたい部分をクリックし、新しく設定したいキーを押すことで自分好みに変更することが可能です。また、スマホ用のタッチボタンも切り替えられます。</p>

                </div>
            `
        },
        {
            id: 'battle',
            title: '戦闘のルール',
            content: `
                <div class="manual-section">
                    <h3>■ 弾丸の跳ね返り</h3>
                    <p>このゲームの弾丸は<b>壁で1回だけ跳ね返ります</b>。遮蔽物に隠れている敵を、反射を利用して狙うことが可能です。</p>
                    <h3>■ 勝敗条件</h3>
                    <p>先に3ポイント先取したプレイヤーが最終的な勝者となります。</p>
                </div>
            `
        },
        {
            id: 'skills',
            title: 'スキルの仕組み',
            content: `
                <div class="manual-section">
                    <h3>■ スロットの役割</h3>
                    <p>カスタム画面で選ぶ3つの枠には役割があります。<br>
                    ・<b>スロット1 & 2</b>: パッシブ（常時強化）<br>
                    ・<b>スロット3</b>: アクション（Shiftで発動する技）</p>
                    <h3>■ 主な強化項目</h3>
                    <p>・速度強化: 機動力と旋回性能アップ<br>・射撃アシスト: 弾が大きくなり当てやすくなる（弾速は低下）<br>・弾速強化: 弾が速くなり、遠距離に強くなる（弾は小さくなる）</p>
                </div>
            `
        },
        {
            id: 'actions',
            title: 'アクション解説',
            content: `
                <div class="manual-section">
                    <h3>■ 特殊アクションについて</h3>
                    <p>・<b>特殊アクションはゲージが満タンの時に（弾数の下のバー）アクションボタンを押すことで使用可能です。また、スキルごとの細かい内容はスキルカード一覧状態でカードを長押しすることで確認できます<br>
                   
                </div>
            `
        }
    ]
};

window.startTutorial = () => {
    // 既存のオーバーレイがあれば削除（二重表示防止）
    const oldOverlay = document.getElementById('tutorial-overlay');
    if (oldOverlay) oldOverlay.remove();

    const overlay = document.createElement('div');
    overlay.id = 'tutorial-overlay';
    overlay.style = `
        position: fixed; top:0; left:0; width:100%; height:100%;
        background: rgba(0,0,0,0.95); z-index: 3000; display: flex;
        justify-content: center; align-items: center; font-family: 'Segoe UI', sans-serif;
    `;

    const container = document.createElement('div');
    container.className = 'glass-panel';
    container.style = `
        width: 90%; max-width: 900px; height: 85%; background: #0a0a0a;
        border: 2px solid var(--neon-blue); display: flex; flex-direction: row;
        box-shadow: 0 0 50px rgba(0, 255, 255, 0.2); position: relative;
    `;

    // 左側メニュー
    const menu = document.createElement('div');
    menu.style = `width: 220px; border-right: 1px solid #333; background: #111; display: flex; flex-direction: column;`;
    
    // 右側コンテンツ
    const viewer = document.createElement('div');
    viewer.id = 'manual-viewer';
    viewer.style = `flex: 1; padding: 40px; overflow-y: auto; color: #ddd; background: linear-gradient(135deg, #1a1a1a 0%, #050505 100%);`;

    TutorialData.categories.forEach((cat, index) => {
        const btn = document.createElement('div');
        btn.innerText = cat.title;
        btn.className = 'manual-menu-item';
        btn.style = `
            padding: 25px 20px; cursor: pointer; border-bottom: 1px solid #222;
            font-weight: bold; transition: 0.3s; color: #888; text-transform: uppercase;
        `;
        btn.onclick = () => {
            document.querySelectorAll('.manual-menu-item').forEach(i => {
                i.style.background = 'none';
                i.style.color = '#888';
                i.style.borderLeft = 'none';
            });
            btn.style.background = 'rgba(0, 255, 255, 0.1)';
            btn.style.color = 'var(--neon-blue)';
            btn.style.borderLeft = '4px solid var(--neon-blue)';
            viewer.innerHTML = `<h1 style="color:var(--neon-blue); margin-top:0; border-bottom:1px solid #333; padding-bottom:10px;">${cat.title}</h1>${cat.content}`;
        };
        menu.appendChild(btn);
        if(index === 0) btn.click();
    });

    // 閉じるボタン（右上の×）
    const closeBtn = document.createElement('div');
    closeBtn.innerHTML = "×";
    closeBtn.style = `
        position: absolute; top: 10px; right: 20px; font-size: 30px; 
        color: #666; cursor: pointer; transition: 0.2s;
    `;
    closeBtn.onclick = () => overlay.remove();
    closeBtn.onmouseover = () => closeBtn.style.color = '#fff';

    container.appendChild(menu);
    container.appendChild(viewer);
    container.appendChild(closeBtn);
    overlay.appendChild(container);
    document.body.appendChild(overlay);
};