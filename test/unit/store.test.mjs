import { test, beforeEach } from "node:test";
import assert from "node:assert/strict";
import ReactiveStorage from "../../src/index.js";

const { store } = ReactiveStorage;

// Minimal in-memory stand-in for window.localStorage.
function createLocalStorage() {
    const data = new Map();
    return {
        getItem: (key) => (data.has(key) ? data.get(key) : null),
        setItem: (key, value) => data.set(key, String(value)),
        removeItem: (key) => data.delete(key),
        clear: () => data.clear()
    };
}

beforeEach(() => {
    globalThis.window = { localStorage: createLocalStorage() };
});

test("initialize writes the defaults when localStorage is empty", () => {
    const defaults = { lang: "en", count: 1, user: { name: "fred" } };

    store._initialize(defaults);

    assert.deepEqual(store.getRaw(), defaults);
});

test("initialize keeps stored values and fills in missing nested defaults", () => {
    window.localStorage.setItem("vrs_", JSON.stringify({
        lang: "it",
        user: { name: "lorenzo" }
    }));

    store._initialize({
        lang: "en",
        count: 1,
        user: { name: "fred", age: 10 },
        tags: ["a", "b"]
    });

    assert.deepEqual(store.getRaw(), {
        lang: "it",
        count: 1,
        user: { name: "lorenzo", age: 10 },
        tags: ["a", "b"]
    });
});

test("install exposes storage to components and persists changes", () => {
    let mixin;
    const FakeVue = { mixin: (m) => { mixin = m; } };

    ReactiveStorage.install(FakeVue, { lang: "en", count: 1 });

    const component = mixin.data();
    assert.deepEqual(component.storage, { lang: "en", count: 1 });

    // Simulate a component changing a value and Vue firing the deep watcher.
    component.storage.count = 5;
    mixin.watch.storage.handler.call(component);

    assert.deepEqual(JSON.parse(window.localStorage.getItem("vrs_")), { lang: "en", count: 5 });
});
