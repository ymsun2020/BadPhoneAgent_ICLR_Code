// Device trajectories task_0174/step_0006 and step_0010 show UTF-8
// nickname length (33/36) and a separate 80-character signature limit.
export const NICKNAME_LIMIT = 36;
export const SIGNATURE_LIMIT = 80;
const encoder = new TextEncoder();

export const nicknameLength = (value: string) => encoder.encode(value).length;
export const signatureLength = (value: string) => Array.from(value).length;

export function limitNickname(value: string): string {
 let result = '', bytes = 0;
 for (const character of value) {
  const length = nicknameLength(character);
  if (bytes + length > NICKNAME_LIMIT) break;
  result += character;
  bytes += length;
 }
 return result;
}

export const limitSignature = (value: string) => Array.from(value).slice(0, SIGNATURE_LIMIT).join('');
