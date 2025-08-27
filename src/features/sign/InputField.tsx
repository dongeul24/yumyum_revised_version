import { UseFormRegister } from 'react-hook-form';

interface FormData {
  email: string;
  password: string;
  confirmPassword: string;
  nickname: string;
}

interface InputFieldProps {
  id: keyof FormData;
  label: string;
  type?: string;
  placeholder: string;
  register: UseFormRegister<FormData>;
  error?: string;
}

const InputField: React.FC<InputFieldProps> = ({ id, label, type = 'text', placeholder, register, error }) => (
  <div className="mb-5">
    <label htmlFor={id as string} className="font-bold">
      {label}
    </label>
    <input
      id={id}
      type={type}
      placeholder={placeholder}
      className="border-softly focus:outline-primary mt-2 block w-full rounded-md border px-2 py-1"
      {...register(id)}
    />
    {error && <p className="text-red-500">{error}</p>}
  </div>
);

export default InputField;
