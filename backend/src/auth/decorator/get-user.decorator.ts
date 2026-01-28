import { createParamDecorator, ExecutionContext } from '@nestjs/common';

export const GetUser = createParamDecorator(
  (data: string | undefined, ctx: ExecutionContext) => {
    const request = ctx.switchToHttp().getRequest<{ user: Record<string, any> }>();
    if (data) {
      return (request.user ? request.user[data] : undefined) as unknown;
    }
    return request.user as unknown;
  },
);
