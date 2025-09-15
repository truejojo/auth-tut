import { Button } from '@/components/ui/button';
import { ChildrenProp } from '@/types/fundamentals';

type AuthFormProps = ChildrenProp & {
  // Unterstützt sowohl klassische onSubmit-Handler als auch react-hook-form handleSubmit
  handleSubmit:
    | React.FormEventHandler<HTMLFormElement>
    | ((e?: React.BaseSyntheticEvent) => unknown | Promise<unknown>);
};

const AuthForm = ({ handleSubmit, children }: AuthFormProps) => {
  return (
    <form
      onSubmit={handleSubmit as React.FormEventHandler<HTMLFormElement>}
      noValidate
      className='space-y-4'
    >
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
      className='w-full uppercase bg-rose-600  hover:bg-rose-400 text-white  mt-3 tracking-widest'
    >
      {children}
    </Button>
  );
};

const ErrorMessage = ({
  errorMessage,
}: {
  errorMessage: string | undefined;
}) => {
  return <p className='text-red-500 text-sm'>{errorMessage}</p>;
};

export { AuthForm, AuthFieldWrapper, AuthSubmitButton, ErrorMessage };
