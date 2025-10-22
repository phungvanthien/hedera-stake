import React, { useState, useContext } from 'react';
import { GlobalContext } from '../providers/Global';
import { VSTA_STAKING_CONFIG, VSTA_STAKING_HELPERS } from '../config/vsta-staking-config';

interface VSTAStakingPanelProps {
  className?: string;
}

const VSTAStakingPanel: React.FC<VSTAStakingPanelProps> = ({ className = '' }) => {
  const contextValue = useContext(GlobalContext);
  const { connection } = contextValue;
  const { userId, connected } = connection;
  
  const [showInstructions, setShowInstructions] = useState(false);
  const [deploymentStatus, setDeploymentStatus] = useState<'pending' | 'ready' | 'deployed'>('pending');

  const handleCreatePool = () => {
    window.open(VSTA_STAKING_CONFIG.urls.createPool, '_blank');
  };

  const handleViewFarms = () => {
    window.open(VSTA_STAKING_CONFIG.urls.farms, '_blank');
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
  };

  return (
    <div className={`bg-white rounded-lg border border-gray-200 p-6 ${className}`}>
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="text-lg font-semibold text-gray-900">VSTA Staking Campaign</h3>
          <p className="text-sm text-gray-600">Stake VSTA/WHBAR LP tokens to earn VSTA rewards</p>
        </div>
        <div className="flex items-center space-x-2">
          <span className={`px-2 py-1 rounded text-xs font-medium ${
            deploymentStatus === 'deployed' 
              ? 'bg-green-100 text-green-800' 
              : deploymentStatus === 'ready' 
                ? 'bg-yellow-100 text-yellow-800'
                : 'bg-gray-100 text-gray-800'
          }`}>
            {deploymentStatus === 'deployed' ? 'Live' : deploymentStatus === 'ready' ? 'Ready' : 'Setup Required'}
          </span>
        </div>
      </div>

      <div className="space-y-4">
        {/* Campaign Info */}
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-gray-50 rounded-lg p-3">
            <div className="text-xs text-gray-500 mb-1">Reward Token</div>
            <div className="font-medium text-sm">{VSTA_STAKING_CONFIG.vstaToken.symbol}</div>
            <div className="text-xs text-gray-400 truncate">{VSTA_STAKING_CONFIG.vstaToken.address}</div>
          </div>
          <div className="bg-gray-50 rounded-lg p-3">
            <div className="text-xs text-gray-500 mb-1">Reward Amount</div>
            <div className="font-medium text-sm">{VSTA_STAKING_CONFIG.campaign.rewardAmount} VSTA</div>
            <div className="text-xs text-gray-400">Duration: 7 days</div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex space-x-3">
          <button
            onClick={handleCreatePool}
            className="flex-1 bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors"
          >
            Create VSTA Pool
          </button>
          <button
            onClick={handleViewFarms}
            className="flex-1 bg-green-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-green-700 transition-colors"
          >
            View Farms
          </button>
        </div>

        {/* Instructions Toggle */}
        <button
          onClick={() => setShowInstructions(!showInstructions)}
          className="w-full text-left text-sm text-blue-600 hover:text-blue-800 font-medium"
        >
          {showInstructions ? 'Hide' : 'Show'} Setup Instructions
        </button>

        {/* Detailed Instructions */}
        {showInstructions && (
          <div className="bg-blue-50 rounded-lg p-4 space-y-3">
            <h4 className="font-medium text-blue-900">Setup Steps:</h4>
            
            <div className="space-y-2 text-sm">
              <div className="flex items-start space-x-2">
                <span className="bg-blue-200 text-blue-800 text-xs px-2 py-1 rounded mt-0.5">1</span>
                <div>
                  <div className="font-medium">Create VSTA/WHBAR Pool</div>
                  <div className="text-gray-600 text-xs">
                    Go to create page and add liquidity with VSTA and WHBAR tokens
                  </div>
                  <button 
                    onClick={() => copyToClipboard(VSTA_STAKING_CONFIG.instructions.getLPTokens.url)}
                    className="text-blue-600 text-xs hover:underline mt-1"
                  >
                    {VSTA_STAKING_CONFIG.instructions.getLPTokens.url}
                  </button>
                </div>
              </div>

              <div className="flex items-start space-x-2">
                <span className="bg-blue-200 text-blue-800 text-xs px-2 py-1 rounded mt-0.5">2</span>
                <div>
                  <div className="font-medium">Deploy Staking Campaign</div>
                  <div className="text-gray-600 text-xs">
                    Use the LP token address to deploy MultiRewards campaign
                  </div>
                  <div className="text-xs text-blue-600 font-mono bg-white p-2 rounded mt-1">
                    npm run deploy:vsta-staking
                  </div>
                </div>
              </div>

              <div className="flex items-start space-x-2">
                <span className="bg-blue-200 text-blue-800 text-xs px-2 py-1 rounded mt-0.5">3</span>
                <div>
                  <div className="font-medium">User Setup</div>
                  <div className="text-gray-600 text-xs">
                    Users need to associate VSTA token before staking
                  </div>
                  <button 
                    onClick={() => copyToClipboard(VSTA_STAKING_CONFIG.instructions.associateToken.command)}
                    className="text-blue-600 text-xs hover:underline mt-1 block"
                  >
                    Copy associate command
                  </button>
                </div>
              </div>
            </div>

            {/* Token Information */}
            <div className="border-t border-blue-200 pt-3 mt-3">
              <div className="text-xs font-medium text-blue-900 mb-2">Token Information:</div>
              <div className="grid grid-cols-1 gap-2 text-xs">
                <div className="flex justify-between">
                  <span className="text-gray-600">VSTA Address:</span>
                  <button 
                    onClick={() => copyToClipboard(VSTA_STAKING_CONFIG.vstaToken.address)}
                    className="text-blue-600 font-mono hover:underline"
                  >
                    {VSTA_STAKING_CONFIG.vstaToken.address.slice(0, 8)}...{VSTA_STAKING_CONFIG.vstaToken.address.slice(-6)}
                  </button>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">VSTA Token ID:</span>
                  <button 
                    onClick={() => copyToClipboard(VSTA_STAKING_CONFIG.vstaToken.tokenId)}
                    className="text-blue-600 font-mono hover:underline"
                  >
                    {VSTA_STAKING_CONFIG.vstaToken.tokenId}
                  </button>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">WHBAR Address:</span>
                  <button 
                    onClick={() => copyToClipboard(VSTA_STAKING_CONFIG.whbarToken.address)}
                    className="text-blue-600 font-mono hover:underline"
                  >
                    {VSTA_STAKING_CONFIG.whbarToken.address.slice(0, 8)}...{VSTA_STAKING_CONFIG.whbarToken.address.slice(-6)}
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* User Instructions */}
        {connected && userId && (
          <div className="bg-green-50 rounded-lg p-4">
            <h4 className="font-medium text-green-900 mb-2">For Users:</h4>
            <div className="text-sm text-green-800 space-y-1">
              {VSTA_STAKING_CONFIG.instructions.stakeFlow.map((step, index) => (
                <div key={index} className="flex items-start space-x-2">
                  <span className="text-green-600 text-xs mt-0.5">•</span>
                  <span>{step}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default VSTAStakingPanel;
