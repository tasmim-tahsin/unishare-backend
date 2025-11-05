import { Injectable } from '@nestjs/common';

import { CreateDto, FindDto} from './contributor.dto';

@Injectable()
export class ContributorService {

  create(createDto: CreateDto) {
    return createDto;
  }

  find(findDto: FindDto){
    return findDto;
  }

  findId(id: string): object{
    return {
        message: `Contributor Id: ${id}`,
        name: `Salman Sayeed`,
        email: `salman@mail.com`
    };
  }
}
