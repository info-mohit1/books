const express = require('express');
const spatialManagementRouter = express.Router();
const { pool: databaseConnectionPoolProxy } = require('../db');
const authMiddleware = require('../middleware/auth');


spatialManagementRouter.get('/', async (incomingNetworkRequest, outboundNetworkResponse) => {
  try {
    const { search, amenities, minRate, maxRate, floor } = incomingNetworkRequest.query;
    let baseParameterizedQueryString = 'SELECT * FROM rooms WHERE 1=1';
    const dynamicQueryMatrixParameters = [];
    let queryTokenSequentialIndex = 1;

    if (search) {
      baseParameterizedQueryString += ` AND name ILIKE $${queryTokenSequentialIndex++}`;
      dynamicQueryMatrixParameters.push(`%${search}%`);
    }
    if (amenities) {
      const parsedAmenityCollectionStrings = amenities.split(',').map(item => item.trim());
      baseParameterizedQueryString += ` AND amenities @> $${queryTokenSequentialIndex++}`;
      dynamicQueryMatrixParameters.push(parsedAmenityCollectionStrings);
    }
    if (minRate) {
      baseParameterizedQueryString += ` AND hourly_rate >= $${queryTokenSequentialIndex++}`;
      dynamicQueryMatrixParameters.push(parseFloat(minRate));
    }
    if (maxRate) {
      baseParameterizedQueryString += ` AND hourly_rate <= $${queryTokenSequentialIndex++}`;
      dynamicQueryMatrixParameters.push(parseFloat(maxRate));
    }
    if (floor) {
      baseParameterizedQueryString += ` AND floor ILIKE $${queryTokenSequentialIndex++}`;
      dynamicQueryMatrixParameters.push(`%${floor}%`);
    }

    baseParameterizedQueryString += ' ORDER BY created_at DESC';
    const compilationExecutionSnapshot = await databaseConnectionPoolProxy.query(baseParameterizedQueryString, dynamicQueryMatrixParameters);
    outboundNetworkResponse.json(compilationExecutionSnapshot.rows);
  } catch (infrastructureExceptionDescriptor) {
    console.error(infrastructureExceptionDescriptor);
    outboundNetworkResponse.status(500).json({ error: 'Internal system search pipeline failed' });
  }
});


spatialManagementRouter.get('/latest', async (incomingNetworkRequest, outboundNetworkResponse) => {
  try {
    const rawLatestRetrievalResult = await databaseConnectionPoolProxy.query(
      'SELECT * FROM rooms ORDER BY created_at DESC LIMIT 6'
    );
    outboundNetworkResponse.json(rawLatestRetrievalResult.rows);
  } catch (infrastructureExceptionDescriptor) {
    outboundNetworkResponse.status(500).json({ error: 'Internal system query transaction error' });
  }
});

spatialManagementRouter.get('/my-listings', authMiddleware, async (incomingNetworkRequest, outboundNetworkResponse) => {
  try {
    const authenticatedClientContextClaims = incomingNetworkRequest.authenticatedUserContextClaims;
    
    const contextListingsExecutionDataset = await databaseConnectionPoolProxy.query(
      'SELECT * FROM rooms WHERE owner_email = $1 ORDER BY id DESC', 
      [authenticatedClientContextClaims.email]
    );
    outboundNetworkResponse.json(contextListingsExecutionDataset.rows);
  } catch (infrastructureExceptionDescriptor) {
    outboundNetworkResponse.status(500).json({ error: 'Internal system lookup error' });
  }
});

spatialManagementRouter.get('/:id', async (incomingNetworkRequest, outboundNetworkResponse) => {
  try {
    const targetingPrimaryKeyToken = incomingNetworkRequest.params.id;
    const itemQueryExecutionSnapshot = await databaseConnectionPoolProxy.query(
      'SELECT * FROM rooms WHERE id = $1', 
      [targetingPrimaryKeyToken]
    );
    
    if (itemQueryExecutionSnapshot.rows.length === 0) {
      return outboundNetworkResponse.status(404).json({ error: 'Target workspace entity record not found' });
    }
    outboundNetworkResponse.json(itemQueryExecutionSnapshot.rows[0]);
  } catch (infrastructureExceptionDescriptor) {
    outboundNetworkResponse.status(500).json({ error: 'Internal system query transaction error' });
  }
});


