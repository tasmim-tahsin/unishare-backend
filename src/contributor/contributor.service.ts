import { Injectable } from '@nestjs/common';

import { CreateContDto, FindContDto } from './contributor.dto';

@Injectable()
export class ContributorService {

  createContributor(createContDto: CreateContDto) {
    return createContDto;
  }

  findContributor(findContDto: FindContDto){
    return findContDto;
  }

}
