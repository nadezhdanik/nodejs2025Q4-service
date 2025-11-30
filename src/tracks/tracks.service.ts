import { Injectable } from '@nestjs/common';
import { db } from 'src/data/store';
import { TrackEntity } from './entities/track.entity';

@Injectable()
export class TracksService {
  findAll() {
    return db.tracks.map((track) => new TrackEntity(track));
  }
}
