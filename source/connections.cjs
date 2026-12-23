'use strict';
// Jigsaw placement leaves the template's four horizontal connection flags
// intact. Compute them from the finished plot after rotation and grading.
const sides = [
  ['north', 0,-1,'south'], ['south',0,1,'north'],
  ['east',1,0,'west'], ['west',-1,0,'east']
];
const fence = id => id.endsWith('_fence') && id !== 'nether_brick_fence';
const pane = id => id.endsWith('_pane') || id.endsWith('_bars');
const ns = d => d === 'north' || d === 'south';
function joins(wood, adjacent, toward) {
  if (!adjacent) return false;
  const type = adjacent.id.slice(10);
  if (fence(type)) return wood;
  if (pane(type) || type.endsWith('_wall')) return !wood;
  if (type.endsWith('_fence_gate')) return wood && ns(adjacent.properties.facing) !== ns(toward);
  if (type.endsWith('_stairs')) return adjacent.properties.facing === toward;
  if (type.endsWith('_slab')) return adjacent.properties.type === 'double';
  // Full, sturdy neighbors used by the village and tent. Leaves, pots,
  // signs, carpets, candles and other thin decorations leave the face open.
  return /^(barrel|bookshelf|chiseled_bookshelf|bricks|hay_block|polished_tuff|shroomlight|snow_block|terracotta|tuff_bricks|waxed_cut_copper)$/.test(type)
    || /_(log|wood|planks|concrete|wool|terracotta)$/.test(type);
}
module.exports = function connect(cells, state) {
  const links = cells.filter(cell => {
    const id = cell.s.id.slice(10);
    return fence(id) || pane(id);
  });
  if (!links.length) return;
  const blocks = new Map(cells.map(cell => [cell.pos.join(','), cell.s]));
  for (const cell of links) {
    const [x,y,z] = cell.pos, id = cell.s.id.slice(10);
    const props = {...cell.s.properties};
    for (const [face,dx,dz,opposite] of sides) {
      props[face] = joins(fence(id),blocks.get([x+dx,y,z+dz].join(',')),opposite);
    }
    // The builder caches states. Give each arrangement its own palette entry.
    cell.s = state(id,props);
  }
};
