// weather.js

const WeatherManager = {
    current: 'clear',
    
    // 天候の定義
    types: {
        clear: { name: '晴天', color: null, density: 0 },
        fog:   { name: '霧',   color: 0xcccccc, density: 0.04 } // 密度は要調整
    },

    // 天候をランダムに決定
    setRandomWeather() {
        const keys = Object.keys(this.types);
        this.current = keys[Math.floor(Math.random() * keys.length)];
        this.apply();
        return this.types[this.current];
    },

    // Three.jsのシーンに反映
    apply() {
    const config = this.types[this.current];
    
    // scene や renderer が定義されていない場合は、コンソールに警告を出して終了
    if (typeof scene === 'undefined' || typeof renderer === 'undefined') {
        console.warn("WeatherManager: scene または renderer が未定義のため適用をスキップしました。");
        return;
    }

    if (this.current === 'fog') {
        scene.fog = new THREE.FogExp2(config.color, config.density);
        renderer.setClearColor(config.color);
    } else {
        scene.fog = null;
        renderer.setClearColor(0x000000);
    }
}
};

// グローバルに公開
window.WeatherManager = WeatherManager;


