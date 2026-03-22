import React, { createContext, useContext, useState } from 'react';

// 1. Contexto interno para el formulario
const FormContext = createContext<{
  values: any;
  onChange: (name: string, value: any) => void;
  error?: string;
} | undefined>(undefined);

// 2. Componente Raíz
interface FormProps {
  children: React.ReactNode;
  onSubmit: (values: any) => void;
  error?: string;
}

const FormRoot: React.FC<FormProps> = ({ children, onSubmit, error }) => {
  const [values, setValues] = useState({});

  const handleChange = (name: string, value: any) => {
    setValues(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(values);
  };

  return (
    <FormContext.Provider value={{ values, onChange: handleChange, error }}>
      <form onSubmit={handleSubmit} className="compound-form">
        {children}
      </form>
    </FormContext.Provider>
  );
};

// 3. Sub-componentes (Compound)
const FormLabel: React.FC<{ children: React.ReactNode }> = ({ children }) => <label>{children}</label>;

const FormInput: React.FC<{ type: string; name: string; placeholder?: string }> = ({ type, name, placeholder }) => {
  const context = useContext(FormContext);
  if (!context) throw new Error('Form.Input debe usarse dentro de Form');

  return (
    <input
      type={type}
      name={name}
      placeholder={placeholder}
      value={context.values[name] || ''}
      onChange={(e) => context.onChange(name, e.target.value)}
    />
  );
};

const FormError: React.FC = () => {
  const context = useContext(FormContext);
  if (!context && context?.error) return null;
  return <span className="form-error-msg">{context?.error}</span>;
};

const FormActions: React.FC<{ children: React.ReactNode }> = ({ children }) => <div className="form-actions">{children}</div>;
const FormSubmit: React.FC<{ children: React.ReactNode }> = ({ children }) => <button type="submit">{children}</button>;

// 4. Unión con Object.assign
export const Form = Object.assign(FormRoot, {
  Label: FormLabel,
  Input: FormInput,
  Error: FormError,
  Actions: FormActions,
  Submit: FormSubmit,
});