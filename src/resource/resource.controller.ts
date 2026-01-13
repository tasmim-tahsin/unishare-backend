import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  Query,
  BadRequestException,
  UsePipes,
  ValidationPipe,
} from '@nestjs/common';
import { ResourceService } from './resource.service';
import { CreateResourceDto } from './create-resource.dto';
import { UpdateResourceDto } from './update-resource.dto';

@Controller('resource')
export class ResourceController {
  constructor(private readonly resourceService: ResourceService) {}

  @Post()
  @UsePipes(new ValidationPipe())
  async create(
    @Body() createResourceDto: CreateResourceDto,
    @Query('userId') userId: string,
  ) {
    if (!userId) {
      throw new BadRequestException('userId query parameter is required');
    }
    return this.resourceService.create(createResourceDto, userId);
  }

  @Get()
  async findAll(
    @Query('category') category?: string,
    @Query('moderationStatus') moderationStatus?: string,
    @Query('tags') tags?: string,
    @Query('published') published?: string,
  ) {
    const filters: any = {};

    if (category) filters.category = category;
    if (moderationStatus) filters.moderationStatus = moderationStatus;
    if (published !== undefined)
      filters.isPublished = published === 'true' ? true : false;
    if (tags) filters.tags = tags.split(',');

    return this.resourceService.findAll(filters);
  }

  @Get('search/:query')
  async search(@Param('query') query: string) {
    return this.resourceService.searchResources(query);
  }

  @Get('user/:userId')
  async findByUploader(@Param('userId') userId: string) {
    return this.resourceService.findByUploader(userId);
  }

  @Get('stats/:id')
  async getStats(@Param('id') id: string) {
    return this.resourceService.getResourceStats(id);
  }

  @Get(':id')
  async findOne(@Param('id') id: string) {
    return this.resourceService.findOne(id);
  }

  @Patch(':id')
  @UsePipes(new ValidationPipe())
  async update(
    @Param('id') id: string,
    @Body() updateResourceDto: UpdateResourceDto,
    @Query('userId') userId: string,
  ) {
    if (!userId) {
      throw new BadRequestException('userId query parameter is required');
    }
    return this.resourceService.update(id, updateResourceDto, userId);
  }

  @Delete(':id')
  async remove(@Param('id') id: string, @Query('userId') userId: string) {
    if (!userId) {
      throw new BadRequestException('userId query parameter is required');
    }
    return this.resourceService.remove(id, userId);
  }

  @Post(':id/download')
  async incrementDownload(@Param('id') id: string) {
    return this.resourceService.incrementDownloadCount(id);
  }

  @Patch(':id/moderation-status')
  async updateModerationStatus(
    @Param('id') id: string,
    @Body()
    body: {
      status: 'pending' | 'approved' | 'rejected' | 'under_review';
      feedback?: string;
    },
  ) {
    return this.resourceService.updateModerationStatus(
      id,
      body.status,
      body.feedback,
    );
  }

  @Post(':id/publish')
  async publishResource(@Param('id') id: string) {
    return this.resourceService.publishResource(id);
  }

  @Patch(':id/feature')
  async featureResource(
    @Param('id') id: string,
    @Body() body: { isFeatured: boolean },
  ) {
    return this.resourceService.featureResource(id, body.isFeatured);
  }

  @Post(':id/save')
  async saveResource(
    @Param('id') id: string,
    @Query('userId') userId: string,
  ) {
    if (!userId) {
      throw new BadRequestException('userId query parameter is required');
    }
    return this.resourceService.saveResource(id, userId);
  }

  @Delete(':id/save')
  async unsaveResource(
    @Param('id') id: string,
    @Query('userId') userId: string,
  ) {
    if (!userId) {
      throw new BadRequestException('userId query parameter is required');
    }
    return this.resourceService.unsaveResource(id, userId);
  }

  @Get('saved/:userId')
  async getUserSavedResources(@Param('userId') userId: string) {
    return this.resourceService.getUserSavedResources(userId);
  }
}
