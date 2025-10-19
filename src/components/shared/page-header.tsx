import type { FC } from 'react';

type PageHeaderProps = {
  title: string;
  description: string;
};

const PageHeader: FC<PageHeaderProps> = ({ title, description }) => {
  return (
    <div className="mb-8">
      <h1 className="text-3xl font-headline font-bold tracking-tight text-foreground sm:text-4xl">
        {title}
      </h1>
      <p className="mt-2 text-lg text-muted-foreground">
        {description}
      </p>
    </div>
  );
};

export default PageHeader;
