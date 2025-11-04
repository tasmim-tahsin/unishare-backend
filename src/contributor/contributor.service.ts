import { Injectable } from '@nestjs/common';

import { CreateContDto } from './contributor.dto';

@Injectable()
export class ContributorService {
  create(createContDto: CreateContDto) {

    return createContDto;
  }
}
