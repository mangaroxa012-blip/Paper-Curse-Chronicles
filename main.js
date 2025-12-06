/* main.js - creates Phaser game and registers scenes (UMD style) */

(function(){
  // Scenes will be attached to window namespace
  const config = {
    type: Phaser.AUTO,
    width: 960,
    height: 540,
    backgroundColor: '#1b1b1b',
    physics: { default: 'arcade', arcade: { gravity: { y: 1000 }, debug: false } },
    scale: { mode: Phaser.Scale.FIT, autoCenter: Phaser.Scale.CENTER_BOTH },
    scene: [ window.BootScene, window.PreloadScene, window.MenuScene, window.WorldMapScene, window.RunAndGunScene, window.BossScene ]
  };
  window.addEventListener('load', ()=> { window.game = new Phaser.Game(config); });
})();
