import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { ThrottlerModule } from '@nestjs/throttler';
import { CacheModule } from '@nestjs/cache-manager';
import { ScheduleModule } from '@nestjs/schedule';
import { TerminusModule } from '@nestjs/terminus';




import { DatabaseModule } from './database/database.module';
import { AuthModule } from './modules/auth/auth.module';
import { UsersModule } from './modules/users/users.module';
import { MoviesModule } from './modules/movies/movies.module';
import { GenresModule } from './modules/genres/genres.module';
import { CountriesModule } from './modules/countries/countries.module';
import { ActorsModule } from './modules/actors/actors.module';
import { CollectionsModule } from './modules/collections/collections.module';
import { ReviewsModule } from './modules/reviews/reviews.module';
import { RatingsModule } from './modules/ratings/ratings.module';
import { FavoritesModule } from './modules/favorites/favorites.module';
import { WatchLaterModule } from './modules/watch-later/watch-later.module';
import { WatchHistoryModule } from './modules/watch-history/watch-history.module';
import { PlaylistsModule } from './modules/playlists/playlists.module';
import { SubscriptionsModule } from './modules/subscriptions/subscriptions.module';
import { UploadModule } from './modules/upload/upload.module';
import { HealthModule } from './modules/health/health.module';

@Module({
  imports: [
    // Configuration
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: ['.env.local', '.env'],
    }),

    // Rate limiting
    ThrottlerModule.forRoot([
      {
        ttl: 60000, // 1 minute
        limit: 100, // 100 requests per minute
      },
      {
        ttl: 3600000, // 1 hour
        limit: 1000, // 1000 requests per hour
      },
    ]),

    // Cache
    CacheModule.register({
      isGlobal: true,
      ttl: 300000, // 5 minutes
    }),

    // Scheduling
    ScheduleModule.forRoot(),

    // Health checks
    TerminusModule,

    // Database
    DatabaseModule,

    // Feature modules
    AuthModule,
    UsersModule,
    MoviesModule,
    GenresModule,
    CountriesModule,
    ActorsModule,
    CollectionsModule,
    ReviewsModule,
    RatingsModule,
    FavoritesModule,
    WatchLaterModule,
    WatchHistoryModule,
    PlaylistsModule,
    SubscriptionsModule,
    UploadModule,
    HealthModule,
  ],
})
export class AppModule {}
