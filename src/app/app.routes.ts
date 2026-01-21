import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: 'songs',
    loadComponent: () =>
      import('./song-list/song-list.component')
        .then(m => m.SongListComponent)
  },
  {
    path: 'artists',
    loadComponent: () =>
      import('./artist-detail/artist-detail.component')
        .then(m => m.ArtistDetailComponent)
  },
  {
    path: 'playlists',
    loadComponent: () =>
      import('./playlist-manager/playlist-manager.component')
        .then(m => m.PlaylistManagerComponent)
  },
  {
    path: 'now-playing',
    loadComponent: () =>
      import('./song-player/song-player.component')
        .then(m => m.SongPlayerComponent)
  },
  {
    path: '',
    redirectTo: 'songs',
    pathMatch: 'full'
  }
];
