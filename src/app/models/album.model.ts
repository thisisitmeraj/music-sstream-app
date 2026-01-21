import { Song } from './song.model';

export interface Album {
  id: number;
  title: string;
  artist: string;
  year: number;
  songs: Song[];
}
