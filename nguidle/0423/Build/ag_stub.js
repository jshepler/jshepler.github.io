(function () {
    function ArmorGames(params) {
        this.game_id = params && params.game_id;
        this._user = null;
        this.debug = false;
        this.version = 'stub';
    }

    // read-style calls: resolve to "nothing"
    //ArmorGames.prototype.authenticateUser = function () { return Promise.resolve(null); };
    ArmorGames.prototype.authenticateUser = function () {
        return Promise.resolve({ uid: '0', username: 'Guest' });
    };
    ArmorGames.prototype.getUser          = function () { return Promise.resolve(null); };
    ArmorGames.prototype.getFriends       = function () { return Promise.resolve([]); };
    ArmorGames.prototype.retrieveGame     = function () { return Promise.resolve(false); };
    ArmorGames.prototype.retrievePurchases= function () { return Promise.resolve([]); };
    ArmorGames.prototype.retrievePurchase = function () { return Promise.resolve(false); };
    ArmorGames.prototype.retrieveQuests   = function () { return Promise.resolve(false); };

    // write-style calls: pretend they "failed" silently (game already handles false)
    ArmorGames.prototype.saveGame    = function () { return Promise.resolve(false); };
    ArmorGames.prototype.eraseGame   = function () { return Promise.resolve(false); };
    ArmorGames.prototype.consume     = function () { return Promise.resolve(false); };
    ArmorGames.prototype.submitQuest = function () { return Promise.resolve(false); };
    ArmorGames.prototype.resetQuest  = function () { return Promise.resolve(false); };

    // storefront/IAP: no-ops, since agi likely isn't loaded either
    ArmorGames.prototype.showStorefront     = function () { return false; };
    ArmorGames.prototype.setPurchaseHandler = function () {};
    ArmorGames.prototype._completePurchase  = function () {};

    Object.defineProperty(ArmorGames.prototype, 'user', {
        get: function () { return this._user; },
        set: function (v) { this._user = v; }
    });

    ArmorGames._isJSON = function (str) {
        try { JSON.parse(str); return true; } catch (e) { return false; }
    };

    window.ArmorGames = ArmorGames;
    window.ArmorGamesUser = function (properties) {
        for (var k in properties) this[k] = properties[k];
    };
})();