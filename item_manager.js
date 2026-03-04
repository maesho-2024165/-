// item_manager.js
// item_manager.js の冒頭に追加
import * as THREE from 'three';
class ItemManager {
    constructor(scene, walls) {
        this.scene = scene;
        this.walls = walls; 
        this.items = {};    
        this.itemCounter = 0;
        this.spawnTimer = 0; // タイマー用
    }

    // --- 自動生成ロジック (update関数内で呼び出す) ---
    updateAutoSpawn(deltaTime) {
        // オフラインモード、またはオンラインのホストのみが生成権限を持つ
        if (window.isOnlineMode && !window.isHost) return;

        this.spawnTimer += deltaTime;

        // 30秒 (30000ミリ秒) ごとに実行
        if (this.spawnTimer >= 5000) {
            console.log("30秒経ったのでアイテムを生成します");
            this.spawnItem('radar');
            this.spawnTimer = 0; // タイマーリセット
        }
    }

    // アイテムを生成して配置する
    spawnItem(type = 'radar') {
        let x, z, isSafe = false, attempts = 0;
        
        // 壁を避けるループ
        while (!isSafe && attempts < 50) {
            x = (Math.random() - 0.5) * 44; 
            z = (Math.random() - 0.5) * 44;
            
            isSafe = this.walls.every(w => {
                const dx = Math.abs(x - (w.x || 0));
                const dz = Math.abs(z - (w.z || 0));
                const wallW = w.w || 1;
                const wallD = w.d || 1;
                return dx > (wallW / 2 + 1.5) || dz > (wallD / 2 + 1.5);
            });
            attempts++;
        }

        const id = 'item_' + Date.now() + '_' + this.itemCounter++;
        this.createItemMesh(id, x, z, type);

        // オンラインなら送信
        if (window.isOnlineMode && window.conn && window.conn.open) {
            window.conn.send({ type: 'ITEM_SPAWN', id, x, z, itemType: type });
        }
    }

    createItemMesh(id, x, z, type) {
        // 見た目：宝石のような形状
        const geo = new THREE.OctahedronGeometry(0.7, 0);
        const mat = new THREE.MeshStandardMaterial({ 
            color: 0x00ffff, 
            emissive: 0x00ffff, 
            emissiveIntensity: 1,
            transparent: true,
            opacity: 0.9
        });
        const mesh = new THREE.Mesh(geo, mat);
        mesh.position.set(x, 1, z);
        this.scene.add(mesh);
        this.items[id] = { id, type, mesh };
    }

    // 毎フレームの更新（回転と当たり判定）
    update(players, deltaTime) {
        this.updateAutoSpawn(deltaTime); // 自動生成チェック

        Object.keys(this.items).forEach(id => {
            const item = this.items[id];
            item.mesh.rotation.y += 0.05;
            item.mesh.position.y = 1 + Math.sin(Date.now() * 0.005) * 0.2;

            players.forEach(p => {
                if (!p.isAlive) return;
                const dist = item.mesh.position.distanceTo(p.mesh.position);
                if (dist < 1.8) {
                    this.onPickUp(id, p.id);
                }
            });
        });
    }

    onPickUp(itemId, playerId) {
        const item = this.items[itemId];
        if (!item) return;

        // オンラインなら取得を通知
        if (window.isOnlineMode && window.conn && window.conn.open) {
            window.conn.send({ type: 'ITEM_PICKUP', itemId, playerId, itemType: item.type });
        }

        console.log(`アイテム取得！ プレイヤー: ${playerId}`);
        this.removeItem(itemId);
        
        if (window.applyItemEffect) {
            window.applyItemEffect(item.type, playerId);
        }
    }

    removeItem(id) {
        if (this.items[id]) {
            this.scene.remove(this.items[id].mesh);
            delete this.items[id];
        }
    }
}