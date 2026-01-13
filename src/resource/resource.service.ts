import {
  Injectable,
  NotFoundException,
  BadRequestException,
  ForbiddenException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Resource } from './resource.entity';
import { CreateResourceDto } from './create-resource.dto';
import { UpdateResourceDto } from './update-resource.dto';
import { User } from 'src/user/user.entity';

@Injectable()
export class ResourceService {
  constructor(
    @InjectRepository(Resource) private resourceRepository: Repository<Resource>,
    @InjectRepository(User) private userRepository: Repository<User>,
  ) {}

  async create(
    createResourceDto: CreateResourceDto,
    userId: string,
  ): Promise<Resource> {
    try {
      // Get the user (uploader)
      const user = await this.userRepository.findOneBy({ id: userId });
      if (!user) {
        throw new NotFoundException('User not found');
      }

      // Create resource
      const resource = this.resourceRepository.create({
        ...createResourceDto,
        uploader: user,
        moderationStatus: 'pending',
        downloadCount: 0,
        averageRating: 0,
        feedbackCount: 0,
      });

      return await this.resourceRepository.save(resource);
    } catch (error) {
      if (error instanceof NotFoundException) {
        throw error;
      }
      throw new BadRequestException('Error creating resource: ' + error.message);
    }
  }

  async findAll(filters?: {
    category?: string;
    moderationStatus?: string;
    tags?: string[];
    isPublished?: boolean;
  }): Promise<Resource[]> {
    const query = this.resourceRepository.createQueryBuilder('resource');

    if (filters?.category) {
      query.andWhere('resource.category = :category', {
        category: filters.category,
      });
    }

    if (filters?.moderationStatus) {
      query.andWhere('resource.moderationStatus = :status', {
        status: filters.moderationStatus,
      });
    }

    if (filters?.isPublished !== undefined) {
      query.andWhere('resource.isPublished = :published', {
        published: filters.isPublished,
      });
    }

    if (filters?.tags && filters.tags.length > 0) {
      query.andWhere('resource.tags && :tags', { tags: filters.tags });
    }

    query.orderBy('resource.createdAt', 'DESC');
    return await query.getMany();
  }

  async findOne(id: string): Promise<Resource> {
    const resource = await this.resourceRepository.findOneBy({ id });
    if (!resource) {
      throw new NotFoundException(`Resource with ID: ${id} not found`);
    }
    return resource;
  }

  async findByUploader(userId: string): Promise<Resource[]> {
    const resources = await this.resourceRepository.find({
      where: { uploader: { id: userId } },
      order: { createdAt: 'DESC' },
    });
    return resources;
  }

  async update(
    id: string,
    updateResourceDto: UpdateResourceDto,
    userId: string,
  ): Promise<Resource> {
    try {
      const resource = await this.resourceRepository.findOneBy({ id });
      if (!resource) {
        throw new NotFoundException(`Resource with ID: ${id} not found`);
      }

      // Check if user is the uploader or admin
      if (resource.uploader.id !== userId) {
        throw new ForbiddenException(
          'You can only update your own resources',
        );
      }

      Object.assign(resource, updateResourceDto);
      return await this.resourceRepository.save(resource);
    } catch (error) {
      if (
        error instanceof NotFoundException ||
        error instanceof ForbiddenException
      ) {
        throw error;
      }
      throw new BadRequestException('Error updating resource: ' + error.message);
    }
  }

  async remove(id: string, userId: string): Promise<any> {
    try {
      const resource = await this.resourceRepository.findOneBy({ id });
      if (!resource) {
        throw new NotFoundException(`Resource with ID: ${id} not found`);
      }

      // Check if user is the uploader
      if (resource.uploader.id !== userId) {
        throw new ForbiddenException(
          'You can only delete your own resources',
        );
      }

      await this.resourceRepository.delete(id);
      return { message: `Resource with ID: ${id} has been deleted successfully` };
    } catch (error) {
      if (
        error instanceof NotFoundException ||
        error instanceof ForbiddenException
      ) {
        throw error;
      }
      throw new BadRequestException('Error deleting resource: ' + error.message);
    }
  }

  async incrementDownloadCount(id: string): Promise<Resource> {
    const resource = await this.resourceRepository.findOneBy({ id });
    if (!resource) {
      throw new NotFoundException(`Resource with ID: ${id} not found`);
    }

    resource.downloadCount += 1;
    return await this.resourceRepository.save(resource);
  }

