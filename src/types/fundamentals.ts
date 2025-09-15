export type ChildrenProp = {
  children?: React.ReactNode;
};

export type ClassNameProp = {
  className?: string;
};

export type ChildrenClassNameProp = ChildrenProp & ClassNameProp;

export type CenterProps = ChildrenClassNameProp & {
  fullScreen?: boolean;
};
