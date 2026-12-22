import {readdirSync, readFileSync} from 'node:fs';

export type Words = Readonly<Record<string, string>>;

const isWords = (value: unknown): value is Words =>
  typeof value === 'object' && value !== null && Object.values(value).every((sentence) => typeof sentence === 'string');

/** One words file: a key and a sentence, and nothing else. */
export function readWords(file: string): Words {
  const said: unknown = JSON.parse(readFileSync(file, 'utf8'));
  if (!isWords(said)) throw new Error(`words: ${file} holds something other than sentences`);
  return said;
}

/** Every sentence of one language's folder. */
export const readFolder = (dir: string): Words =>
  Object.assign({}, ...readdirSync(dir).filter((name) => name.endsWith('.json')).map((name) => readWords(`${dir}/${name}`)));
