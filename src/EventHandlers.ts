/*
 * Please refer to https://docs.envio.dev for a thorough guide on all Envio indexer features
 */
import {
  BridgeContract,
  BridgeContract_BridgeEvent,
  BridgeContract_ClaimEvent,
} from "generated";

BridgeContract.BridgeEvent.handler(async ({ event, context }) => {
  const entity: BridgeContract_BridgeEvent = {
    id: `${event.chainId}_${event.block.number}_${event.logIndex}`,
    leafType: event.params.leafType,
    originNetwork: event.params.originNetwork,
    originAddress: event.params.originAddress,
    destinationNetwork: event.params.destinationNetwork,
    destinationAddress: event.params.destinationAddress,
    amount: event.params.amount,
    metadata: event.params.metadata,
    depositCount: event.params.depositCount,
  };

  context.BridgeContract_BridgeEvent.set(entity);
});

BridgeContract.ClaimEvent.handler(async ({ event, context }) => {
  const entity: BridgeContract_ClaimEvent = {
    id: `${event.chainId}_${event.block.number}_${event.logIndex}`,
    globalIndex: event.params.globalIndex,
    originNetwork: event.params.originNetwork,
    originAddress: event.params.originAddress,
    destinationAddress: event.params.destinationAddress,
    amount: event.params.amount,
  };

  context.BridgeContract_ClaimEvent.set(entity);
});
