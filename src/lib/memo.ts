/**
 * Giữ kết quả đã tính trong bộ nhớ máy chủ (mỗi máy chủ Vercel một bản; Fluid compute dùng lại máy chủ giữa các lượt xem).
 * Còn mới (dưới `ttlMs`) thì trả ngay; cũ thì vẫn trả bản cũ và tính lại ở nền. Kết quả không đạt `ok` (rỗng / thiếu số liệu)
 * thì không giữ, để lượt sau tính lại. Dùng cho các bảng tính từ số liệu deadlock-api: trước đây mỗi lượt xem tính lại từ đầu.
 */
export function memo<A extends unknown[], R>(fn: (...args: A) => Promise<R>, ttlMs: number, ok: (r: R) => boolean = (r) => r != null) {
  const store = new Map<string, { at: number; value: R }>();
  const pending = new Map<string, Promise<R>>();
  const run = (key: string, args: A) => {
    let p = pending.get(key);
    if (!p) {
      p = fn(...args)
        .then((value) => {
          if (ok(value)) store.set(key, { at: Date.now(), value });
          return value;
        })
        .finally(() => pending.delete(key));
      pending.set(key, p);
    }
    return p;
  };
  return (...args: A): Promise<R> => {
    const key = JSON.stringify(args);
    const hit = store.get(key);
    if (hit) {
      if (Date.now() - hit.at > ttlMs) run(key, args).catch(() => {});
      return Promise.resolve(hit.value);
    }
    return run(key, args);
  };
}
