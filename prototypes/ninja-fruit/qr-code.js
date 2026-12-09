(function (root, factory) {
    if (typeof module === 'object' && module.exports) {
        module.exports = factory();
    } else {
        root.NinjaQR = factory();
    }
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
    // Offline ISO/IEC 18004 QR Code generator (Byte mode, Error Correction Level L, Versions 1..8)
    const EXP = new Uint8Array(512);
    const LOG = new Uint8Array(256);
    {
        let x = 1;
        for (let i = 0; i < 255; i++) {
            EXP[i] = x;
            LOG[x] = i;
            x = (x << 1) ^ (x & 0x80 ? 0x11d : 0);
        }
        for (let i = 255; i < 512; i++) {
            EXP[i] = EXP[i - 255];
        }
    }

    function gfMul(a, b) {
        return a === 0 || b === 0 ? 0 : EXP[LOG[a] + LOG[b]];
    }

    function rsGeneratorPoly(ecLen) {
        let poly = [1];
        for (let i = 0; i < ecLen; i++) {
            const next = new Array(poly.length + 1).fill(0);
            const factor = EXP[i];
            for (let j = 0; j < poly.length; j++) {
                next[j] ^= poly[j];
                next[j + 1] ^= gfMul(poly[j], factor);
            }
            poly = next;
        }
        return poly;
    }

    function rsEncode(data, ecLen) {
        const gen = rsGeneratorPoly(ecLen);
        const res = new Uint8Array(data.length + ecLen);
        res.set(data);
        for (let i = 0; i < data.length; i++) {
            const coef = res[i];
            if (coef !== 0) {
                for (let j = 0; j < gen.length; j++) {
                    res[i + j] ^= gfMul(gen[j], coef);
                }
            }
        }
        return Array.from(res.slice(data.length));
    }

    // Version specs for EC Level L: [version, dataCodewords, ecPerBlock, blocksG1, dataG1, blocksG2, dataG2, alignCenters]
    const SPECS_L = [
        [1, 19, 7, 1, 19, 0, 0, []],
        [2, 34, 10, 1, 34, 0, 0, [6, 18]],
        [3, 55, 15, 1, 55, 0, 0, [6, 22]],
        [4, 80, 20, 1, 80, 0, 0, [6, 26]],
        [5, 108, 26, 1, 108, 0, 0, [6, 30]],
        [6, 136, 18, 2, 68, 0, 0, [6, 34]],
        [7, 156, 20, 2, 78, 0, 0, [6, 22, 38]],
        [8, 194, 24, 2, 97, 0, 0, [6, 24, 42]]
    ];

    function utf8Bytes(str) {
        if (typeof TextEncoder !== 'undefined') {
            return Array.from(new TextEncoder().encode(str));
        }
        const out = [];
        for (let i = 0; i < str.length; i++) {
            out.push(str.charCodeAt(i) & 0xff);
        }
        return out;
    }

    function chooseVersionAndEncode(bytes) {
        for (const spec of SPECS_L) {
            const [ver, dataCap] = spec;
            const totalBitsNeeded = 4 + 8 + bytes.length * 8;
            if (totalBitsNeeded <= dataCap * 8) {
                const bits = [];
                const pushBits = (val, len) => {
                    for (let i = len - 1; i >= 0; i--) bits.push((val >>> i) & 1);
                };
                pushBits(0b0100, 4); // Byte mode
                pushBits(bytes.length, 8);
                for (const b of bytes) pushBits(b, 8);
                const maxBits = dataCap * 8;
                pushBits(0, Math.min(4, maxBits - bits.length));
                while (bits.length % 8 !== 0) bits.push(0);
                const padBytes = [0xec, 0x11];
                let padIdx = 0;
                while (bits.length < maxBits) {
                    pushBits(padBytes[padIdx % 2], 8);
                    padIdx++;
                }
                const codewords = [];
                for (let i = 0; i < bits.length; i += 8) {
                    let b = 0;
                    for (let j = 0; j < 8; j++) b = (b << 1) | bits[i + j];
                    codewords.push(b);
                }
                return { spec, codewords };
            }
        }
        throw new Error('QR payload too long for versions 1-8');
    }

    function interleaveBlocks(codewords, spec) {
        const [, , ecLen, b1, d1, b2, d2] = spec;
        const dataBlocks = [];
        const ecBlocks = [];
        let offset = 0;
        for (let i = 0; i < b1; i++) {
            const blk = codewords.slice(offset, offset + d1);
            offset += d1;
            dataBlocks.push(blk);
            ecBlocks.push(rsEncode(blk, ecLen));
        }
        for (let i = 0; i < b2; i++) {
            const blk = codewords.slice(offset, offset + d2);
            offset += d2;
            dataBlocks.push(blk);
            ecBlocks.push(rsEncode(blk, ecLen));
        }
        const out = [];
        const maxD = Math.max(d1, d2);
        for (let i = 0; i < maxD; i++) {
            for (const blk of dataBlocks) if (i < blk.length) out.push(blk[i]);
        }
        for (let i = 0; i < ecLen; i++) {
            for (const blk of ecBlocks) out.push(blk[i]);
        }
        return out;
    }

    function buildMatrix(ver, alignCenters, fullCodewords) {
        const size = ver * 4 + 17;
        const modules = Array.from({ length: size }, () => new Int8Array(size));
        const isFunc = Array.from({ length: size }, () => new Uint8Array(size));

        const setFunc = (r, c, val) => {
            modules[r][c] = val ? 1 : 0;
            isFunc[r][c] = 1;
        };

        const drawFinder = (r0, c0) => {
            for (let dr = -1; dr <= 7; dr++) {
                for (let dc = -1; dc <= 7; dc++) {
                    const r = r0 + dr;
                    const c = c0 + dc;
                    if (r < 0 || r >= size || c < 0 || c >= size) continue;
                    const inOuter = dr >= 0 && dr <= 6 && dc >= 0 && dc <= 6;
                    const isBorder = dr === 0 || dr === 6 || dc === 0 || dc === 6;
                    const isCenter = dr >= 2 && dr <= 4 && dc >= 2 && dc <= 4;
                    setFunc(r, c, inOuter && (isBorder || isCenter));
                }
            }
        };

        drawFinder(0, 0);
        drawFinder(0, size - 7);
        drawFinder(size - 7, 0);

        for (let i = 8; i < size - 8; i++) {
            setFunc(6, i, i % 2 === 0);
            setFunc(i, 6, i % 2 === 0);
        }

        if (alignCenters.length > 0) {
            for (const r0 of alignCenters) {
                for (const c0 of alignCenters) {
                    if ((r0 < 9 && c0 < 9) || (r0 < 9 && c0 > size - 10) || (r0 > size - 10 && c0 < 9)) continue;
                    for (let dr = -2; dr <= 2; dr++) {
                        for (let dc = -2; dc <= 2; dc++) {
                            setFunc(r0 + dr, c0 + dc, Math.max(Math.abs(dr), Math.abs(dc)) !== 1);
                        }
                    }
                }
            }
        }

        // Reserve format info + dark module
        for (let i = 0; i < 9; i++) {
            if (i !== 6) {
                setFunc(8, i, 0);
                setFunc(i, 8, 0);
            }
        }
        for (let i = 0; i < 8; i++) {
            setFunc(8, size - 1 - i, 0);
            setFunc(size - 1 - i, 8, 0);
        }
        setFunc(size - 8, 8, 1);

        if (ver >= 7) {
            let rem = ver;
            for (let i = 0; i < 12; i++) rem = (rem << 1) ^ ((rem >>> 11) * 0x1f25);
            const verBits = (ver << 12) | rem;
            for (let i = 0; i < 18; i++) {
                const bit = (verBits >>> i) & 1;
                const a = size - 11 + (i % 3);
                const b = Math.floor(i / 3);
                setFunc(a, b, bit);
                setFunc(b, a, bit);
            }
        }

        // Place data bits
        const totalBits = fullCodewords.length * 8;
        let bitIdx = 0;
        let upward = true;
        for (let col = size - 1; col >= 1; col -= 2) {
            if (col === 6) col--;
            for (let step = 0; step < size; step++) {
                const r = upward ? size - 1 - step : step;
                for (let dc = 0; dc < 2; dc++) {
                    const c = col - dc;
                    if (!isFunc[r][c]) {
                        let bit = 0;
                        if (bitIdx < totalBits) {
                            bit = (fullCodewords[bitIdx >>> 3] >>> (7 - (bitIdx & 7))) & 1;
                            bitIdx++;
                        }
                        modules[r][c] = bit;
                    }
                }
            }
            upward = !upward;
        }

        // Mask 0: (r + c) % 2 === 0, Format for EC L (01) + Mask 0 (000) -> 0x77c4 (15 bits)
        const formatBits = 0x77c4;
        for (let r = 0; r < size; r++) {
            for (let c = 0; c < size; c++) {
                if (!isFunc[r][c] && ((r + c) % 2 === 0)) {
                    modules[r][c] ^= 1;
                }
            }
        }
        for (let i = 0; i < 15; i++) {
            const bit = (formatBits >>> i) & 1;
            // Vertical-right & horizontal-right (LSB -> MSB)
            if (i < 8) {
                modules[8][size - 1 - i] = bit;
            } else {
                modules[size - 15 + i][8] = bit;
            }
            // Top-left around finder (LSB at (0,8) -> MSB at (8,0))
            if (i < 6) {
                modules[i][8] = bit;
            } else if (i === 6) {
                modules[7][8] = bit;
            } else if (i === 7) {
                modules[8][8] = bit;
            } else if (i === 8) {
                modules[8][7] = bit;
            } else {
                modules[8][14 - i] = bit;
            }
        }

        return modules.map((row) => Array.from(row));
    }

    function encodeQRMatrix(text) {
        const bytes = utf8Bytes(String(text));
        const { spec, codewords } = chooseVersionAndEncode(bytes);
        const fullCodewords = interleaveBlocks(codewords, spec);
        return buildMatrix(spec[0], spec[7], fullCodewords);
    }

    function renderQRToCanvas(canvas, text, { scale = 6, margin = 3, darkColor = '#2d3436', lightColor = '#ffffff' } = {}) {
        const matrix = encodeQRMatrix(text);
        const n = matrix.length;
        const total = (n + margin * 2) * scale;
        canvas.width = total;
        canvas.height = total;
        const cctx = canvas.getContext('2d');
        cctx.fillStyle = lightColor;
        cctx.fillRect(0, 0, total, total);
        cctx.fillStyle = darkColor;
        for (let r = 0; r < n; r++) {
            for (let c = 0; c < n; c++) {
                if (matrix[r][c]) {
                    cctx.fillRect((c + margin) * scale, (r + margin) * scale, scale, scale);
                }
            }
        }
        return matrix;
    }

    return { encodeQRMatrix, renderQRToCanvas };
});
