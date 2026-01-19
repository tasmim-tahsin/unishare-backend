import {
    Controller,
    Post,
    Get,
    Param,
    Delete,
    Body,
} from '@nestjs/common';
import { CreateResourceDto } from './create-resource.dto';
import { Resource } from './resource.entity';
import { ResourceService } from './resource.service';

@Controller('resources')
export class ResourceController {
    constructor(private readonly resourceService: ResourceService) { }

    @Post()
    async create(
        @Body() createResourceDto: CreateResourceDto,
    ): Promise<Resource> {
        return this.resourceService.create(createResourceDto);
    }

    @Get()
    async findAll(): Promise<Resource[]> {
        return this.resourceService.findAll();
    }

    @Get(':id')
    async findOne(@Param('id') id: string): Promise<Resource> {
        return this.resourceService.findOne(id);
    }

    @Delete(':id')
    async remove(@Param('id') id: string) {
        return this.resourceService.remove(id);
    }
    //view pending resource
    @Get('pending')
    async getPendingResources(): Promise<Resource[]> {
        return this.resourceService.getPendingResources();
    }

}
