import * as Yup from 'yup';

const AddAdvertisementSchema = Yup.object().shape({
    title: Yup.string().required('Tytuł ogłoszenia jest wymagany!'),
    description: Yup.string().required('Opis ogłoszenia jest wymagany!'),
    price: Yup.number().positive('Cena musi być dodatnia').typeError('Podana wartość nie jest liczbą').when(['priceType'], {
        is: 'price',
        then: (schema) => schema.required('Cena jest wymagana!')
    }),
})

export default AddAdvertisementSchema;