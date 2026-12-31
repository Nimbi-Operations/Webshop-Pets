// Alles van de stijl Dier dat de winkel gebruikt, in één apart bestand (laden via front/stijlen.js).
import { dierCss, dierVorm } from './dierCss';
import { nieuweVorm } from './vorm';

export { DierHeader, DierFooter, DierCategoryHead, DierHeaderIcons } from './DierChrome';
export { DierProductGrid } from './DierCards';
export { DierProductView } from './DierProduct';
export { renderDierSection, DIER_SECTION_TYPES } from './DierSections';
export const css = (scope, layout) => dierCss(scope, nieuweVorm(layout)) + (nieuweVorm(layout) ? dierVorm(scope) : '');
export { keuzeNaam } from './dierKit';
