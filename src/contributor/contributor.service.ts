import { Injectable } from '@nestjs/common';

import { CreateDto, FindDto } from './contributor.dto';

@Injectable()
export class ContributorService {

  create(createDto: CreateDto) {
    return createDto;
  }

  find(findDto: FindDto){
    return findDto;
  }

}
