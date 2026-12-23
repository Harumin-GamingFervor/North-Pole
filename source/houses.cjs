'use strict';
module.exports=site=>{
 switch(site.name){
  case 'toyworks':return require('./toyworks.cjs')(site);
  case 'bakery': case 'post_office':return require('./shops.cjs')(site);
  case 'mile_zero':case 'tree_square':case 'welcome_gate':case 'market':return;
  default:return require('./plots.cjs').profile[site.name]==='outer'?require('./destinations.cjs')(site):require('./homes.cjs')(site);
 }
};
