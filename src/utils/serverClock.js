// The device clock can be wrong (set by hand, wrong time zone underneath). Deciding
// whether a class is upcoming or over from it once hid a live class, with its join link,
// on a computer that was 9 hours fast. So we read the time from our own server and keep
// the difference; serverNow() is the device clock corrected by that difference.

let offsetMs = 0;
let syncing = null;

// Device clocks within this much of the server are left alone (the server's Date
// header only has 1-second precision, plus network delay).
const IGNORE_BELOW_MS = 5000;

// Reads the Date header of a tiny request to our own site. Safe to call often:
// only one request runs at a time. Resolves to true when the offset changed.
export const syncServerClock = () => {
  if (syncing) return syncing;
  syncing = (async () => {
    try {
      const sent = Date.now();
      const res = await fetch(`/favicon.ico?clock=${sent}`, { method: 'HEAD', cache: 'no-store' });
      const received = Date.now();
      const header = res.headers.get('date');
      const server = header ? Date.parse(header) : NaN;
      if (isNaN(server)) return false;
      // The server stamped its reply somewhere between sending and receiving.
      const diff = server - (sent + received) / 2;
      const next = Math.abs(diff) < IGNORE_BELOW_MS ? 0 : diff;
      const changed = next !== offsetMs;
      offsetMs = next;
      return changed;
    } catch {
      return false; // offline or blocked: keep using the last known offset
    } finally {
      syncing = null;
    }
  })();
  return syncing;
};

export const serverNow = () => new Date(Date.now() + offsetMs);

// How far the device clock is off, in ms (positive = device is behind).
export const clockOffsetMs = () => offsetMs;