spatialManagementRouter.post('/', authMiddleware, async (incomingNetworkRequest, outboundNetworkResponse) => {
  try {
    const { name, description, image, floor, capacity, hourly_rate, amenities, owner_name, owner_email } = incomingNetworkRequest.body;
    
    const recordCommitExecutionSnapshot = await databaseConnectionPoolProxy.query(
      `INSERT INTO rooms (owner_name, owner_email, name, description, image, floor, capacity, hourly_rate, amenities)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9) RETURNING *`,
      [owner_name, owner_email, name, description, image, floor, capacity, hourly_rate, amenities || []]
    );
    outboundNetworkResponse.status(201).json(recordCommitExecutionSnapshot.rows[0]);
  } catch (infrastructureExceptionDescriptor) {
    console.error(infrastructureExceptionDescriptor);
    outboundNetworkResponse.status(500).json({ error: 'Internal data persist transactional breach' });
  }
});


spatialManagementRouter.put('/:id', authMiddleware, async (incomingNetworkRequest, outboundNetworkResponse) => {
  try {
    const targetingPrimaryKeyToken = incomingNetworkRequest.params.id;
    const authenticatedClientContextClaims = incomingNetworkRequest.authenticatedUserContextClaims;

    const resourceValidationSnapshot = await databaseConnectionPoolProxy.query(
      'SELECT * FROM rooms WHERE id = $1', 
      [targetingPrimaryKeyToken]
    );
    
    if (resourceValidationSnapshot.rows.length === 0) {
      return outboundNetworkResponse.status(404).json({ error: 'Target workspace asset entry not found' });
    }
    
    /* CRITICAL SECURITY BOUNDARY FIX: Comparing context email claims instead of missing column schema IDs */
    if (resourceValidationSnapshot.rows[0].owner_email !== authenticatedClientContextClaims.email) {
      return outboundNetworkResponse.status(403).json({ error: 'Access validation privilege boundary breach' });
    }

    const { name, description, image, floor, capacity, hourly_rate, amenities } = incomingNetworkRequest.body;
    
    const structuralMutationExecutionResult = await databaseConnectionPoolProxy.query(
      `UPDATE rooms SET name=$1, description=$2, image=$3, floor=$4, capacity=$5, hourly_rate=$6, amenities=$7
       WHERE id=$8 AND owner_email=$9 RETURNING *`,
      [name, description, image, floor, capacity, hourly_rate, amenities || [], targetingPrimaryKeyToken, authenticatedClientContextClaims.email]
    );
    
    outboundNetworkResponse.json(structuralMutationExecutionResult.rows[0]);
  } catch (infrastructureExceptionDescriptor) {
    console.error(infrastructureExceptionDescriptor);
    outboundNetworkResponse.status(500).json({ error: 'Internal structural record mutation failure' });
  }
});


spatialManagementRouter.delete('/:id', authMiddleware, async (incomingNetworkRequest, outboundNetworkResponse) => {
  try {
    const targetingPrimaryKeyToken = incomingNetworkRequest.params.id;
    const authenticatedClientContextClaims = incomingNetworkRequest.authenticatedUserContextClaims;

    const resourceValidationSnapshot = await databaseConnectionPoolProxy.query(
      'SELECT * FROM rooms WHERE id = $1', 
      [targetingPrimaryKeyToken]
    );
    
    if (resourceValidationSnapshot.rows.length === 0) {
      return outboundNetworkResponse.status(404).json({ error: 'Target workspace asset entry not found' });
    }
    
    if (resourceValidationSnapshot.rows[0].owner_email !== authenticatedClientContextClaims.email) {
      return outboundNetworkResponse.status(403).json({ error: 'Access validation privilege boundary breach' });
    }

    await databaseConnectionPoolProxy.query('DELETE FROM rooms WHERE id = $1', [targetingPrimaryKeyToken]);
    outboundNetworkResponse.json({ message: 'Room asset successfully purged from data systems clusters' });
  } catch (infrastructureExceptionDescriptor) {
    outboundNetworkResponse.status(500).json({ error: 'Internal data elimination execution threat' });
  }
});

module.exports = spatialManagementRouter;