  async getResourceStats(id: string): Promise<{
    id: string;
    title: string;
    downloads: number;
    averageRating: number;
    feedbackCount: number;
    moderationStatus: string;
  }> {
    const resource = await this.resourceRepository.findOneBy({ id });
    if (!resource) {
      throw new NotFoundException(`Resource with ID: ${id} not found`);
    }

    return {
      id: resource.id,
      title: resource.title,
      downloads: resource.downloadCount,
      averageRating: resource.averageRating,
      feedbackCount: resource.feedbackCount,
      moderationStatus: resource.moderationStatus,
    };
  }

  async updateModerationStatus(
    id: string,
    status: 'pending' | 'approved' | 'rejected' | 'under_review',
    feedback?: string,
  ): Promise<Resource> {
    const resource = await this.resourceRepository.findOneBy({ id });
    if (!resource) {
      throw new NotFoundException(`Resource with ID: ${id} not found`);
    }

    resource.moderationStatus = status;
    if (feedback) {
      resource.moderatorFeedback = feedback;
    }

    return await this.resourceRepository.save(resource);
  }

  async publishResource(id: string): Promise<Resource> {
    const resource = await this.resourceRepository.findOneBy({ id });
    if (!resource) {
      throw new NotFoundException(`Resource with ID: ${id} not found`);
    }

    if (resource.moderationStatus !== 'approved') {
      throw new BadRequestException(
        'Resource must be approved by a moderator before publishing',
      );
    }

    resource.isPublished = true;
    return await this.resourceRepository.save(resource);
  }

  async featureResource(id: string, isFeatured: boolean): Promise<Resource> {
    const resource = await this.resourceRepository.findOneBy({ id });
    if (!resource) {
      throw new NotFoundException(`Resource with ID: ${id} not found`);
    }

    resource.isFeatured = isFeatured;
    return await this.resourceRepository.save(resource);
  }

  async searchResources(query: string): Promise<Resource[]> {
    return await this.resourceRepository
      .createQueryBuilder('resource')
      .where('resource.title ILIKE :query', { query: `%${query}%` })
      .orWhere('resource.description ILIKE :query', { query: `%${query}%` })
      .orWhere('resource.tags && :tags', { tags: [query] })
      .orderBy('resource.downloadCount', 'DESC')
      .getMany();
  }

  async saveResource(resourceId: string, userId: string): Promise<{ message: string }> {
    try {
      const resource = await this.resourceRepository.findOne({
        where: { id: resourceId },
        relations: ['savedByUsers'],
      });

      if (!resource) {
        throw new NotFoundException(`Resource with ID: ${resourceId} not found`);
      }

      const user = await this.userRepository.findOneBy({ id: userId });
      if (!user) {
        throw new NotFoundException('User not found');
      }

      // Check if already saved
      const alreadySaved = resource.savedByUsers.some(u => u.id === userId);
      if (alreadySaved) {
        return { message: 'Resource already saved' };
      }

      resource.savedByUsers.push(user);
      await this.resourceRepository.save(resource);

      return { message: 'Resource saved successfully' };
    } catch (error) {
      if (error instanceof NotFoundException) {
        throw error;
      }
      throw new BadRequestException('Error saving resource: ' + error.message);
    }
  }

  async unsaveResource(resourceId: string, userId: string): Promise<{ message: string }> {
    try {
      const resource = await this.resourceRepository.findOne({
        where: { id: resourceId },
        relations: ['savedByUsers'],
      });

      if (!resource) {
        throw new NotFoundException(`Resource with ID: ${resourceId} not found`);
      }

      const userIndex = resource.savedByUsers.findIndex(u => u.id === userId);
      if (userIndex === -1) {
        return { message: 'Resource was not saved' };
      }

      resource.savedByUsers.splice(userIndex, 1);
      await this.resourceRepository.save(resource);

      return { message: 'Resource unsaved successfully' };
    } catch (error) {
      if (error instanceof NotFoundException) {
        throw error;
      }
      throw new BadRequestException('Error unsaving resource: ' + error.message);
    }
  }

  async getUserSavedResources(userId: string): Promise<Resource[]> {
    const user = await this.userRepository.findOne({
      where: { id: userId },
      relations: ['savedResources'],
    });

    if (!user) {
      throw new NotFoundException('User not found');
    }

    return user.savedResources || [];
  }
}
