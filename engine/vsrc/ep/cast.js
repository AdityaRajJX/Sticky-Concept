// Supporting cast for Episode 1, built on the kit's three body types (coat / dress / top).
import { SPECS } from '../chars-kit.js';
const man = (coat, shade, hi, hair, hairShade, extra = {}) => ({ ...SPECS.babbage, base: 'babbage', coat, coatShade: shade, coatHi: hi, hair, hairShade, lapel: shade, lapelShade: '#111', tie: '#8A2E2E', manHair: 'side', ...extra });
const woman = (dress, shade, hi, hair, hairShade, extra = {}) => ({ ...SPECS.lovelace, base: 'lovelace', dress, dressShade: shade, dressHi: hi, hair, hairShade, hairHi: '#7A5A48', bob: true, ...extra });
Object.assign(SPECS, {
  clement: man('#5B4632', '#3B2C1E', '#7A6046', '#6B5446', '#4A392F', { manHair: 'bald', sideburns: true, tie: null, gold: '#B08A3A' }),
  jacquard: man('#2E4A6A', '#1E3248', '#4A6A8A', '#8A8A8A', '#5E5E5E', { manHair: 'wavy', tie: null, gold: '#C9A23A' }),
  clerk: man('#4A4E3C', '#2F3226', '#666B54', '#7A5E44', '#523E2C', { tie: null }),
  zuse: man('#5C6670', '#3E464E', '#7C8792', '#3A2E28', '#221A16', { manHair: 'slick', tie: '#33507A' }),
  flowers: man('#6A5040', '#47352A', '#8A6C58', '#2E2620', '#18120E', { glasses: true, tie: '#7A2E2E' }),
  mauchly: man('#2E3A55', '#1E263A', '#4A5A7A', '#2E2420', '#17110E', { mustache: true, tie: '#7A5A2E' }),
  eckert: man('#4F5A66', '#343C46', '#6E7B88', '#3A2A20', '#20160F', { manHair: 'wavy', tie: '#2E5A3A' }),
  kilburn: man('#6B5A3E', '#4A3E2A', '#8C7A58', '#4A3A2E', '#2C2018', { tie: '#5A2E4A' }),
  bardeen: man('#59606A', '#3D434B', '#7A828E', '#8A7A6A', '#5E5246', { manHair: 'bald', tie: '#2E4A7A' }),
  brattain: man('#6E5A44', '#4C3E2E', '#8E7A60', '#4E3A2C', '#2E2018', { mustache: true, tie: '#7A3A2E' }),
  shockley: man('#3E4652', '#282E36', '#5A6472', '#5A4636', '#3A2C20', { glasses: true, manHair: 'slick', tie: '#8A6A2E' }),
  officer: man('#5B6236', '#3E4424', '#7A8250', '#3A2E24', '#221A12', { manHair: 'slick', tie: '#4A4A2A', gold: '#C9A23A' }),
  suit: man('#3A3E46', '#24272D', '#555A64', '#2A2420', '#15110E', { manHair: 'slick', tie: '#6A2A2A' }),
  kay: woman('#2F4E6B', '#203648', '#47698A', '#3A2A20', '#20160F', { gold: '#D8C9A6', goldShade: '#A8977A' }),
  jean: woman('#4E7A4E', '#365636', '#6A9A6A', '#7A5A3A', '#523A24', { gold: '#E8D8B0', goldShade: '#B0A07A' }),
  betty: woman('#A0503A', '#723626', '#C06A50', '#3A2A22', '#1E1510', { gold: '#F0DDB0', goldShade: '#B8A378' }),
  marlyn: woman('#6A3A6A', '#4A284A', '#8A548A', '#2A201C', '#140F0C', { gold: '#E6D2A8', goldShade: '#AE9A74' }),
  fran: woman('#2E6E6E', '#1E4C4C', '#4A9090', '#8A6A44', '#5E4628', { gold: '#F0E0B8', goldShade: '#B8A680' }),
  ruth: woman('#B08A2E', '#806420', '#D0A84A', '#4A3226', '#2A1C14', { gold: '#F2E6C6', goldShade: '#B8AA88' }),
  compw: woman('#5A5A6E', '#3E3E4E', '#7A7A90', '#5A4032', '#3A281E', { gold: '#DDD2BC', goldShade: '#A89C86' }),
});
export const SIX = ['kay', 'jean', 'betty', 'marlyn', 'fran', 'ruth'];
