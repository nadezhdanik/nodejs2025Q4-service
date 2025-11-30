import {
  Injectable,
  NotFoundException,
  UnprocessableEntityException,
} from '@nestjs/common';
import { AlbumEntity } from 'src/albums/entities/album.enity';
import { ArtistEntity } from 'src/artists/entities/artist.entity';
import { db } from 'src/data/store';
import { TrackEntity } from 'src/tracks/entities/track.entity';

@Injectable()
export class FavoritesService {
  findAll() {
    const artists = db.favorites.artists
      .map((id) => db.artists.find((artist) => artist.id === id))
      .filter(Boolean)
      .map((artist) => new ArtistEntity(artist));

    const albums = db.favorites.albums
      .map((id) => db.albums.find((album) => album.id === id))
      .filter(Boolean)
      .map((album) => new AlbumEntity(album));

    const tracks = db.favorites.tracks
      .map((id) => db.tracks.find((track) => track.id === id))
      .filter(Boolean)
      .map((track) => new TrackEntity(track));

    return { artists, albums, tracks };
  }

  addFavorite(entityType: 'artists' | 'albums' | 'tracks', id: string) {
    const entityDb = db[entityType];
    const favoritesArray = db.favorites[entityType];

    const exists = entityDb.some((entity) => entity.id === id);

    if (!exists) {
      throw new UnprocessableEntityException(
        `${entityType.slice(0, -1)} doesn't exist`,
      );
    }

    if (!favoritesArray.includes(id)) favoritesArray.push(id);

    return { message: `${entityType.slice(0, -1)} added to favorites` };
  }

  removeFavorite(entityType: 'artists' | 'albums' | 'tracks', id: string) {
    const favoritesArray = db.favorites[entityType];
    const index = favoritesArray.indexOf(id);

    if (index === -1) {
      throw new NotFoundException(
        `${entityType.slice(0, -1)} not found in favorites`,
      );
    }

    favoritesArray.splice(index, 1);
  }
}
