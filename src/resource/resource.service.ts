import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Resource } from './resource.entity';
import { CreateResourceDto } from './create-resource.dto';

@Injectable()
export class ResourceService {
    constructor(
        @InjectRepository(Resource)
        private readonly resourceRepository: Repository<Resource>,
    ) { }

    async create(createResourceDto: CreateResourceDto): Promise<Resource> {
        const resource = this.resourceRepository.create(createResourceDto);
        return this.resourceRepository.save(resource);
    }

    async findAll(): Promise<Resource[]> {
        return this.resourceRepository.find({
            order: { createdAt: 'DESC' },
        });
    }

    async findOne(id: string): Promise<Resource> {
        const resource = await this.resourceRepository.findOne({
            where: { id },
        });

        if (!resource) {
            throw new NotFoundException('Resource not found');
        }

        return resource;
    }

    async remove(id: string): Promise<{ message: string }> {
        const result = await this.resourceRepository.delete(id);

        if (result.affected === 0) {
            throw new NotFoundException('Resource not found');
        }

        return { message: 'Resource deleted successfully' };
    }


    // GET pending resource
    async getPendingResources(): Promise<Resource[]> {
        return this.resourceRepository.find({
            where: { moderationStatus: 'pending' },
            order: { createdAt: 'DESC' },
        });
    }
}
