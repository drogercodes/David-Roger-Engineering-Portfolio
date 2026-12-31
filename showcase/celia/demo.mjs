import { createDemoSession } from './assistant.mjs';
const session = createDemoSession();
function show(input) { console.log(JSON.stringify({ input, output: session.run(input) })); }
show({ type: 'preference', tag: 'quick' });
const first = session.run({ type: 'suggest' });
console.log(JSON.stringify(first));
show({ type: 'cancel', token: first.token });
show({ type: 'preference', tag: 'cold' });
const revised = session.run({ type: 'suggest' });
console.log(JSON.stringify(revised));
show({ type: 'accept', token: first.token });
show({ type: 'accept', token: revised.token });
console.log(JSON.stringify({ finalDemoState: session.snapshot() }));
