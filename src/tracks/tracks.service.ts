import { Injectable, NotFoundException } from '@nestjs/common';
import { db } from 'src/data/store';
import { TrackEntity } from './entities/track.entity';
import { CreateTrackDto } from './dto/create-track.dto';
import { randomUUID } from 'node:crypto';

@Injectable()
export class TracksService {
  findAll() {
    return db.tracks.map((track) => new TrackEntity(track));
  }

  findById(id: string) {
    const track = db.tracks.find((track) => track.id === id);

    if (!track) {
      throw new NotFoundException('Track not found');
    }

    return new TrackEntity(track);
  }

  createTrack(dto: CreateTrackDto) {
    const { name, artistId, albumId, duration } = dto;
    const uuid = randomUUID();

    const track = {
      id: uuid,
      name,
      artistId: artistId ?? null,
      albumId: albumId ?? null,
      duration,
    };

    db.tracks.push(track);
    return new TrackEntity(track);
  }

  deleteTrack(id: string): void {
    const index = db.tracks.findIndex((track) => track.id === id);
    if (index === -1) {
      throw new NotFoundException(`Track not found`);
    }
    db.tracks.splice(index, 1);
  }
}
