// recoil.js
window.TankRecoil = {
    // 各プレイヤーの現在の反動値を保持
    data: {
        p1: { bodyz: 0, gunz: 0 },
        p2: { bodyz: 0, gunz: 0 }
    },

    // 撃った瞬間に呼び出す関数
    fire: function(playerId) {
        const d = this.data[playerId];
        d.bodyz = -0.4; // 車体のノックバック量
        d.gunz = -0.6;  // 砲身のスライド量
    },
// ★追加：反動中かどうかを判定する関数
    isRecoiling: function(playerId) {
        const d = this.data[playerId];
        // 反動値（bodyzやgunz）がほぼ0（-0.01以上）になるまでを「反動中」とみなす
        // 数値は好みに合わせて調整してください（例: -0.05など）
        return d.bodyz < -0.01 || d.gunz < -0.01;
    },
    // 毎フレーム呼び出して数値を元に戻す（イージング）
    update: function(p1Obj, p2Obj) {
        [p1Obj, p2Obj].forEach(p => {
            const d = this.data[p.id];

            // 数値を減衰させて 0 に戻していく
            d.bodyz *= 0.85;
            d.gunz *= 0.8;

            // --- 3Dモデルに反映 ---
            // 1. 車体全体の前後位置
            p.mesh.position.z += d.bodyz * Math.cos(p.mesh.rotation.y);
            p.mesh.position.x += d.bodyz * Math.sin(p.mesh.rotation.y);

            // 2. 砲身のスライド（createTankModelの構造に依存）
            // メッシュの中から CylinderGeometry を持つものを砲身として探す
            p.mesh.children.forEach(child => {
                if (child.geometry && child.geometry.type === 'CylinderGeometry') {
                    // 元の位置（1.2）に反動を加える
                    child.position.z = 1.2 + d.gunz;
                }
            });
        });
    }
};