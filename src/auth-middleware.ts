import NextAuth from 'next-auth';
import { authConfig } from './shared/config/auth';

export default NextAuth(authConfig);

//export { default } from 'next-auth/middleware';

export const config = { matcher: ['/:locale/profile', '/:locale/protected/:path*'] };
