import { CONJURED_DEGRADATION } from './item-updater';
import { NormalItemUpdater } from './normal-item-updater';

export class ConjuredItemUpdater extends NormalItemUpdater {
  protected degradation() {
    return CONJURED_DEGRADATION;
  }
}
