import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Artist } from '../models/artist.model';

@Component({
  selector: 'app-artist-detail',
  standalone: true,
  imports: [CommonModule],   // ✅ VERY IMPORTANT
  template: `
    <h2>Artist Details</h2>
    <p><b>Name:</b> {{artist.name}}</p>
    <p><b>Bio:</b> {{artist.biography}}</p>

    <h3>Top Tracks</h3>
    <ul>
      <li *ngFor="let track of artist.topTracks">{{track}}</li>
    </ul>
  `
})
export class ArtistDetailComponent {
  artist: Artist = {
    id: 1,
    name: "The Weeknd",
    biography: "Canadian singer, songwriter, and record producer.",
    topTracks: ["Blinding Lights", "Starboy", "Save Your Tears"]
  };
}
