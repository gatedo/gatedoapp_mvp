import { Module } from '@nestjs/common';
import { MediaModule } from './media/media.module';

@Module({
  imports: [
    MediaModule,
    // outros módulos
  ],
})
export class AppModule {}