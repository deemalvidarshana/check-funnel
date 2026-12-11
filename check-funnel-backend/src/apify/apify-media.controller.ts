import { Controller, Get, Param, ParseIntPipe, Res } from '@nestjs/common';
import type { Response } from 'express';
import { ApifyService } from './apify.service';

@Controller('apify-media')
export class ApifyMediaController {
  constructor(private readonly apifyService: ApifyService) {}

  @Get('post/:id')
  async getPostImage(@Param('id', ParseIntPipe) id: number, @Res() res: Response) {
    const image = await this.apifyService.getOrCacheFacebookPostImage(id);
    res.set('Content-Type', image.contentType);
    res.set('Cache-Control', 'public, max-age=86400');
    return res.send(image.imageData);
  }
}
