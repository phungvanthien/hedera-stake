import {
  AccountId,
  Client,
  Transaction,
  TransactionId,
  TransactionReceiptQuery,
} from '@hashgraph/sdk';
import {
  BladeConnector,
  ConnectorStrategy,
  BladeSigner,
  HederaNetwork,
} from '@bladelabs/blade-web3.js';
import { randomIntFromInterval } from '../utils/numberUtils';

class BladeConnect {
  connector: BladeConnector;
  signer: BladeSigner | null = null;
  setConnected: (loading: boolean) => void;
  setUserId: (userId: string) => void;
  setShowConnectModal: (show: boolean) => void;
  setConnectorInstance: (instance: BladeConnect) => void;

  constructor(
    setConnected: (loading: boolean) => void,
    setUserId: (userId: string) => void,
    setShowConnectModal: (show: boolean) => void,
    setConnectorInstance: (instance: BladeConnect) => void,
  ) {
    const bladeConnector = new BladeConnector(ConnectorStrategy.EXTENSION, {
      name: 'HeliSwap DEX',
      description: 'DApp description',
      url: 'https://app.heliswap.io/',
      icons: ['logo.png'],
    });

    this.connector = bladeConnector;
    this.setConnected = setConnected;
    this.setUserId = setUserId;
    this.setShowConnectModal = setShowConnectModal;
    this.setConnectorInstance = setConnectorInstance;
  }

  async connect() {
    const params = {
      network: process.env.REACT_APP_NETWORK_TYPE as HederaNetwork,
    };

    // create session with optional parameters.
    const accounts = await this.connector.createSession(params);

    this.setConnected(true);
    this.setUserId(accounts[0]);
    this.signer = await this.connector.getSigner();
    this.setShowConnectModal(false);
    this.setConnectorInstance(this);
  }

  async sendTransaction(transaction: Transaction, userId: string) {
    try {
      console.log('BladeConnect: Starting sendTransaction:', {
        userId,
        hasConnector: !!this.connector
      });

      const transactionBytes = await this.freezeTransaction(transaction, userId);
      
      console.log('BladeConnect: Getting signer...');
      const signer = (await this.connector.getSigner()) as BladeSigner;
      
      if (!signer) {
        throw new Error('Failed to get wallet signer. Please ensure wallet is connected.');
      }
      
      console.log('BladeConnect: Calling signer.call...');
      const response = await signer.call(transactionBytes);
      
      console.log('BladeConnect: Received response from wallet:', response);
      
      const { transactionId } = response;

      try {
        const networkType = process.env.REACT_APP_NETWORK_TYPE as string;
        const client = networkType === 'testnet' ? Client.forTestnet() : Client.forMainnet();
        const receipt = await new TransactionReceiptQuery({
          transactionId,
        }).execute(client);

        return {
          response: {
            ...response,
            success: receipt.status.toString() === 'SUCCESS',
            error: '',
          },
          receipt,
        };
      } catch (error) {
        console.error('BladeConnect: Transaction execution failed:', error);
        
        // Enhanced error parsing for Blade wallet responses
        let errorMessage = 'Transaction execution failed';
        let errorDetails = null;
        
        if (error && typeof error === 'object') {
          const errorObj = error as any;
          if (errorObj.message) {
            errorMessage = errorObj.message;
            errorDetails = error;
          } else if (errorObj.reason) {
            errorMessage = errorObj.reason;
            errorDetails = error;
          } else if (errorObj.error) {
            errorMessage = typeof errorObj.error === 'string' ? errorObj.error : 'Unknown wallet error';
            errorDetails = error;
          } else {
            errorMessage = 'Wallet returned error object';
            errorDetails = error;
          }
        } else if (typeof error === 'string') {
          errorMessage = error;
        }
        
        console.error('BladeConnect: Enhanced error analysis:', {
          originalError: error,
          parsedError: errorMessage,
          errorDetails: errorDetails
        });
        
        return {
          response: {
            ...response,
            success: false,
            error: errorMessage,
            errorDetails: errorDetails,
            originalError: error
          },
          receipt: null,
        };
      }
    } catch (error) {
      console.error('BladeConnect: Error in sendTransaction:', error);
      throw new Error(`Wallet transaction failed: ${error instanceof Error ? error.message : String(error)}`);
    }
  }

  async freezeTransaction(trans: Transaction, userId: string) {
    // Generate unique transaction ID to avoid duplicate transaction errors
    // Add random delay (100-300ms) to ensure unique timestamp and prevent duplicates
    const randomDelay = Math.floor(Math.random() * 200) + 100; // 100-300ms
    await new Promise(resolve => setTimeout(resolve, randomDelay));
    
    let transId = TransactionId.generate(userId);
    trans.setTransactionId(transId);
    
    console.log('BladeConnect: Generated new transaction ID:', transId.toString(), 'after', randomDelay + 'ms delay');

    let nodeId = 5;
    //Choose random node depending on the network selected (we exclude some of the nodes as the current hashgraph/sdk version 2.16.2 used by hashconnect doesn't support all of the available hedera nodes)
    if (process.env.REACT_APP_NETWORK_TYPE === 'testnet') {
      nodeId = randomIntFromInterval(3, 7);
    } else if (process.env.REACT_APP_NETWORK_TYPE === 'mainnet') {
      nodeId = randomIntFromInterval(5, 20);
    }

    trans.setNodeAccountIds([new AccountId(nodeId)]);

    trans.freeze();

    return trans;
  }
}

export default BladeConnect;
