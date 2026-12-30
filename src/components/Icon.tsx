import * as React from 'react';

interface Props {
  name: string;
}

function Icon({ name }: Props): React.JSX.Element {
  return <i className={name} />;
}

export default Icon;
