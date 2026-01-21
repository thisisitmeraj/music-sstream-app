import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MusicService } from '../services/music.service';
import { Song } from '../models/song.model';

@Component({
  selector: 'app-song-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './song-list.component.html'
})
export class SongListComponent implements OnInit {

  songs: Song[] = [];
  private audio = new Audio();   // ← single audio player for whole app

  constructor(private musicService: MusicService) {}

  ngOnInit() {
    this.musicService.getSongs().subscribe(data => {
      this.songs = data;
      console.log("Loaded songs:", data);   // IMPORTANT DEBUG LINE
    });
  }

  playSong(song: Song) {
    console.log("Playing:", song.audioUrl);

    this.audio.src = song.audioUrl;
    this.audio.load();

    this.audio.play().catch(err => {
      console.error("Playback blocked:", err);
      alert("Click Play again to enable sound!");
    });
  }
}
