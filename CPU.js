// cpu.js
(function() {
    // ファイル内で保持する変数（回避用など）
    let cpuEvadeTimer = 0;
    let cpuEvadeDir = 1;

    window.CPULogic = {
        think: function(p2, p1, walls, tempWalls, isPaused, cpuLevel) {
            // 安全チェック
            if (!p2 || !p1 || !p2.isAlive || !p1.isAlive || isPaused) return;
            if (typeof THREE === 'undefined') return;

            let cpuMS = p2.moveSpeed;
            let cpuTS = p2.turnSpeed;
            if (p2.isLimitBreaking) {
                cpuMS *= (1.3 / 1.1);
                cpuTS *= (1.3 / 1.1);
            }

            const now = Date.now();
            const toTarget = new THREE.Vector3().subVectors(p1.mesh.position, p2.mesh.position);
            const distance = toTarget.length();
            
            // 角度計算
            const angleToTarget = Math.atan2(toTarget.x, toTarget.z);
            let angleDiff = angleToTarget - p2.mesh.rotation.y;
            while (angleDiff > Math.PI) angleDiff -= Math.PI * 2;
            while (angleDiff < -Math.PI) angleDiff += Math.PI * 2;

            // 1. 障害物検知センサー
            const moveDir = new THREE.Vector3(0, 0, 1).applyQuaternion(p2.mesh.quaternion);
            const wallSensor = new THREE.Raycaster(p2.mesh.position.clone().add(new THREE.Vector3(0,0.5,0)), moveDir);
            const wallDist = wallSensor.intersectObjects([...walls, ...tempWalls]);

            // 2. 移動・回避ロジック
            if (wallDist.length > 0 && wallDist[0].distance < 5) {
                if (cpuEvadeTimer <= 0) {
                    cpuEvadeTimer = 30;
                    cpuEvadeDir = Math.random() > 0.5 ? 1 : -1;
                }
            }

            if (cpuEvadeTimer > 0) {
                p2.mesh.rotation.y += cpuTS * 1.2 * cpuEvadeDir;
                p2.mesh.translateZ(cpuMS * 0.8);
                cpuEvadeTimer--; 
            } else {
                if (Math.abs(angleDiff) > 0.15) {
                    p2.mesh.rotation.y += Math.sign(angleDiff) * cpuTS;
                }
                if (distance > 12) {
                    p2.mesh.translateZ(cpuMS);
                } else if (distance < 7) {
                    p2.mesh.translateZ(-cpuMS);
                }
            }

            // 3. 射撃ロジック
            const raycaster = new THREE.Raycaster(p2.mesh.position.clone().add(new THREE.Vector3(0,0.5,0)), toTarget.clone().normalize());
            const intersects = raycaster.intersectObjects([...walls, ...tempWalls]);
            const hasClearShot = !(intersects.length > 0 && intersects[0].distance < distance);

            if (hasClearShot) {
                if (Math.abs(angleDiff) > 0.05) { 
                    p2.mesh.rotation.y += Math.sign(angleDiff) * cpuTS * 0.5;
                }

                if (!p2.lastShotTime) p2.lastShotTime = 0;
                // レベルに応じて射撃間隔を調整（Lv1:遅い、Lv9:速い）
                const shootInterval = 1000 - (cpuLevel * 50); 

                if (now - p2.lastShotTime > shootInterval && p2.ammo > 0 && !p2.isReloading) {
                    const originalRotation = p2.mesh.rotation.y;
                    const errorRange = 1 - (cpuLevel * 0.11);
                    const aimError = (Math.random() - 0.5) * errorRange;
                    
                    p2.mesh.rotation.y += aimError;
                    if (window.shoot) window.shoot(p2); 
                    p2.mesh.rotation.y = originalRotation;
                    p2.lastShotTime = now;
                }
            }

            // 4. アクションスキルの使用
            if (p2.actionType && p2.actionCool <= 0) {
                let shouldPower = false;
                switch (p2.actionType) {
                    case 'Laser': if (hasClearShot && Math.abs(angleDiff) < 0.3) shouldPower = true; break;
                    case 'Mine': if (distance < 8) shouldPower = true; break;
                    case 'Wall': if (hasClearShot && distance < 15) shouldPower = true; break;
                    case 'Teleport': if (distance < 5) shouldPower = true; break;
                    case 'Jet': if (distance > 20) shouldPower = true; break;
                    case 'Turn': if (Math.abs(angleDiff) > Math.PI * 0.5) shouldPower = true; break;
                    case 'Decoy': if (Math.random() < 0.02) shouldPower = true; break;
                    case 'LimitBreak': if (distance < 20 && hasClearShot) shouldPower = true; break;
                }
                if (shouldPower && window.triggerActionStart) {
                    window.triggerActionStart(p2);
                }
            }
        }
    };
})();