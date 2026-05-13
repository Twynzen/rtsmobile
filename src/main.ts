import { defineCustomElements } from '@ionic/core/loader';
import '@ionic/core/css/ionic.bundle.css';
import './style.css';
import { createGame } from './game/core/GameLoop';

defineCustomElements(window);

const gameRoot = document.getElementById('game');
const hud = document.getElementById('hud');
if (!gameRoot || !hud) throw new Error('Missing root elements');

const game = createGame(gameRoot, hud);
game.start();
