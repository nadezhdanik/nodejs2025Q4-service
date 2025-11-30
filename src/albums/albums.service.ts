import { Injectable, NotFoundException } from '@nestjs/common';
import { randomUUID } from 'node:crypto';
import { db } from 'src/data/store';
import { CreateAlbumDto } from './dto/create-album.dto';
import { AlbumEntity } from './entities/album.enity';

@Injectable()
export class AlbumsService {
  findAll(): AlbumEntity[] {
    return db.albums.map((album) => new AlbumEntity(album));
  }

  findById(id: string): AlbumEntity {
    const album = db.albums.find((album) => album.id === id);

    if (!album) {
      throw new NotFoundException(`Album not found`);
    }

    return new AlbumEntity(album);
  }

  create(dto: CreateAlbumDto): AlbumEntity {
    const { name, year, artistId } = dto;
    const uuid = randomUUID();

    const album = {
      id: uuid,
      name,
      year,
      artistId: artistId ?? null,
    };

    db.albums.push(album);

    return new AlbumEntity(album);
  }
}
