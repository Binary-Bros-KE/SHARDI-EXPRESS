export const $ = (s, r = document) => r.querySelector(s);
export const $$ = (s, r = document) => [...r.querySelectorAll(s)];
export const still = matchMedia('(prefers-reduced-motion:reduce)').matches;
export const C = {sky:'#1FABE0',indigo:'#2F3490',ink:'#1B1E52',sun:'#FFC629',red:'#E5452C',mist:'#E8F5FB'};
