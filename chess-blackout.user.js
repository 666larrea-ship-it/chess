// ==UserScript==
// @name         Chess Blackout
// @namespace    https://github.com/666larrea-ship-it/chess
// @version      1.0.0
// @description  Minimal Chess.com analysis-mode indicator
// @author       666larrea-ship-it
// @match        https://www.chess.com/analysis*
// @match        https://www.chess.com/game/*
// @grant        none
// @inject-into  content
// ==/UserScript==

(function () {
    'use strict';

    // Keep this helper limited to analysis pages and completed-game review.
    // It does not provide move suggestions during live competitive games.
    if (!location.pathname.startsWith('/analysis') &&
        !document.querySelector('[data-testid*="review"], .game-over')) {
        return;
    }

    const ID = 'chess-blackout-indicator';

    function addIndicator() {
        if (!document.body || document.getElementById(ID)) return;

        const label = document.createElement('div');
        label.id = ID;
        label.textContent = 'BLACKOUT';
        Object.assign(label.style, {
            position: 'fixed',
            top: '92px',
            right: '18px',
            color: '#999',
            font: '12px/1.2 Arial, sans-serif',
            letterSpacing: '0.4px',
            opacity: '0.85',
            zIndex: '2147483647',
            pointerEvents: 'none',
            userSelect: 'none'
        });

        document.body.appendChild(label);
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', addIndicator, { once: true });
    } else {
        addIndicator();
    }
})();
