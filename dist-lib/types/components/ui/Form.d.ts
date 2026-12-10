import React from 'react';
interface FormProps extends React.FormHTMLAttributes<HTMLFormElement> {
    enableEnterNext?: boolean;
}
declare const Form: React.FC<FormProps>;
export default Form;
