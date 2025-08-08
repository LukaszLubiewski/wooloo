import * as Yup from 'yup';
import YupPassword from 'yup-password';

YupPassword(Yup);

const RegisterSchema = Yup.object().shape({
    email: Yup.string().required('Adres e-mail jest wymagany!').email('Adres e-mail jest niepoprawny!'),
    password: Yup.string().required('Hasło jest wymagene!')
        .min(8, 'Hasło musi zawierać co najmniej 8 znaków.')
        .minLowercase(1, 'Hasło musi zawierać co najmniej jedną małą literę.')
        .minUppercase(1, 'Hasło musi zawierać co najmniej jedną dużą literę.')
        .minNumbers(1, 'Hasło musi zawierać co najmniej jedną cyfrę.')
        .minSymbols(1, 'Hasło musi zawierać co najmniej jeden znak specjalny.'),
    repeatPassword: Yup.string().required('Powtórzone hasło jest wymagane!').oneOf([Yup.ref('password')], 'Hasła nie są takie same!'),
    city: Yup.string().required('Miasto jest wymagane!'),
    phone: Yup.string().required('Numer telefonu jest wymagany!')
})

export default RegisterSchema;