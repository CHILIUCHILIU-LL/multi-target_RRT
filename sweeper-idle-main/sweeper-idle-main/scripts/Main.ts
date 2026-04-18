import "./Boilerplate/Classes/Context2D";

import { Game } from "./Game/Classes/Game";

const game = new Game();

(game as any).saveGame = () => game.saveGame();
(game as any).loadGame = () => game.loadGame();
(game as any).togglePause = () => game.togglePause();
(game as any).getPaused = () => game.getPaused();
(game as any).hasSaveData = () => game.hasSaveData();
(game as any).clearSaveData = () => game.clearSaveData();

declare global {
    interface Window {
        sweeperGame: any;
    }
}

window.sweeperGame = game;

game.run();
