import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ContributorModule } from './contributor/contributor.module';


@Module({
  imports: [ContributorModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
