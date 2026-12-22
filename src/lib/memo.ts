/**
 * Giữ kết quả đã tính trong bộ nhớ máy chủ (mỗi máy chủ Vercel một bản), nhiều trang dựng cùng lúc thì chỉ tính một lần.
 * Còn mới (dưới `ttlMs`) thì trả ngay; quá hạn thì tính lại rồi mới trả: trang được dựng ở nền, không ai phải chờ, mà trả bản cũ
 * thì số liệu cũ nằm lại trong trang tĩnh. Tính lại bị lỗi hoặc không đạt `ok` (rỗng / thiếu số liệu) thì dùng bản cũ, không có thì trả
 * nguyên kết quả đó và không giữ, để lượt sau tính lại.
 */
export function memo<A extends unknown[], R>(fn: (...args: A) => Promise<R>, ttlMs: number, ok: (r: R) => boolean = (r) => r != null) {
  const store = new Map<string, { at: number; value: R }>();
  const pending = new Map<string, Promise<R>>();
  return (...args: A): Promise<R> => {
    const key = JSON.stringify(args);
    const hit = store.get(key);
    if (hit && Date.now() - hit.at < ttlMs) return Promise.resolve(hit.value);
    let p = pending.get(key);
    if (!p) {
      p = fn(...args)
        .then((value) => {
          if (!ok(value)) return hit ? hit.value : value;
          store.set(key, { at: Date.now(), value });
          return value;
        })
        .catch((err) => {
          if (hit) return hit.value;
          throw err;
        })
        .finally(() => pending.delete(key));
      pending.set(key, p);
    }
    return p;
  };
}
