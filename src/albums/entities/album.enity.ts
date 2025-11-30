export class AlbumEntity {
  id: string;
  name: string;
  year: number;
  artistId: string | null;
  createdAt: number;
  updatedAt: number;

  constructor(partial: Partial<AlbumEntity>) {
    Object.assign(this, partial);
  }
}
