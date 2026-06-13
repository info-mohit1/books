import { clerkMiddleware, createRouteMatcher } from '@clerk/nextjs/server';

const evaluateProtectedClientEndpoints = createRouteMatcher([
  '/add-room(.*)',
  '/my-listings(.*)',
  '/my-bookings(.*)',
]);

const platformAuthenticationGateway = clerkMiddleware(async (sessionSecurityToken, networkIncomingRequest) => {
  if (evaluateProtectedClientEndpoints(networkIncomingRequest)) {
    await sessionSecurityToken.protect();
  }
});

export default platformAuthenticationGateway;

export const config = {
  matcher: [
    '/((?!_next|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|webp|png|gif|svg|ttf|woff2?|ico|csv|docx?|xlsx?|zip|webmanifest)).*)',
    '/(api|trpc)(.*)'
  ],
};