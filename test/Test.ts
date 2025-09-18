import assert from "assert";
import { 
  TestHelpers,
  BridgeContract_BridgeEvent
} from "generated";
const { MockDb, BridgeContract } = TestHelpers;

describe("BridgeContract contract BridgeEvent event tests", () => {
  // Create mock db
  const mockDb = MockDb.createMockDb();

  // Creating mock for BridgeContract contract BridgeEvent event
  const event = BridgeContract.BridgeEvent.createMockEvent({/* It mocks event fields with default values. You can overwrite them if you need */});

  it("BridgeContract_BridgeEvent is created correctly", async () => {
    // Processing the event
    const mockDbUpdated = await BridgeContract.BridgeEvent.processEvent({
      event,
      mockDb,
    });

    // Getting the actual entity from the mock database
    let actualBridgeContractBridgeEvent = mockDbUpdated.entities.BridgeContract_BridgeEvent.get(
      `${event.chainId}_${event.block.number}_${event.logIndex}`
    );

    // Creating the expected entity
    const expectedBridgeContractBridgeEvent: BridgeContract_BridgeEvent = {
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
    // Asserting that the entity in the mock database is the same as the expected entity
    assert.deepEqual(actualBridgeContractBridgeEvent, expectedBridgeContractBridgeEvent, "Actual BridgeContractBridgeEvent should be the same as the expectedBridgeContractBridgeEvent");
  });
});
