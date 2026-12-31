/** Standalone portfolio illustration, not a Glutenous module or AI model. */
const options = Object.freeze([
  Object.freeze({ id: 'demo-a', label: 'Example A', tags: Object.freeze(['quick', 'warm']) }),
  Object.freeze({ id: 'demo-b', label: 'Example B', tags: Object.freeze(['quick', 'cold']) }),
  Object.freeze({ id: 'demo-c', label: 'Example C', tags: Object.freeze(['warm']) }),
]);

function normalizeTag(value) {
  if (typeof value !== 'string' || !value.trim()) throw new TypeError('Invalid preference');
  return value.trim().toLowerCase();
}

/** The caller supplies a structured intent; no free-text or model inference. */
export function createDemoSession() {
  let preferredTag = null;
  let pending = null;
  let sequence = 0;
  const accepted = [];

  function run(input) {
    if (!input || typeof input !== 'object' || Array.isArray(input)) {
      return { status: 'unsupported' };
    }
    switch (input.type) {
      case 'preference': {
        let tag;
        try { tag = normalizeTag(input.tag); }
        catch { return { status: 'invalid-preference' }; }
        preferredTag = tag;
        pending = null;
        return { status: 'preference-updated', tag };
      }
      case 'suggest': {
        const match = options.find(option =>
          (!preferredTag || option.tags.includes(preferredTag)) &&
          !accepted.includes(option.id));
        pending = match ? { token: ++sequence, id: match.id, label: match.label } : null;
        return pending
          ? { status: 'proposed', ...pending }
          : { status: 'no-example-match' };
      }
      case 'accept':
        if (!pending || pending.token !== input.token) return { status: 'stale-or-missing' };
        accepted.push(pending.id);
        pending = null;
        return { status: 'accepted' };
      case 'cancel':
        if (!pending || pending.token !== input.token) return { status: 'stale-or-missing' };
        pending = null;
        return { status: 'cancelled' };
      default:
        return { status: 'unsupported' };
    }
  }

  function snapshot() {
    return { preferredTag, pending: pending && { ...pending }, accepted: [...accepted] };
  }
  return { run, snapshot };
}
