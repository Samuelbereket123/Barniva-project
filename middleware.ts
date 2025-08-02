import { clerkMiddleware } from '@clerk/nextjs/server';
 
// Basic Clerk middleware configuration
// This will protect all routes by default
// Public routes can be configured in the Clerk Dashboard
// See: https://clerk.com/docs/references/nextjs/clerk-middleware

export default clerkMiddleware();

// Configure the matcher to run on all routes except static files and _next
export const config = {
  matcher: ['/((?!.*\..*|_next).*)', '/', '/(api|trpc)(.*)'],
};
