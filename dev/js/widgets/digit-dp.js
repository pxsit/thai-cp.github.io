// Walk along the digits of N and count the numbers 0..N without a 4 or a 13,
// one group of free digits at a time.
const DigitDP = (() => {
    const allowed = (last, d) => d !== 4 && !(last === 1 && d === 3);

    // Ways to append `left` free digits after the digit `last`.
    function ways(left, last) {
        if (left === 0) return 1;
        let total = 0;
        for (let d = 0; d <= 9; d++) {
            if (allowed(last, d)) total += ways(left - 1, d);
        }
        return total;
    }

    // One step per digit tried. kind: "group" (smaller than N, the rest is free),
    // "follow" (equal to N so far), "bad" (breaks the rule), "self" (N itself).
    function trace(text) {
        const steps = [];
        let total = 0;
        let last = 0;
        for (let pos = 0; pos < text.length; pos++) {
            const limit = Number(text[pos]);
            const left = text.length - pos - 1;
            for (let d = 0; d <= limit; d++) {
                const ok = allowed(last, d);
                const equal = d === limit;
                let kind = "bad";
                if (ok) kind = !equal ? "group" : left > 0 ? "follow" : "self";
                const count =
                    kind === "group" ? ways(left, d) : kind === "self" ? 1 : 0;
                total += count;
                steps.push({
                    pos,
                    d,
                    kind,
                    equal,
                    count,
                    total,
                    shape: text.slice(0, pos) + d + "?".repeat(left),
                });
                if (equal && !ok) return steps;
            }
            last = limit;
        }
        return steps;
    }

    // "0213" -> "213", or null when it is not an integer with 1-6 digits.
    function parseN(text) {
        return /^\d{1,6}$/.test(text.trim()) ? String(Number(text)) : null;
    }

    function template() {
        return `
            <div class="widget-controls">
                <label>N <input name="n" value="213" size="8" inputmode="numeric"></label>
            </div>
            <div class="widget-table" tabindex="0" role="region" aria-label="จำนวนเลขนำโชคของแต่ละกลุ่ม"></div>
            <p class="widget-explain" aria-live="polite"></p>
            <div class="widget-controls">
                <button type="button" data-act="back">← ย้อนกลับ</button>
                <button type="button" data-act="next">ถัดไป →</button>
                <button type="button" data-act="all">ข้ามไปจบ</button>
                <button type="button" data-act="reset">เริ่มใหม่</button>
            </div>
            <p class="widget-summary" aria-live="polite"></p>`;
    }

    function explain(step) {
        if (!step) return "แถวคือหลักของ N คอลัมน์คือเลขที่ลองใส่ กดถัดไปเพื่อเริ่ม";
        const { shape, kind, count, total } = step;
        if (kind === "group") {
            return `${shape} น้อยกว่า N แน่นอน มีเลขนำโชค ${count} จำนวน รวม ${total}`;
        }
        if (kind === "self") return `${shape} คือ N เอง ถูกกฎ นับ 1 รวม ${total}`;
        if (kind === "follow") return `${shape} ยังตรงกับ N ไปดูหลักถัดไป`;
        return step.equal
            ? `${shape} ผิดกฎและตรงกับ N จึงไม่มีอะไรให้ดูต่อ รวม ${total}`
            : `${shape} ผิดกฎ ข้ามไป รวม ${total}`;
    }

    const mark = (step) =>
        step.kind === "bad" ? "✗" : step.kind === "follow" ? "↓" : step.count;

    function render(root, s) {
        const shown = s.steps.slice(0, s.done);
        const current = shown[shown.length - 1];
        const digits = Array.from({ length: 10 }, (_, d) => d);
        const heads = digits.map((d) => `<th scope="col">${d}</th>`).join("");
        const rows = [...s.text].map((digit, pos) => {
            const cells = digits.map((d) => {
                const step = shown.find((x) => x.pos === pos && x.d === d);
                const cls = !step
                    ? ""
                    : step === current
                      ? "is-current"
                      : step.kind === "follow"
                        ? "is-path"
                        : "";
                return `<td class="${cls}">${step ? mark(step) : ""}</td>`;
            });
            return `<tr><th scope="row">${digit}</th>${cells.join("")}</tr>`;
        });
        root.querySelector(".widget-table").innerHTML = `<table>
            <tr><th scope="col">N</th>${heads}</tr>${rows.join("")}</table>`;
        root.querySelector(".widget-explain").textContent = explain(current);
        const finished = s.done === s.steps.length;
        root.querySelector(".widget-summary").textContent = finished
            ? `F(${s.text}) = ${current.total}`
            : "";
        root.querySelector('[data-act="back"]').disabled = s.done === 0;
        root.querySelector('[data-act="next"]').disabled = finished;
        root.querySelector('[data-act="all"]').disabled = finished;
    }

    function mount(root) {
        root.innerHTML = template();
        let s = null;
        const reset = () => {
            const text = parseN(root.querySelector('[name="n"]').value);
            if (text === null) {
                // drop the old run so no control can act on an N no longer shown
                s = null;
                root.querySelector(".widget-table").innerHTML = "";
                root.querySelector(".widget-summary").textContent = "";
                ["back", "next", "all"].forEach((act) => {
                    root.querySelector(`[data-act="${act}"]`).disabled = true;
                });
                root.querySelector(".widget-explain").textContent =
                    "ใส่ N เป็นจำนวนเต็มตั้งแต่ 0 ถึง 999999";
                return;
            }
            s = { text, steps: trace(text), done: 0 };
            render(root, s);
        };
        const actions = {
            next: () => {
                s.done += 1;
            },
            back: () => {
                s.done -= 1;
            },
            all: () => {
                s.done = s.steps.length;
            },
        };
        root.addEventListener("click", (event) => {
            const act = event.target.dataset?.act;
            if (act === "reset") return reset();
            if (!act || !s) return;
            actions[act]();
            render(root, s);
        });
        root.querySelector('[name="n"]').addEventListener("change", reset);
        reset();
    }

    return { trace, parseN, mount };
})();

if (typeof document !== "undefined") {
    document.querySelectorAll('[data-widget="digit-dp"]').forEach(DigitDP.mount);
}
