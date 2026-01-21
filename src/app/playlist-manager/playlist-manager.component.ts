import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Playlist } from '../models/playlist.model';

@Component({
  selector: 'app-playlist-manager',
  standalone: true,
  imports: [CommonModule],   
  templateUrl: './playlist-manager.component.html'
})
export class PlaylistManagerComponent {
  playlists: Playlist[] = [];
}
