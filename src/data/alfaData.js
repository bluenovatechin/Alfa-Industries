import { alfaHardwareData, AlfaHardwareAPI } from '../../alfa_hardware_data.js';
import { applyCatalogueUpdates } from './catalogueUpdates.js';

applyCatalogueUpdates(alfaHardwareData);

export { alfaHardwareData, AlfaHardwareAPI };
export default alfaHardwareData;
