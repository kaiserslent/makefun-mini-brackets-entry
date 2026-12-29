// Balanced Brackets Checker: per line, only ()[]{} count; true iff balanced and properly nested.
import { readFileSync, writeFileSync } from 'node:fs';
const inp = process.env.MAKEFUN_INPUT || 'input.txt';
const out = process.env.MAKEFUN_OUTPUT || 'output.txt';
const text = readFileSync(inp, 'utf8');
const verdicts: string[] = [];
const stack: number[] = []; // expected closing char codes
let ok = true;
const verdict = () => (ok && stack.length === 0 ? 'true' : 'false');
for (let i = 0; i < text.length; i++) {
  const c = text.charCodeAt(i);
  if (c === 10) { // '\n': end of line
    verdicts.push(verdict());
    stack.length = 0;
    ok = true;
  } else if (!ok) {
    continue; // verdict already false for this line
  } else if (c === 40 || c === 91 || c === 123) { // ( [ {
    stack.push(c === 40 ? 41 : c === 91 ? 93 : 125);
  } else if (c === 41 || c === 93 || c === 125) { // ) ] }
    if (stack.pop() !== c) ok = false;
  }
  // every other character is ignored
}
// A final line without a trailing newline still gets a verdict;
// an empty file has no lines and produces empty output.
if (text.length > 0 && text.charCodeAt(text.length - 1) !== 10) {
  verdicts.push(verdict());
}
writeFileSync(out, verdicts.length ? verdicts.join('\n') + '\n' : '');
