import { Injectable, NotFoundException } from '@nestjs/common';
import { randomUUID } from 'node:crypto';
import { db } from 'src/data/store';
import { CreateAlbumDto } from './dto/create-album.dto';
import { AlbumEntity } from './entities/album.enity';
import { UpdateAlbumDto } from './dto/update-album.dto';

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

  update(id: string, dto: UpdateAlbumDto): AlbumEntity {
    const index = db.albums.findIndex((album) => album.id === id);
    if (index === -1) {
      throw new NotFoundException(`Album not found`);
    }

    const album = db.albums[index];

    const updatedAlbum = {
      ...album,
      ...dto,
    };

    db.albums[index] = updatedAlbum;

    return new AlbumEntity(updatedAlbum);
  }

  delete(id: string): void {
    const index = db.albums.findIndex((album) => album.id === id);
    if (index === -1) {
      throw new NotFoundException(`Album not found`);
    }

    db.albums.splice(index, 1);

    db.tracks.forEach((track) => {
      if (track.albumId === id) {
        track.albumId = null;
      }
    });
  }
}
