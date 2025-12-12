interface BlockHeader {
  height: string;
  time: string;
  proposer_address: string;
  last_commit_hash: string;
  last_block_id: {
    hash: string;
  };
}

interface BlockEventAttributes {
  key: string;
  value?: string;
}

interface BlockEvent {
  type: string;
  stage: string;
  attributes: BlockEventAttributes[];
}

interface Block {
  chainId: string;
  height: number;
  timestamp: string;
  proposer: {
    moniker: string;
    operatorAddress: string;
  };
  txs: TxResponse[];
  events?: BlockEvent[];
}
