import { LEARNING_TRACKS } from './tracks';
import { TRACK_1_MODULES } from './modulesTrack1';
import { TRACK_2_MODULES } from './modulesTrack2';
import { TRACK_3_MODULES } from './modulesTrack3';
import { TRACK_4_MODULES } from './modulesTrack4';
import { TRACK_5_MODULES } from './modulesTrack5';
import { TRACK_6_MODULES } from './modulesTrack6';
import { MODULE_1_4, MODULE_3_5 } from './modulesExtra';
import { MODULE_1_5, MODULE_2_4, MODULE_5_4, MODULE_6_4 } from './modulesExtra2';
import { LessonModule } from './types';

export { LEARNING_TRACKS };

export const ALL_MODULES: LessonModule[] = [
  ...TRACK_1_MODULES,
  MODULE_1_4,
  MODULE_1_5,
  ...TRACK_2_MODULES,
  MODULE_2_4,
  ...TRACK_3_MODULES,
  MODULE_3_5,
  ...TRACK_4_MODULES,
  ...TRACK_5_MODULES,
  MODULE_5_4,
  ...TRACK_6_MODULES,
  MODULE_6_4,
];

export function getModulesByTrack(trackId: string): LessonModule[] {
  return ALL_MODULES.filter((m) => m.trackId === trackId);
}

export function getModuleById(moduleId: string): LessonModule | undefined {
  return ALL_MODULES.find((m) => m.id === moduleId);
}

export function getAdjacentModules(moduleId: string): {
  prev?: LessonModule;
  next?: LessonModule;
} {
  const index = ALL_MODULES.findIndex((m) => m.id === moduleId);
  if (index === -1) return {};
  return {
    prev: index > 0 ? ALL_MODULES[index - 1] : undefined,
    next: index < ALL_MODULES.length - 1 ? ALL_MODULES[index + 1] : undefined,
  };
}
