export type Point = {
  x: number;
  y: number;
};

export type Direction = 'UP' | 'DOWN' | 'LEFT' | 'RIGHT';

export type GameState = {
  snake: Point[];
  food: Point;
  direction: Direction;
  score: number;
  isGameOver: boolean;
  isPaused: boolean;
};

export type Track = {
  id: string;
  title: string;
  artist: string;
  url: string;
  cover: string;
  duration: number; // in seconds
};
