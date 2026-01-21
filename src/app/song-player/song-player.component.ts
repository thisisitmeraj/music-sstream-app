import { Component } from '@angular/core';

@Component({
    selector: 'app-song-player',
    standalone: true,
    template: `
      <h2>Now Playing</h2>
      <button (click)="play()">▶ Play</button>
      <button (click)="pause()">⏸ Pause</button>
    `
  })
  export class SongPlayerComponent {
    isPlaying = false;
  
    play() { this.isPlaying = true; }
    pause() { this.isPlaying = false; }
  }
  