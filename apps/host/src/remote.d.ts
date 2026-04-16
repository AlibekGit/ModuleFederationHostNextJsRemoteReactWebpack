declare module 'remote1/Button' {
  import type { ComponentType } from 'react';
  const Button: ComponentType<{ label?: string; onClick?: () => void }>;
  export default Button;
}

declare module 'remote1/pages/index' {
  import type { ComponentType } from 'react';
  const Page: ComponentType;
  export default Page;
}

declare module 'remote2/Widget' {
  import type { ComponentType } from 'react';
  const Widget: ComponentType<{ title?: string }>;
  export default Widget;
}
