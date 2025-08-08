import { Field, Form, Formik, ErrorMessage } from "formik";
import cities from "../data/cities";
import RegisterSchema from "../validations/RegisterSchema";
import { addDoc } from "firebase/firestore";
import { usersCollection } from "../firebase/collections";
import { createUserWithEmailAndPassword } from "firebase/auth";
import {auth} from '../firebase/firebase'
import { useState } from "react";
import {Form as BootstrapForm, Row, Button, Alert} from 'react-bootstrap';
import { useNavigate, Navigate } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";


interface FormValues{
    email: string;
    password: string;
    repeatPassword: string;
    city: string;
    phone: string;
}

const Register = () => {
    const [registerError, setRegisterError] = useState<string>('');
    const navigate = useNavigate();
    const {isLogged} = useAuth();

    const handleRegister = async (values: FormValues) => {
        try{
            const authUser = await createUserWithEmailAndPassword(auth, values.email, values.password);
            await addDoc(usersCollection, {
                uid: authUser.user.uid,
                city: values.city,
                phone: values.phone
            })

            navigate('/');
        }
        catch(error){
            if((error as any).code === 'auth/email-already-in-use'){
                setRegisterError('Podany adres e-mail jest już zarejestrowany!');
            }
            else{
                setRegisterError('Wystąpił niespodziewany błąd, spróbuj ponownie!');
            }

            setTimeout(() => {
                setRegisterError('')
            }, 5000);
        }
    }

    if(isLogged){
        return <Navigate to="/" />
    }

    return (
        <main className="mb-5">
            <h1 className="mb-3 mt-3 text-center">Zarejestruj się</h1>
            <Formik 
                initialValues={{
                    email: '',
                    password: '',
                    repeatPassword: '',
                    city: cities[0],
                    phone: ''
                }}
                onSubmit={handleRegister}
                validationSchema={RegisterSchema}
            >
                <Form>
                    <Row className="mx-auto" style={{width: '50%'}}>
                        {registerError.length > 0 && <Alert variant={'danger'}>
                            {registerError}
                        </Alert>}
                        <BootstrapForm.Group className="mb-3" >
                            <BootstrapForm.Label htmlFor="email">Adres e-mail</BootstrapForm.Label>
                            <Field as={BootstrapForm.Control} id="email" name="email" placeholder="Adres e-mail" />
                            <ErrorMessage name="email">
                                {(msg) => <div className="text-danger mt-1">{msg}</div>}
                            </ErrorMessage>
                        </BootstrapForm.Group>
                        <BootstrapForm.Group className="mb-3" >
                            <BootstrapForm.Label htmlFor="password">Hasło</BootstrapForm.Label>
                            <Field as={BootstrapForm.Control} type="password" id="password" name="password" placeholder="Hasło" />
                            <ErrorMessage name="password">
                                {(msg) => <div className="text-danger mt-1">{msg}</div>}
                            </ErrorMessage>
                        </BootstrapForm.Group>
                        <BootstrapForm.Group className="mb-3" >
                            <BootstrapForm.Label htmlFor="repeatPassword">Powtórz hasło</BootstrapForm.Label>
                            <Field as={BootstrapForm.Control} type="password" id="repeatPassword" name="repeatPassword" placeholder="Powtórz hasło" />
                            <ErrorMessage name="repeatPassword">
                                {(msg) => <div className="text-danger mt-1">{msg}</div>}
                            </ErrorMessage>
                        </BootstrapForm.Group>
                        <BootstrapForm.Group className="mb-3" >
                            <BootstrapForm.Label htmlFor="city">Miasto</BootstrapForm.Label>
                            <Field as={BootstrapForm.Select} id="city" name="city" placeholder="Miasto">
                                {cities.map(city => <option key={city} value={city}>{city}</option>)}
                            </Field>
                            <ErrorMessage name="city">
                                {(msg) => <div className="text-danger mt-1">{msg}</div>}
                            </ErrorMessage>
                        </BootstrapForm.Group>
                        <BootstrapForm.Group className="mb-3" >
                            <BootstrapForm.Label htmlFor="phone">Numer telefonu</BootstrapForm.Label>
                            <Field as={BootstrapForm.Control} id="phone" name="phone" placeholder="Numer telefonu" />
                            <ErrorMessage name="phone">
                                {(msg) => <div className="text-danger mt-1">{msg}</div>}
                            </ErrorMessage>
                        </BootstrapForm.Group>
                        <Button variant="primary" type="submit">Zarejestruj się</Button>
                    </Row>
                </Form>
            </Formik>
        </main>
    )
}

export default Register;