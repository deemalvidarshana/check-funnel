import { Column, Entity, PrimaryColumn } from 'typeorm';

@Entity('apify_post_thumbnails')
export class ApifyPostThumbnail {
  @PrimaryColumn({ type: 'int' })
  postId: number;

  @Column({ type: 'longblob' })
  imageData: Buffer;

  @Column({ type: 'varchar', length: 100 })
  contentType: string;
}
