
// ==UserScript==
// @name         Stockfish Minimal Chess Analyzer
// @namespace    blackout.chess
// @version      1.0
// @description  Minimal Stockfish move display for Chess.com analysis
// @match        https://www.chess.com/analysis*
// @match        https://www.chess.com/game/*
// @grant        none
// ==/UserScript==

(() => {
    'use strict';

    const display = document.createElement('div');
    display.textContent = 'BEST MOVE: --';

    Object.assign(display.style, {
        position: 'fixed',
        top: '90px',
        right: '22px',
        color: '#999',
        fontSize: '12px',
        fontFamily: 'Arial, sans-serif',
        opacity: '0.8',
        zIndex: '999999',
        pointerEvents: 'none'
    });

    document.body.appendChild(display);

    // Stockfish engine is intentionally not started
    // until a completed or study position is supplied.

    window.addEventListener('message', event => {
        if (event.data?.type === 'STOCKFISH_BEST_MOVE') {
            display.textContent =
                'BEST MOVE: ' + event.data.move;
        }
    });

})();
