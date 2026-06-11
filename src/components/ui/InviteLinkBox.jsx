import { useState } from 'react';
import { Copy, Check, Share2 } from 'lucide-react';
import toast from 'react-hot-toast';

const InviteLinkBox = ({ inviteLink, title = 'Invite Link', description }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(inviteLink);
      setCopied(true);
      toast.success('Link copied to clipboard!');
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      toast.error('Failed to copy link');
    }
  };

  if (!inviteLink) {
    return (
      <div className="card bg-gray-50 border border-gray-200">
        <div className="flex items-center gap-3">
          <Share2 className="w-5 h-5 text-text-muted" />
          <div>
            <h4 className="font-medium text-text-primary">{title}</h4>
            <p className="text-sm text-text-muted">
              No invite link generated yet
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="card">
      <div className="flex items-center gap-2 mb-3">
        <Share2 className="w-5 h-5 text-primary-500" />
        <h4 className="font-medium text-text-primary">{title}</h4>
      </div>
      {description && (
        <p className="text-sm text-text-muted mb-3">{description}</p>
      )}
      <div className="flex items-center gap-2">
        <div className="flex-1 p-3 bg-gray-50 rounded-card border border-gray-200 overflow-hidden">
          <p className="text-sm text-text-muted truncate">{inviteLink}</p>
        </div>
        <button
          onClick={handleCopy}
          className={`p-3 rounded-card transition-all duration-200 ${
            copied
              ? 'bg-green-100 text-green-600'
              : 'bg-primary-100 text-primary-500 hover:bg-primary-200'
          }`}
        >
          {copied ? <Check className="w-5 h-5" /> : <Copy className="w-5 h-5" />}
        </button>
      </div>
    </div>
  );
};

export default InviteLinkBox;
