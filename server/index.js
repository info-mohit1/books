require('dotenv').config();
const express = require('express');
const cors = require('cors');
const { initDB: executeDatabaseSynchronizationMatrix } = require('./db');
const roomsRouter = require('./routes/rooms');
const bookingsRouter = require('./routes/bookings');

const coreApplicationInstance = express();
const executionRuntimePortBoundary = process.env.PORT || 5000;

coreApplicationInstance.use(cors({
  origin: (clientOriginHeaderString, evaluationCallbackPointer) => {
    const fallbackClientUrl = process.env.CLIENT_URL || 'http://localhost:3000';
    
    if (
      !clientOriginHeaderString || 
      clientOriginHeaderString === fallbackClientUrl || 
      /^https:\/\/.*\.vercel\.app$/.test(clientOriginHeaderString)
    ) {
      evaluationCallbackPointer(null, true);
    } else {
      evaluationCallbackPointer(new Error('Cross-Origin Resource Sharing policy restriction boundary breach'));
    }
  },
  credentials: true,
}));

coreApplicationInstance.use(express.json());

coreApplicationInstance.get('/api/health', (incomingNetworkRequest, outboundNetworkResponse) => {
  outboundNetworkResponse.json({ status: 'active', node: 'StudyNook API Service Engine Functional' });
});

coreApplicationInstance.use('/api/rooms', roomsRouter);
coreApplicationInstance.use('/api/bookings', bookingsRouter);

coreApplicationInstance.use((uncaughtExceptionContext, incomingNetworkRequest, outboundNetworkResponse, nextChainExecutionPointer) => {
  console.error(uncaughtExceptionContext.stack);
  outboundNetworkResponse.status(500).json({ error: 'Internal architecture deployment boundary runtime failure' });
});

executeDatabaseSynchronizationMatrix()
  .then(() => {
    coreApplicationInstance.listen(executionRuntimePortBoundary, () => {
      console.log(`[Production Boot Successful]: StudyNook Engine initialized on socket port:${executionRuntimePortBoundary}`);
    });
  })
  .catch((databaseInitializationException) => {
    console.error('Fatal Thread Error: Failed to synchronize cluster database mappings:', databaseInitializationException);
    process.exit(1);
  });