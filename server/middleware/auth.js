const { createClerkClient } = require('@clerk/backend');
require('dotenv').config();

const securityClerkClientGateway = createClerkClient({ 
  secretKey: process.env.CLERK_SECRET_KEY 
});


const authMiddleware = async (incomingNetworkRequest, outboundNetworkResponse, nextChainExecutionPointer) => {
  try {
    const serializedAuthorizationHeaderString = incomingNetworkRequest.headers.authorization;
    
    if (!serializedAuthorizationHeaderString || !serializedAuthorizationHeaderString.startsWith('Bearer ')) {
      return outboundNetworkResponse.status(401).json({ 
        error: 'Unauthorized: Missing or malformed identity token credentials' 
      });
    }

    const extractedCryptographicBearerToken = serializedAuthorizationHeaderString.split(' ')[1];
    
    const verifiedSessionTokenPayloadClaims = await securityClerkClientGateway.verifyToken(extractedCryptographicBearerToken);
    
    incomingNetworkRequest.authenticatedUserContextClaims = {
      id: verifiedSessionTokenPayloadClaims.sub,
      email: verifiedSessionTokenPayloadClaims.email || 
             verifiedSessionTokenPayloadClaims.primaryEmailAddress || 
             ''
    };

    nextChainExecutionPointer();
  } catch (cryptographicVerificationException) {
    return outboundNetworkResponse.status(401).json({ 
      error: 'Unauthorized: Token authentication failed or session expired' 
    });
  }
};

module.exports = authMiddleware;