export const required = (v) => (v.trim() ? '' : 'This field is required');
export const email = (v) => (/^\S+@\S+\.\S+$/.test(v) ? '' : 'Enter a valid email address');
export const password = (v) => (v.length >= 8 ? '' : 'Use at least 8 characters');
export const matches = (a, b) => (a === b ? '' : 'Passwords do not match');
