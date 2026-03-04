// stage_data.js
window.StageData = {
    "tactical": {
        name: "テクニカルアリーナ",
        build: (addWall, addLowWall) => {
            // 外壁は自動生成されるので、内装のみ
　          addWall(0, 0, 6, 6);
            addWall(-12, 12, 1, 10);
            addWall(-16, 8, 8, 1); 
            addWall(12, -12, 1, 10); 
            addWall(16, -8, 8, 1);
            addWall(12, 12, 1, 10); 
            addWall(8, 16, 10, 1); 
            addWall(-12, -12, 1, 10); 
            addWall(-8, -16, 10, 1);
        }
         },
    "fortress": {
        name: "要塞",
        build: (addWall, addLowWall) => {
            addWall(0, 0, 4, 4);     // 中心部
addWall(7, 7, 14, 2);    // 北東L字1
addWall(7, 13, 2, 10);   // 北東L字2
addWall(-7, -7, 14, 2);  // 南西L字1
addWall(-7, -13, 2, 10); // 南西L字2
addWall(18, -10, 2, 15); // 東の縦長壁
addWall(-18, 10, 2, 15); // 西の縦長壁
        }
    },
    "city": {
        name: "都会",
        build: (addWall, addLowWall) => {
            // ビル群をイメージした配置
            for(let i = -1; i <= 1; i++) {
                for(let j = -1; j <= 1; j++) {
                    if(i === 0 && j === 0) continue;
                    addWall(i * 15, j * 15, 6, 6); // ビル
                    addLowWall(i * 15, j * 7, 4, 1); // ガードレール的な低壁
                }
            }
        }
    },
    "labyrinth": {
        name: "迷宮",
        build: (addWall, addLowWall) => {
           addWall(0, 0, 4, 4);     // 中央
addWall(7, 0, 2, 6);    // 中央東
addWall(-7, 0, 2, 6);   // 中央西
addWall(0, 7, 6, 2);    // 中央北
addWall(0, -7, 6, 2);   // 中央南
addWall(17, 0, 10, 2);    
addWall(-17, 0, 10, 2);  
addWall(0, 17, 2, 10);    
addWall(0, -17, 2, 10);  
addWall(15, 15, 10, 2);  // 北東・外郭A
addWall(15, 10, 2, 10);  // 北東・外郭B
addWall(-15, -15, 10, 2);// 南西・外郭A
addWall(-15, -10, 2, 10);// 南西・外郭B
addWall(-15, 15, 10, 2); // 北西・外郭A
addWall(-15, 10, 2, 10); // 北西・外郭B
addWall(15, -15, 10, 2); // 南東・外郭A
addWall(15, -10, 2, 10); // 南東・外郭B
            
        }
    },
    "the lone fortress": {
        name: "孤高の要塞",
        build: (addWall, addLowWall) => {
// --- 中央：1側の防衛拠点（十字型の要塞） ---
addWall(0, 0, 4, 4);       // 中心核
addWall(0, 8, 2, 6);       // 北の防壁
addWall(0, -8, 2, 6);      // 南の防壁
addWall(8, 0, 6, 2);       // 東の防壁
addWall(-8, 0, 6, 2);      // 西の防壁

// --- 中間層：1側が隠れながら狙撃し、多数側が遮蔽に使うエリア ---
addWall(12, 12, 4, 4);     // 北東の柱
addWall(-12, -12, 4, 4);   // 南西の柱
addWall(12, -12, 4, 4);    // 南東の柱
addWall(-12, 12, 4, 4);    // 北西の柱

// --- 外周：多数側の進撃ルート（身を隠すためのクランク） ---
// 北東エリア
addWall(18, 15, 2, 10);    
addWall(15, 20, 10, 2);    
// 南西エリア（点対称）
addWall(-18, -15, 2, 10);  
addWall(-15, -20, 10, 2);  
// 南東エリア（点対称）
addWall(18, -15, 2, 10);   
addWall(15, -20, 10, 2);   
// 北西エリア（点対称）
addWall(-18, 15, 2, 10);   
addWall(-15, 20, 10, 2);
addLowWall(15, 0, 19, 1);
addLowWall(-15, 0, 19, 1);
      }
    },
        "chaos": {
        name: "カオスアリーナ",
        build: (addWall, addLowWall) => {
            addWall(1, 11, 10, 5);
            addWall(-1, -11, 10, 5);
            addLowWall(-13, 15, 12, 7);
            addLowWall(13, -15, 12, 7);
            addWall(18, 12, 2, 7);
            addWall(-18, -12, 2, 7);
            addWall(0, 15, 5, 6);
            addWall(0, -15, 5, 6);
            addLowWall(8, 5, 6, 4);
            addLowWall(-8, -5, 6, 4);
            addWall(17, -18, 2, 3);
            addWall(-17, 18, 2, 3);
            addLowWall(-18, 9, 7, 11);
            addLowWall(18, -9, 7, 11);
            addWall(-8, -9, 13, 5);
            addWall(8, 9, 13, 5);
            addLowWall(9, -14, 10, 3);
            addLowWall(-9, 14, 10, 3);
            addWall(7, 11, 8, 4);
            addWall(-7, -11, 8, 4);
            addWall(17, -18, 7, 6);
            addWall(-17, 18, 7, 6);
        }
    },
    
        " crossroads": {
        name: "十字路",
        build: (addWall, addLowWall) => {
            addWall(17, 9, 1, 40);
            addWall(-17, -9, 1, 40);
            addWall(8, -11, 20, 1);
            addWall(-8, 11, 20, 1);
            addWall(-6, -11, 11, 1);
            addWall(6, 11, 11, 1);
            addLowWall(0, 0, 3, 24);
            addLowWall(0, 0, 3, 24);
            addWall(8, 0, 5, 5);
            addWall(-8, 0, 5, 5);
            addWall(0, -9, 8, 4);
            addWall(0, 9, 8, 4);
            addLowWall(0, 0, 17, 3);
            addWall(0, 0, 3, 3);
            addWall(-17, 10, 3, 3);
            addWall(-17, 12, 3, 3);
            addWall(0, 10, 3, 3);
            addWall(0, 12, 3, 3);
            addWall(17, -12, 3, 3);
            addWall(17, -10, 3, 3);
            addWall(0, -11, 3, 3);
            addWall(10, 11, 3, 3);
            addWall(0, -12, 3, 3);
            addWall(-11, -11, 3, 3);
            addWall(-18, -7, 1, 3);
            addWall(18, 7, 1, 3);
            addWall(-18, 6, 1, 3);
            addWall(18, -6, 1, 3);
            addWall(-18, -9, 1, 40);
            addWall(18, 9, 1, 40);
            addWall(18, -11, 1, 1);
            addWall(-18, 11, 1, 1);
            addWall(0, -1, 1, 1);
            addWall(0, 1, 1, 1);
            addWall(0, -1, 1, 1);
            addWall(0, 1, 1, 1);
            addWall(0, 0, 1, 1);
            addWall(1, 0, 1, 1);
            addWall(-1, 0, 1, 1);
            addWall(1, -1, 1, 1);
            addWall(-1, 1, 1, 1);
            addWall(1, 1, 1, 1);
            addWall(-1, -1, 1, 1);
        }
    },
        "Tactical": {
        name: "タクティカルアリーナ",
        build: (addWall, addLowWall) => {
            addWall(14, 10, 6, 11);
            addWall(-14, -10, 6, 11);
            addWall(2, 20, 8, 1);
            addWall(-2, -20, 8, 1);
            addWall(-2, 17, 1, 8);
            addWall(2, -17, 1, 8);
            addWall(-7, 21, 1, 8);
            addWall(7, -21, 1, 8);
            addWall(-7, 13, 10, 1);
            addWall(7, -13, 10, 1);
            addWall(-15, 17, 1, 8);
            addWall(15, -17, 1, 8);
            addLowWall(-13, 13, 3, 1);
            addLowWall(13, -13, 3, 1);
            addWall(2, 7, 10, 3);
            addWall(-2, -7, 10, 3);
            addWall(16, -7, 3, 3);
            addWall(-16, 7, 3, 3);
            addWall(23, -3, 3, 3);
            addWall(-23, 3, 3, 3);
            addWall(7, -3, 3, 3);
            addWall(-7, 3, 3, 3);
            addLowWall(19, -4, 3, 3);
            addLowWall(-19, 4, 3, 3);
            addWall(22, 10, 3, 3);
            addWall(-22, -10, 3, 3);
        }
    }
};