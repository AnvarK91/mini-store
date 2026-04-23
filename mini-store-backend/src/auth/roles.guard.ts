import { Injectable, CanActivate, ExecutionContext, ForbiddenException } from '@nestjs/common';
import { Reflector } from '@nestjs/core';

@Injectable()
export class RolesGuard implements CanActivate {
  constructor(private reflector: Reflector) {}

  canActivate(context: ExecutionContext): boolean {
    const requiredRoles = this.reflector.get<string[]>('roles', context.getHandler());
    
    //console.log('1. required roles for this route:', requiredRoles);

   
    if (!requiredRoles) {
      return true; 
    }
    
  
    const request = context.switchToHttp().getRequest();
    const user = request.user;

    //console.log('2. datas of user :', user);

    
    if (user && requiredRoles.includes(user.role)) {
      return true; // Проходи!
    } else {
     
      throw new ForbiddenException('Доступ запрещен: требуются права Администратора');
    }
  }
}