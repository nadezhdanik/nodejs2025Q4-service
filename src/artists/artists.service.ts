import { Injectable, NotFoundException } from '@nestjs/common';
import { db } from 'src/data/store';
import { ArtistEntity } from './entities/artist.entity';
import { CreateArtistDto } from './dto/create-artist.dto';
import { randomUUID } from 'node:crypto';
import { UpdateArtistDto } from './dto/update-artist.dto';

@Injectable()
export class ArtistsService {
  findAll(): ArtistEntity[] {
    return db.artists.map((artist) => new ArtistEntity(artist));
  }

  findById(id: string): ArtistEntity {
    const artist = db.artists.find((artist) => artist.id === id);

    if (!artist) throw new NotFoundException(`Artist not found`);

    return new ArtistEntity(artist);
  }

  create(dto: CreateArtistDto): ArtistEntity {
    const { name, grammy } = dto;
    const uuid = randomUUID();

    const artist = {
      id: uuid,
      name,
      grammy,
    };

    db.artists.push(artist);

    return new ArtistEntity(artist);
  }

  update(id: string, dto: UpdateArtistDto): ArtistEntity {
    const index = db.artists.findIndex((artist) => artist.id === id);

    if (index === -1) {
      throw new NotFoundException(`Artist not found`);
    }

    const artist = db.artists[index];

    const updatedArtist = {
      ...artist,
      ...dto,
    };

    db.artists[index] = updatedArtist;

    return new ArtistEntity(updatedArtist);
  }

  delete(id: string): void {
    const index = db.artists.findIndex((artist) => artist.id === id);

    if (index === -1) {
      throw new NotFoundException(`Artist with id ${id} not found`);
    }

    db.artists.splice(index, 1);

    db.tracks.forEach((track) => {
      if (track.artistId === id) track.artistId = null;
    });

    db.albums.forEach((album) => {
      if (album.artistId === id) album.artistId = null;
    });
  }
}
