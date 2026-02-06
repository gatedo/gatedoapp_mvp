import { Body, Controller, Post } from '@nestjs/common';
import { MediaService } from './media.service';

@Controller('media')
export class MediaController {
  constructor(private readonly media: MediaService) {}

  @Post('presign')
  presign(@Body() body: { mimeType: string; sizeBytes: number }) {
    return this.media.presign(body);
  }

  @Post('confirm')
  confirm(@Body() body: { mediaId: string }) {
    return this.media.confirm(body.mediaId);
  }
}
