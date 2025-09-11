import { Button } from '@/components/ui/button';
import { ChildrenProp } from '@/types/fundamentals';

type AuthFormProps = ChildrenProp & {
  handleSubmit: (evt: React.FormEvent<HTMLFormElement>) => void;
};

const AuthForm = ({ handleSubmit, children }: AuthFormProps) => {
  return (
    <form onSubmit={handleSubmit} className='space-y-4'>
      {children}
    </form>
  );
};

const AuthFieldWrapper = ({ children }: ChildrenProp) => {
  return <div className='space-y-2'>{children}</div>;
};

const AuthSubmitButton = ({ children }: ChildrenProp) => {
  return (
    <Button
      type='submit'
      className='w-full bg-emerald-600 text-white uppercase hover:bg-emerald-300 hover:text-slate-900 mt-3 tracking-widest'
    >
      {children}
    </Button>
  );
};

export { AuthForm, AuthFieldWrapper, AuthSubmitButton };
