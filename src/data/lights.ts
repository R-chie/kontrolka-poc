import data from './lights.json';

export type LightId = 'oil' | 'engine' | 'tyres';
export type EngineMode = 'steady' | 'blinking';
export type Tone = 'critical' | 'caution';
export type LampColor = 'red' | 'amber';

export type Answer = {
  headline: string;
  detail: string;
  tone: Tone;
  urgency: number;
};

export type Light = {
  id: LightId;
  name: string;
  lamp: LampColor;
  hasModes: boolean;
  answers: { steady: Answer; blinking?: Answer };
  facts: string[];
};

export const lights = data.lights as Light[];

export const getLight = (id: LightId): Light => {
  const light = lights.find((l) => l.id === id);
  if (!light) throw new Error(`Unknown light: ${id}`);
  return light;
};

export const resolveAnswer = (id: LightId, mode: EngineMode): Answer => {
  const { answers, hasModes } = getLight(id);
  return hasModes && mode === 'blinking' && answers.blinking ? answers.blinking : answers.steady;
};
