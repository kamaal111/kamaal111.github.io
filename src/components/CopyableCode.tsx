import * as React from 'react';
import classnames from 'classnames';

import Icon from './Icon';

interface Props {
  children: React.ReactElement;
  enabled?: boolean;
}

function CopyableCode({ children, enabled = true }: Props): React.JSX.Element {
  if (!enabled) return children;

  return (
    <div className="copyable-code">
      <button
        type="button"
        aria-label="Copy button"
        className="copy-button"
        onClick={(event) => {
          const code = event.currentTarget.parentElement?.querySelector('code');
          if (code) void navigator.clipboard.writeText(code.textContent);
        }}
      >
        <Icon name={classnames('fa', 'fa-2x', 'fa-clipboard', 'copy-icon')} />
      </button>
      {children}
    </div>
  );
}

export default CopyableCode;
