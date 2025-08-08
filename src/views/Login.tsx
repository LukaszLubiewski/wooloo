import { useState } from "react";
import { Field, Form, Formik, ErrorMessage } from "formik";
import LoginSchema from "../validations/LoginSchema";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../firebase/firebase";
import {Form as BootstrapForm, Container, Row, Button, Alert} from 'react-bootstrap';
import { useNavigate, Navigate } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";

interface FormValues{
    email: string;
    password: string;
}

const Login = () => {
    const [loginError, setLoginError] = useState<string>('');
    const {isLogged} = useAuth();
    const navigate = useNavigate();

    const handleLogin = async (values: FormValues) => {
        try{
            await signInWithEmailAndPassword(auth, values.email, values.password);
            navigate('/');
        }
        catch(error){
            if(error instanceof Error){}
            if((error as any).code === 'auth/invalid-credential'){
                setLoginError('Podany e-mail lub hasło są niepoprawne!');
            }
            else{
                setLoginError('Wystąpił nieoczekiwany błąd, spróbuj ponownie!');
            }

            setTimeout(() => {
                setLoginError('');
            }, 5000)
        }
    }

    if(isLogged){
        return <Navigate to="/" />
    }

    return (
        <Container>
            <h1 className="mb-3 mt-3 text-center">Zaloguj się</h1>
            <Formik 
                initialValues={{
                    email: '',
                    password: '',
                }}
                onSubmit={handleLogin}
                validationSchema={LoginSchema}
            >
                <Form>
                    <Row className="mx-auto" style={{width: '50%'}}>
                        {loginError.length > 0 && <Alert variant={'danger'}>
                            {loginError}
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
                        <Button variant="primary" type="submit">Zaloguj się</Button>
                    </Row>
                    
                </Form>
            </Formik>
        </Container>
    )
}

export default Login;
