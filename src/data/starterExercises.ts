import { StarterExercise } from '../types/revision';
import { STARTERS_UE1 } from './starters_ue1';
import { STARTERS_UE2 } from './starters_ue2';
import { STARTERS_UE3 } from './starters_ue3';

export const STARTER_EXERCISES: StarterExercise[] = [
  ...STARTERS_UE1,
  ...STARTERS_UE2,
  ...STARTERS_UE3,
];

export function getStarterExercisesForSubject(subjectCode: string): StarterExercise[] {
  return STARTER_EXERCISES.filter((ex) => ex.subjectCode === subjectCode);
}
