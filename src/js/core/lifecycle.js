// Owns listeners, observers, timers, animation frames, and async cancellation for one component lifecycle.
export function createLifecycleScope() {
  const cleanups = new Set();
  let disposed = false;

  const add = (cleanup) => {
    if (typeof cleanup !== 'function') throw new TypeError('Lifecycle cleanup must be a function.');
    if (disposed) {
      cleanup();
      return () => {};
    }
    let active = true;
    const dispose = () => {
      if (!active) return;
      active = false;
      cleanups.delete(dispose);
      cleanup();
    };
    cleanups.add(dispose);
    return dispose;
  };

  const listen = (target, type, listener, options) => {
    if (!target?.addEventListener || !target?.removeEventListener) throw new TypeError('A valid event target is required.');
    target.addEventListener(type, listener, options);
    return add(() => target.removeEventListener(type, listener, options));
  };

  const observe = (observer) => {
    if (!observer || typeof observer.disconnect !== 'function') throw new TypeError('A disconnectable observer is required.');
    return add(() => observer.disconnect());
  };

  const timeout = (callback, delay = 0) => {
    let id = setTimeout(() => {
      cancel();
      if (!disposed) callback();
    }, delay);
    const cancel = add(() => clearTimeout(id));
    return cancel;
  };

  const interval = (callback, delay = 0) => {
    const id = setInterval(() => { if (!disposed) callback(); }, delay);
    return add(() => clearInterval(id));
  };

  const frame = (callback) => {
    const request = globalThis.requestAnimationFrame || ((fn) => setTimeout(() => fn(Date.now()), 16));
    const cancelFrame = globalThis.cancelAnimationFrame || clearTimeout;
    const id = request((time) => {
      cancel();
      if (!disposed) callback(time);
    });
    const cancel = add(() => cancelFrame(id));
    return cancel;
  };

  const controller = () => {
    const value = new AbortController();
    add(() => value.abort());
    return value;
  };

  const clear = () => {
    if (disposed) return;
    disposed = true;
    const pending = [...cleanups].reverse();
    cleanups.clear();
    for (const cleanup of pending) cleanup();
  };

  return Object.freeze({
    add, listen, observe, timeout, interval, frame, controller, clear,
    get disposed() { return disposed; },
    get size() { return cleanups.size; }
  });
}
