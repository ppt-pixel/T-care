export const CATEGORY_LABELS = ['Plants', 'Seeds', 'Pots & Planters', 'Soil & Fertilizers', 'Gardening Tools', 'Plant Care', 'Maintenance', 'Gardening', 'Consultation', 'Pruning', 'Pest Control', 'Plant Styling', 'Installation', 'Accessories'];
const APPROVED = new Map([
  ['plant','Plants'],['plants','Plants'],['seed','Seeds'],['seeds','Seeds'],['tree seed','Seeds'],
  ['pot','Pots & Planters'],['pots','Pots & Planters'],['planter','Pots & Planters'],['planters','Pots & Planters'],
  ['soil','Soil & Fertilizers'],['fertilizer','Soil & Fertilizers'],['fertilizers','Soil & Fertilizers'],
  ['tool','Gardening Tools'],['tools','Gardening Tools'],['gardening tools','Gardening Tools'],
  ['care','Plant Care'],['plant care','Plant Care'],['maintenance','Maintenance'],['gardening','Gardening'],['consultation','Consultation'],['pruning','Pruning'],['pest control','Pest Control'],['plant styling','Plant Styling'],['installation','Installation'],['accessories','Accessories'],['accessory','Accessories']
]);
const PLACEHOLDERS = new Set(['category','categories','select category','test','testing','n/a','na','none','null','undefined']);
export function normalizeCategory(value) {
  const raw = String(value ?? '').normalize('NFKC').replace(/[\u0000-\u001f]/g, '').replace(/\s+/g, ' ').trim();
  if (!raw) return 'Other';
  const key = raw.toLocaleLowerCase('en-IN');
  if (PLACEHOLDERS.has(key) || /^(?:[a-z]{1,3}\d+[a-z\d]*|\d+[a-z\d]*)$/i.test(raw)) return 'Other';
  if (APPROVED.has(key)) return APPROVED.get(key);
  return 'Other';
}
export function categoryOptions(values) {
  return ['All', ...new Set((values || []).map(normalizeCategory).filter(value => value !== 'Other')),
    ...((values || []).some(value => normalizeCategory(value) === 'Other') ? ['Other'] : [])];
}
