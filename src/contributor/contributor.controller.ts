import { Controller, Post, Body } from '@nestjs/common';
import { ContributorService } from './contributor.service';

import { CreateContDto } from './contributor.dto';

@Controller('contributor')
export class ContributorController {
  constructor(private readonly contributorService: ContributorService) {}

  @Post('create')
  createContributor(@Body() createContDto: CreateContDto) {
    console.log(createContDto)
    return this.contributorService.create(createContDto);
  }
}
