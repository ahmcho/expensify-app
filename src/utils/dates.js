// Calendar dates travel as 'YYYY-MM-DD' strings (what <input type="date"> uses)

const pad = (value) => String(value).padStart(2, '0');

export const toInputDate = (date) =>
    `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;

export const startOfMonth = (now = new Date()) =>
    toInputDate(new Date(now.getFullYear(), now.getMonth(), 1));

export const endOfMonth = (now = new Date()) =>
    toInputDate(new Date(now.getFullYear(), now.getMonth() + 1, 0));

// local noon keeps the calendar day stable across time zones
export const dayToTimestamp = (day) => new Date(`${day}T12:00:00`).getTime();

export const timestampToDay = (timestamp) => toInputDate(new Date(timestamp));

export const formatDay = (timestamp) =>
    new Date(timestamp).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
