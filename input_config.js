// input_config.js

// 2Pモード専用の固定キー設定
const FIXED_KEYS_2P = {
    p1: { up: 'KeyW', down: 'KeyS', left: 'KeyA', right: 'KeyD', shot: 'KeyQ', skill: 'ShiftLeft' },
    p2: { up: 'ArrowUp', down: 'ArrowDown', left: 'ArrowLeft', right: 'ArrowRight', shot: 'Slash', skill: 'ShiftRight' }
};

// モードに応じて使用するキーを決定する関数
window.getGameKeyConfig = (isCPUMode, customKeysP1) => {
    if (!isCPUMode) {
        // 2Pモードなら、カスタム設定を無視して固定値を返す
        console.log("2P Mode: Using Fixed Default Keys");
        return {
            p1: FIXED_KEYS_2P.p1,
            p2: FIXED_KEYS_2P.p2
        };
    } else {
        // 1Pモード（CPU戦）なら、保存されているカスタム設定を使用
        console.log("1P Mode: Using Custom Keys");
        return {
            p1: customKeysP1,
            p2: FIXED_KEYS_2P.p2 // CPU側（P2）はデフォルトのまま
        };
    }
};