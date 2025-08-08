import * as Yup from 'yup';

const LoginSchema = Yup.object().shape({
    email: Yup.string().required('Adres e-mail jest wymagany!').email('Adres e-mail jest niepoprawny!'),
    password: Yup.string().required('Hasło jest wymagane!'),
})

export default LoginSchema;