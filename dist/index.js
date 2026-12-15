(function webpackUniversalModuleDefinition(root, factory) {
	if(typeof exports === 'object' && typeof module === 'object')
		module.exports = factory();
	else if(typeof define === 'function' && define.amd)
		define([], factory);
	else {
		var a = factory();
		for(var i in a) (typeof exports === 'object' ? exports : root)[i] = a[i];
	}
})(this, function() {
return /******/ (function() { // webpackBootstrap
/******/ 	// runtime can't be in strict mode because 'output.globalObject' reads 'this'.
/******/ 	// The require scope
/******/ 	var __webpack_require__ = {};
/******/ 	
/************************************************************************/
/******/ 	/* webpack/runtime/make namespace object */
/******/ 	// define __esModule on exports
/******/ 	__webpack_require__.r = function(exports) {
/******/ 		if(typeof Symbol !== 'undefined' && Symbol.toStringTag) {
/******/ 			Object.defineProperty(exports, Symbol.toStringTag, { value: 'Module' });
/******/ 		}
/******/ 		Object.defineProperty(exports, '__esModule', { value: true });
/******/ 	};
/******/ 	
/************************************************************************/
var __webpack_exports__ = {};
// This entry needs to be wrapped in an IIFE because it needs to be in strict mode.
!function() {
"use strict";
__webpack_require__.r(__webpack_exports__);
var keyBase = "vrs_";

var store = {
    _initialize: function _initialize(defaults) {
        var json = window.localStorage.getItem(keyBase);
        if (json === null) {
            window.localStorage.setItem(keyBase, JSON.stringify(defaults));
        } else {
            var storage = JSON.parse(json);
            this._objectDefaults(defaults, storage);
            window.localStorage.setItem(keyBase, JSON.stringify(storage));
        }
    },
    _objectDefaults: function _objectDefaults(defaults, storage) {
        for (var key in defaults) {
            if (typeof defaults[key] === "object" && typeof storage[key] === "object" && defaults[key] !== null && storage[key] !== null) {
                if (!Array.isArray(defaults[key])) {
                    this._objectDefaults(defaults[key], storage[key]);
                }
            } else if (!Object.prototype.hasOwnProperty.call(storage, key) && typeof defaults[key] !== typeof storage[key]) {
                storage[key] = defaults[key];
            }
        }
    },
    getRaw: function getRaw() {
        var json = window.localStorage.getItem(keyBase);
        return JSON.parse(json);
    },
    setRaw: function setRaw(object) {
        var json = JSON.stringify(object);
        window.localStorage.setItem(keyBase, json);
    },
    set: function set(key, value) {
        if (value === undefined) {
            return this.remove(key);
        }
        // Set value
        window.localStorage.setItem(keyBase + key, this.serialize(value));
        // Store key
        var keys = this.getKeys();
        if (keys.indexOf(key) === -1) {
            keys.push(key);
        }
        window.localStorage.setItem(keyBase, this.serialize(keys));

        return value;
    },
    get: function get(key) {
        var value = window.localStorage.getItem(keyBase + key);
        return value === null ? null : this.deserialize(value);
    },
    remove: function remove(key) {
        var value = this.get(key);
        // Remove value
        window.localStorage.removeItem(keyBase + key);
        // Remove key
        var keys = this.getKeys();
        var index = keys.indexOf("test");
        if (index !== -1) { keys.splice(index, 1); }
        window.localStorage.setItem(keyBase, this.serialize(keys));

        return value;
    },
    getAll: function getAll() {
        var items = [];
        var keys = this.getKeys();
        for (var i = 0; i < keys.length; i++) {
            items[keys[i]] = this.get(keys[i]);
        }
        return items;
    },
    getKeys: function getKeys() {
        return this.deserialize(window.localStorage.getItem(keyBase));
    },
    clear: function clear() {
        this.set(keyBase, "[]");
        var keys = this.getKeys();
        for (var i = 0; i < keys.length; i++) {
            this.remove(keyBase + keys[i]);
        }
    },
    serialize: function (object) {
        return JSON.stringify(object);
    },
    deserialize: function (json, defaultValue) {
        if (!json) {
            return defaultValue;
        }
        var val = JSON.parse(json);
        return val !== undefined ? val : defaultValue;
    }
};

var ReactiveStorage = {
    store: store,
    install: function install(Vue, options) {
        store._initialize(options);
        var values = store.getRaw();

        Vue.mixin({
            data: function data() {
                return {
                    get storage() {
                        return values;
                    }
                };
            },
            watch: {
                storage: {
                    handler: function handler() {
                        store.setRaw(this.storage);
                    },
                    deep: true
                }
            }
        });
    }
};

/* harmony default export */ __webpack_exports__["default"] = (ReactiveStorage);

}();
/******/ 	return __webpack_exports__;
/******/ })()
;
});