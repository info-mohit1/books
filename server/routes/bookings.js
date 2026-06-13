const express = require('express');
const operationalApplicationRouter = express.Router();
const { pool: databaseConnectionPoolProxy } = require('../db');
const authMiddleware = require('../middleware/auth');


operationalApplicationRouter.post('/', authMiddleware, async (incomingNetworkRequest, outboundNetworkResponse) => {
  try {
    const { room_id, date, start_time, end_time, total_cost, special_note, user_name, user_email } = incomingNetworkRequest.body;
    
    /* Safely isolating structural authorization claims injected by the middleware layer */
    const activeClientClaims = incomingNetworkRequest.authenticatedUserContextClaims;

    /* Conflict check: Prevents temporal collisions against verified active allocations */
    const temporalCollisionEvaluationResult = await databaseConnectionPoolProxy.query(
      `SELECT id FROM bookings 
       WHERE room_id = $1 AND date = $2 AND status = 'confirmed'
       AND (start_time < $4 AND end_time > $3)`,
      [room_id, date, start_time, end_time]
    );

    if (temporalCollisionEvaluationResult.rows.length > 0) {
      return outboundNetworkResponse.status(409).json({ 
        error: 'This time slot is already booked. Please choose a different time.' 
      });
    }

    /* Committing structural ledger entries into the production data clusters */
    const compiledAllocationResultNode = await databaseConnectionPoolProxy.query(
      `INSERT INTO bookings (room_id, user_id, user_name, user_email, date, start_time, end_time, total_cost, special_note)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9) RETURNING *`,
      [room_id, activeClientClaims.id, user_name, user_email, date, start_time, end_time, total_cost, special_note]
    );

    /* Atomic transaction counter increment mapped across operational node boundaries */
    await databaseConnectionPoolProxy.query(
      'UPDATE rooms SET booking_count = booking_count + 1 WHERE id = $1', 
      [room_id]
    );

    outboundNetworkResponse.status(201).json(compiledAllocationResultNode.rows[0]);
  } catch (infrastructureExceptionDescriptor) {
    console.error(infrastructureExceptionDescriptor);
    outboundNetworkResponse.status(500).json({ error: 'Internal pipeline transaction error' });
  }
});

operationalApplicationRouter.get('/', authMiddleware, async (incomingNetworkRequest, outboundNetworkResponse) => {
  try {
    const activeClientClaims = incomingNetworkRequest.authenticatedUserContextClaims;
    
    /* Relational extraction join binding individual rows back with infrastructure descriptors */
    const combinedLedgerExecutionDataset = await databaseConnectionPoolProxy.query(
      `SELECT b.*, r.name as room_name, r.image as room_image, r.floor as room_floor, r.hourly_rate
       FROM bookings b
       JOIN rooms r ON b.room_id = r.id
       WHERE b.user_id = $1
       ORDER BY b.created_at DESC`,
      [activeClientClaims.id]
    );
    
    outboundNetworkResponse.json(combinedLedgerExecutionDataset.rows);
  } catch (infrastructureExceptionDescriptor) {
    outboundNetworkResponse.status(500).json({ error: 'Internal pipeline transaction error' });
  }
});

operationalApplicationRouter.patch('/:id/cancel', authMiddleware, async (incomingNetworkRequest, outboundNetworkResponse) => {
  try {
    const targetAllocationRecordPrimaryKey = incomingNetworkRequest.params.id;
    const activeClientClaims = incomingNetworkRequest.authenticatedUserContextClaims;

    const targetedRecordValidationSnapshot = await databaseConnectionPoolProxy.query(
      'SELECT * FROM bookings WHERE id = $1', 
      [targetAllocationRecordPrimaryKey]
    );
    
    if (targetedRecordValidationSnapshot.rows.length === 0) {
      return outboundNetworkResponse.status(404).json({ error: 'Booking transactional target entry not found' });
    }
    
    if (targetedRecordValidationSnapshot.rows[0].user_id !== activeClientClaims.id) {
      return outboundNetworkResponse.status(403).json({ error: 'Access verification privilege boundary breach' });
    }

    /* Transition structural operational keys cleanly into invalid/revoked categories */
    const structuralStateMutationResult = await databaseConnectionPoolProxy.query(
      "UPDATE bookings SET status = 'cancelled' WHERE id = $1 RETURNING *",
      [targetAllocationRecordPrimaryKey]
    );

    /* Safely execute metric downscales preventing standard numerical value undershoots */
    await databaseConnectionPoolProxy.query(
      'UPDATE rooms SET booking_count = GREATEST(booking_count - 1, 0) WHERE id = $1', 
      [targetedRecordValidationSnapshot.rows[0].room_id]
    );

    outboundNetworkResponse.json(structuralStateMutationResult.rows[0]);
  } catch (infrastructureExceptionDescriptor) {
    outboundNetworkResponse.status(500).json({ error: 'Internal pipeline transaction error' });
  }
});

module.exports = operationalApplicationRouter;