// Общий разбор файлов ILDA для index.html и mobile.html.
// Подключается обычным скриптом: <script src="ilda.js"></script>
(function (root) {
    "use strict";

    // Стандартная палитра ILDA по умолчанию (256 цветов, 3 байта на цвет).
    // 0 — чёрный/погашенный, 1 — белый, 2 — красный и далее по стандарту.
    const PALETTE = new Uint8Array([
        0,0,0, 255,255,255, 255,0,0, 255,255,0, 0,255,0, 0,255,255, 0,0,255, 255,0,255,
        255,128,128, 255,140,128, 255,151,128, 255,163,128, 255,174,128, 255,186,128, 255,197,128, 255,209,128,
        255,220,128, 255,232,128, 255,243,128, 255,255,128, 243,255,128, 232,255,128, 220,255,128, 209,255,128,
        197,255,128, 186,255,128, 174,255,128, 163,255,128, 151,255,128, 140,255,128, 128,255,128, 128,255,140,
        128,255,151, 128,255,163, 128,255,174, 128,255,186, 128,255,197, 128,255,209, 128,255,220, 128,255,232,
        128,255,243, 128,255,255, 128,243,255, 128,232,255, 128,220,255, 128,209,255, 128,197,255, 128,186,255,
        128,174,255, 128,163,255, 128,151,255, 128,140,255, 128,128,255, 140,128,255, 151,128,255, 163,128,255,
        174,128,255, 186,128,255, 197,128,255, 209,128,255, 220,128,255, 232,128,255, 243,128,255, 255,128,255,
        255,128,243, 255,128,232, 255,128,220, 255,128,209, 255,128,197, 255,128,186, 255,128,174, 255,128,163,
        255,128,151, 255,128,140, 255,0,0, 255,23,0, 255,46,0, 255,70,0, 255,93,0, 255,116,0,
        255,139,0, 255,162,0, 255,185,0, 255,209,0, 255,232,0, 255,255,0, 232,255,0, 209,255,0,
        185,255,0, 162,255,0, 139,255,0, 116,255,0, 93,255,0, 70,255,0, 46,255,0, 23,255,0,
        0,255,0, 0,255,23, 0,255,46, 0,255,70, 0,255,93, 0,255,116, 0,255,139, 0,255,162,
        0,255,185, 0,255,209, 0,255,232, 0,255,255, 0,232,255, 0,209,255, 0,185,255, 0,162,255,
        0,139,255, 0,116,255, 0,93,255, 0,70,255, 0,46,255, 0,23,255, 0,0,255, 23,0,255,
        46,0,255, 70,0,255, 93,0,255, 116,0,255, 139,0,255, 162,0,255, 185,0,255, 209,0,255,
        232,0,255, 255,0,255, 255,0,232, 255,0,209, 255,0,185, 255,0,162, 255,0,139, 255,0,116,
        255,0,93, 255,0,70, 255,0,46, 255,0,23, 128,0,0, 128,12,0, 128,23,0, 128,35,0,
        128,47,0, 128,58,0, 128,70,0, 128,81,0, 128,93,0, 128,105,0, 128,116,0, 128,128,0,
        116,128,0, 105,128,0, 93,128,0, 81,128,0, 70,128,0, 58,128,0, 47,128,0, 35,128,0,
        23,128,0, 12,128,0, 0,128,0, 0,128,12, 0,128,23, 0,128,35, 0,128,47, 0,128,58,
        0,128,70, 0,128,81, 0,128,93, 0,128,105, 0,128,116, 0,128,128, 0,116,128, 0,105,128,
        0,93,128, 0,81,128, 0,70,128, 0,58,128, 0,47,128, 0,35,128, 0,23,128, 0,12,128,
        0,0,128, 12,0,128, 23,0,128, 35,0,128, 47,0,128, 58,0,128, 70,0,128, 81,0,128,
        93,0,128, 105,0,128, 116,0,128, 128,0,128, 128,0,116, 128,0,105, 128,0,93, 128,0,81,
        128,0,70, 128,0,58, 128,0,47, 128,0,35, 128,0,23, 128,0,12, 255,192,192, 255,64,64,
        192,0,0, 64,0,0, 255,255,192, 255,255,64, 192,192,0, 64,64,0, 192,255,192, 64,255,64,
        0,192,0, 0,64,0, 192,255,255, 64,255,255, 0,192,192, 0,64,64, 192,192,255, 64,64,255,
        0,0,192, 0,0,64, 255,192,255, 255,64,255, 192,0,192, 64,0,64, 255,96,96, 255,255,255,
        245,245,245, 235,235,235, 224,224,224, 213,213,213, 203,203,203, 192,192,192, 181,181,181, 171,171,171,
        160,160,160, 149,149,149, 139,139,139, 128,128,128, 117,117,117, 107,107,107, 96,96,96, 85,85,85,
        75,75,75, 64,64,64, 53,53,53, 43,43,43, 32,32,32, 21,21,21, 11,11,11, 0,0,0
    ]);

    // Размер записи секции. Формат 2 — палитра (R,G,B).
    // Формат 3 в стандарте не утверждён; исторические файлы с ним
    // разбираются как палитра — так же, как в прежней версии просмотрщика.
    function sectionSize(fmt) {
        switch (fmt) {
            case 0: return 8;   // 3D, индексный цвет
            case 1: return 6;   // 2D, индексный цвет
            case 2:             // палитра
            case 3: return 3;
            case 4: return 10;  // 3D, true-color
            case 5: return 8;   // 2D, true-color
            default: return -1;
        }
    }

    function parseIlda(ab) {
        if (!ab || typeof ab.byteLength !== "number") throw new Error("разбор: ожидался ArrayBuffer");
        const dv = new DataView(ab);
        const len = ab.byteLength;

        // Первый проход: проверяем все секции и считаем точки/кадры.
        let off = 0, frames = 0, points = 0;
        let parseEnd = len;
        let hasZ = false;
        const fstart = [0];
        const fmts = new Set();

        while (off < len) {
            if (off + 32 > len) {
                // Хвост короче заголовка после хотя бы одной секции:
                // нулевое выравнивание после конца файла прежний
                // просмотрщик не читал. Обрезанный/непустой заголовок —
                // повреждённый файл.
                let padding = true;
                for (let i = off; i < len; i++) {
                    if (dv.getUint8(i) !== 0) { padding = false; break; }
                }
                if (off > 0 && padding) {
                    parseEnd = off;
                    break;
                }
                throw new Error("повреждённый файл: неполный заголовок ILDA на смещении " + off);
            }
            if (dv.getUint32(off) !== 0x494C4441) {
                throw new Error("повреждённый файл: нет заголовка ILDA на смещении " + off);
            }
            const fmt = dv.getUint8(off + 7);
            const cnt = dv.getUint16(off + 24);
            const rec = sectionSize(fmt);
            if (rec < 0) {
                throw new Error("повреждённый файл: неизвестный формат " + fmt + " на смещении " + off);
            }
            const end = off + 32 + cnt * rec;
            if (end > len) {
                throw new Error("повреждённый файл: секция на смещении " + off + " выходит за конец файла");
            }
            fmts.add(fmt);
            if ((fmt === 0 || fmt === 1 || fmt === 4 || fmt === 5) && cnt > 0) {
                if (fmt === 0 || fmt === 4) hasZ = true;
                frames++;
                points += cnt;
                fstart.push(points);
            }
            off = end;
        }

        // Второй проход: раскладываем точки по типизированным массивам.
        const X = new Int16Array(points);
        const Y = new Int16Array(points);
        const S = new Uint8Array(points);
        const R = new Uint8Array(points);
        const G = new Uint8Array(points);
        const B = new Uint8Array(points);

        const pal = new Uint8Array(PALETTE);
        let palLen = PALETTE.length / 3;
        off = 0;
        let pi = 0, zPts = 0;
        let bx0 = 32767, bx1 = -32768, by0 = 32767, by1 = -32768;

        while (off < parseEnd) {
            const fmt = dv.getUint8(off + 7);
            const cnt = dv.getUint16(off + 24);
            off += 32;

            if (fmt === 2 || fmt === 3) {
                const n = Math.min(cnt, 256);
                if (n > 0) {
                    palLen = n;
                    for (let i = 0; i < n; i++) {
                        pal[i * 3] = dv.getUint8(off + i * 3);
                        pal[i * 3 + 1] = dv.getUint8(off + i * 3 + 1);
                        pal[i * 3 + 2] = dv.getUint8(off + i * 3 + 2);
                    }
                }
                // cnt = 0: оставляем текущую палитру (палитра по умолчанию).
                off += cnt * 3;
                continue;
            }
            if (cnt === 0) continue;

            for (let i = 0; i < cnt; i++) {
                let x, y, z = 0, st, r, g, b;
                if (fmt === 0) {
                    x = dv.getInt16(off); y = dv.getInt16(off + 2); z = dv.getInt16(off + 4);
                    st = dv.getUint8(off + 6);
                    const ci = dv.getUint8(off + 7);
                    const p = (ci % palLen) * 3;
                    r = pal[p]; g = pal[p + 1]; b = pal[p + 2];
                    off += 8;
                } else if (fmt === 1) {
                    x = dv.getInt16(off); y = dv.getInt16(off + 2);
                    st = dv.getUint8(off + 4);
                    const ci = dv.getUint8(off + 5);
                    const p = (ci % palLen) * 3;
                    r = pal[p]; g = pal[p + 1]; b = pal[p + 2];
                    off += 6;
                } else if (fmt === 4) {
                    // В true-color байты идут B, G, R.
                    x = dv.getInt16(off); y = dv.getInt16(off + 2); z = dv.getInt16(off + 4);
                    st = dv.getUint8(off + 6);
                    b = dv.getUint8(off + 7); g = dv.getUint8(off + 8); r = dv.getUint8(off + 9);
                    off += 10;
                } else {
                    // Формат 5: x,y (4 байта), статус, затем B, G, R.
                    x = dv.getInt16(off); y = dv.getInt16(off + 2);
                    st = dv.getUint8(off + 4);
                    b = dv.getUint8(off + 5); g = dv.getUint8(off + 6); r = dv.getUint8(off + 7);
                    off += 8;
                }
                if (z !== 0) zPts++;
                if (!(st & 0x40)) {
                    if (x < bx0) bx0 = x; if (x > bx1) bx1 = x;
                    if (y < by0) by0 = y; if (y > by1) by1 = y;
                }
                X[pi] = x; Y[pi] = y; S[pi] = st; R[pi] = r; G[pi] = g; B[pi] = b;
                pi++;
            }
        }

        return {
            X: X, Y: Y, S: S, R: R, G: G, B: B,
            bbox: { x0: bx0, x1: bx1, y0: by0, y1: by1 },
            starts: Int32Array.from(fstart),
            frames: frames, points: points,
            formats: Array.from(fmts), hasZ: hasZ, zPts: zPts
        };
    }

    const PARSE_TIMEOUT_MS = 30000;

    // Возвращает parseAsync(ab, isWanted): разбор в воркере с очередью,
    // таймаутом и запасным разбором в основном потоке, если воркер недоступен.
    function createParser(scriptUrl) {
        let worker = null;
        let workerUnavailable = false;
        let chain = Promise.resolve();

        function stopWorker(w) {
            try { w.terminate(); } catch (e) { /* воркер уже остановлен */ }
            if (worker === w) worker = null;
        }

        function getWorker() {
            if (worker) return worker;
            if (workerUnavailable) return null;
            try {
                const src = "importScripts(" + JSON.stringify(scriptUrl) + ");\n" +
                    "self.onmessage = function (e) {\n" +
                    "    try {\n" +
                    "        const res = self.ILDA.parseIlda(e.data);\n" +
                    "        self.postMessage({ ok: true, data: res }, [res.X.buffer, res.Y.buffer, res.S.buffer,\n" +
                    "            res.R.buffer, res.G.buffer, res.B.buffer, res.starts.buffer]);\n" +
                    "    } catch (err) {\n" +
                    "        self.postMessage({ ok: false, error: String(err && err.message || err) });\n" +
                    "    }\n" +
                    "};";
                worker = new Worker(URL.createObjectURL(new Blob([src], { type: "text/javascript" })));
            } catch (e) {
                workerUnavailable = true;
                worker = null;
            }
            return worker;
        }

        function parseAsync(ab, isWanted) {
            const run = () => new Promise((resolve, reject) => {
                if (isWanted && !isWanted()) { resolve(null); return; }
                const w = getWorker();
                if (!w) {
                    try { resolve(parseIlda(ab)); } catch (e) { reject(e); }
                    return;
                }
                let done = false;
                let timer = 0;
                const finish = () => {
                    if (timer) { clearTimeout(timer); timer = 0; }
                    w.onmessage = null;
                    w.onerror = null;
                    w.onmessageerror = null;
                };
                const useLocal = () => {
                    if (done) return;
                    done = true;
                    finish();
                    stopWorker(w);
                    workerUnavailable = true;
                    try { resolve(parseIlda(ab)); } catch (e) { reject(e); }
                };
                timer = setTimeout(() => {
                    if (done) return;
                    done = true;
                    finish();
                    stopWorker(w);
                    reject(new Error("разбор файла занял слишком много времени"));
                }, PARSE_TIMEOUT_MS);
                w.onmessage = (e) => {
                    if (done) return;
                    done = true;
                    finish();
                    const d = e.data;
                    if (d && d.ok) resolve(d.data);
                    else reject(new Error(d && d.error ? d.error : "ошибка разбора"));
                };
                w.onerror = (ev) => {
                    if (ev && ev.preventDefault) ev.preventDefault();
                    useLocal();
                };
                w.onmessageerror = () => useLocal();
                try {
                    // Буфер не переносим: при сбое воркера он нужен для разбора
                    // в основном потоке. Копия живёт только на время разбора.
                    w.postMessage(ab);
                } catch (e) {
                    if (done) return;
                    done = true;
                    finish();
                    stopWorker(w);
                    reject(e);
                }
            });
            const p = chain.then(run, run);
            chain = p.catch(() => {});
            return p;
        }

        return parseAsync;
    }

    root.ILDA = {
        PALETTE: PALETTE,
        parseIlda: parseIlda,
        createParser: createParser
    };
})(typeof self !== "undefined" ? self : this);
