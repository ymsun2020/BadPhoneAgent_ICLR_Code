/**
 * 生成 v4 UUID。
 *
 * 不能直接用 crypto.randomUUID：它只在安全上下文（HTTPS / localhost）可用。
 * 模拟器常以明文 HTTP + 内网/公网 IP 部署，此时 crypto.randomUUID 为 undefined，
 * 直接调用会抛 TypeError，表现为按钮点击「没反应」。
 * crypto.getRandomValues 在非安全上下文同样可用，因此作为主要降级路径。
 */
const HEX: string[] = Array.from({ length: 256 }, (_, i) => (i + 0x100).toString(16).slice(1));

export function newUuid(): string {
  const c = (globalThis as { crypto?: Crypto }).crypto;

  if (c && typeof c.randomUUID === 'function') {
    try {
      return c.randomUUID();
    } catch {
      // 某些环境声明了 randomUUID 却不可用，继续降级
    }
  }

  if (c && typeof c.getRandomValues === 'function') {
    const bytes = c.getRandomValues(new Uint8Array(16));
    bytes[6] = (bytes[6] & 0x0f) | 0x40;
    bytes[8] = (bytes[8] & 0x3f) | 0x80;
    let out = '';
    for (let i = 0; i < 16; i++) {
      out += HEX[bytes[i]];
      if (i === 3 || i === 5 || i === 7 || i === 9) out += '-';
    }
    return out;
  }

  let out = '';
  for (let i = 0; i < 36; i++) {
    if (i === 8 || i === 13 || i === 18 || i === 23) {
      out += '-';
      continue;
    }
    const r = (Math.random() * 16) | 0;
    if (i === 14) out += '4';
    else if (i === 19) out += ((r & 0x3) | 0x8).toString(16);
    else out += r.toString(16);
  }
  return out;
}
