import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ApifyService } from './apify.service';
import { ApifyController } from './apify.controller';
import { ApifyMediaController } from './apify-media.controller';
import { ApifyPost } from './entities/apify-post.entity';
import { ApifyTrackedAccount } from './entities/apify-tracked-account.entity';
import { ApifyFetchSettings } from './entities/apify-fetch-settings.entity';
import { ApifyPostThumbnail } from './entities/apify-post-thumbnail.entity';
import { SystemSettingsModule } from '../system-settings/system-settings.module';

@Module({
  imports: [
    TypeOrmModule.forFeature([ApifyPost, ApifyTrackedAccount, ApifyFetchSettings, ApifyPostThumbnail]),
    SystemSettingsModule,
  ],
  controllers: [ApifyController, ApifyMediaController],
  providers: [ApifyService],
  exports: [ApifyService],
})
export class ApifyModule {}
