import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AuthModule } from './auth/auth.module';
import { ClientModule } from './client/client.module';
import { FacebookModule } from './facebook/facebook.module';
import { InstagramModule } from './instagram/instagram.module';
import { UserModule } from './user/user.module';
import { PublicInsightsModule } from './public-insights/public-insights.module';
import { TiktokModule } from './tiktok/tiktok.module';
import { CompetitorModule } from './competitor/competitor.module';
import { User } from './auth/user.entity';
import { Client } from './client/client.entity';
import { TrackedAccount } from './competitor/entities/tracked-account.entity';
import { SocialMediaPost } from './competitor/entities/social-media-post.entity';
import { SystemSettings } from './system-settings/entities/system-settings.entity';
import { SystemSettingsModule } from './system-settings/system-settings.module';
import { ApifyModule } from './apify/apify.module';
import { ApifyPost } from './apify/entities/apify-post.entity';
import { ApifyTrackedAccount } from './apify/entities/apify-tracked-account.entity';
import { ApifyFetchSettings } from './apify/entities/apify-fetch-settings.entity';
import { ApifyPostThumbnail } from './apify/entities/apify-post-thumbnail.entity';
import { AiModule } from './ai/ai.module';
import { CalendarModule } from './calendar/calendar.module';
import { Calendar } from './calendar/entities/calendar.entity';
import { CalendarPost } from './calendar/entities/calendar-post.entity';
import { CalendarSettings } from './calendar/entities/calendar-settings.entity';
import { TargetsModule } from './targets/targets.module';
import { TargetSnapshot } from './targets/entities/target-snapshot.entity';
import { IssuesModule } from './issues/issues.module';
import { IssueCard } from './issues/entities/issue-card.entity';
import { PaidAdsModule } from './paid-ads/paid-ads.module';
import { GoogleAnalyticsModule } from './google-analytics/google-analytics.module';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      useFactory: (configService: ConfigService) => ({
        type: 'mysql',
        host: configService.get('DB_HOST'),
        port: configService.get('DB_PORT'),
        username: configService.get('DB_USERNAME'),
        password: configService.get('DB_PASSWORD'),
        database: configService.get('DB_NAME'),
        entities: [
          User,
          Client,
          TrackedAccount,
          SocialMediaPost,
          SystemSettings,
          ApifyPost,
          ApifyTrackedAccount,
          ApifyFetchSettings,
          ApifyPostThumbnail,
          Calendar,
          CalendarPost,
          CalendarSettings,
          TargetSnapshot,
          IssueCard,
        ],
        synchronize: true,
        logging: true,
      }),
      inject: [ConfigService],
    }),
    AuthModule,
    ClientModule,
    FacebookModule,
    InstagramModule,
    UserModule,
    PublicInsightsModule,
    TiktokModule,
    CompetitorModule,
    SystemSettingsModule,
    ApifyModule,
    AiModule,
    CalendarModule,
    TargetsModule,
    IssuesModule,
    PaidAdsModule,
    GoogleAnalyticsModule,
  ],
})
export class AppModule {}
// Triggering rebuild
