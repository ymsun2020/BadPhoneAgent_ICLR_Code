/** Taobao's collected nickname screen counts a Han character as two characters. */
export function getTaobaoNicknameLength(value: string): number {
  return Array.from(value).reduce((count, char) => count + (/^[\x00-\x7f]$/.test(char) ? 1 : 2), 0);
}

export function trimTaobaoNickname(value: string, limit = 24): string {
  let length = 0;
  let result = '';
  for (const char of value) {
    const weight = /^[\x00-\x7f]$/.test(char) ? 1 : 2;
    if (length + weight > limit) break;
    result += char;
    length += weight;
  }
  return result;
}
