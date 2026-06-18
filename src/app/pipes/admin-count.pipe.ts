import { Pipe, PipeTransform } from '@angular/core';

interface User {
  _id: string;
  firstName: string;
  lastName: string;
  email: string;
  role: string;
  createdAt: string;
}

@Pipe({
  name: 'adminCount'
})
export class AdminCountPipe implements PipeTransform {
  transform(users: User[], role: string): number {
    if (!users || !Array.isArray(users)) return 0;
    return users.filter(user => user.role === role).length;
  }
}
