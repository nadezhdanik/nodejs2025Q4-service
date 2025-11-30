import { Injectable, NotFoundException } from '@nestjs/common';
import { db } from 'src/data/store';
import { ArtistEntity } from './entities/artist.entity';
import { CreateArtistDto } from './dto/create-artist.dto';
import { randomUUID } from 'node:crypto';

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
}
