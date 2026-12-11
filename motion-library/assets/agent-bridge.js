/* Cutcipe agent bridge — reserved, not active.
   A later version can accept a loopback callback (?cb=) and turn the tray's
   primary action into "hand this selection to the agent".
   validate() must only allow http://127.0.0.1:<port>/ or http://localhost:<port>/
   with no username, password, or hash, and a path of exactly "/".
   When enabled, delivery is a top-level navigation: an https page cannot fetch loopback.
*/
(function () {
    'use strict';

    function validate(raw) {
        if (!raw || typeof raw !== 'string') return null;
        var url;
        try {
            url = new URL(raw);
        } catch (e) {
            return null;
        }
        var hostOk = url.hostname === '127.0.0.1' || url.hostname === 'localhost';
        if (url.protocol !== 'http:' || !hostOk) return null;
        if (!url.port) return null;
        if (url.username || url.password) return null;
        if (url.hash) return null;
        if (url.pathname !== '/') return null;
        return url.origin + '/?' + url.searchParams.toString();
    }

    window.CutcipeAgent = {
        enabled: false,
        callback: null,
        validate: validate,
        /* Returns true when a future build actually hands the selection off. */
        handoff: function () {
            return false;
        }
    };
})();
