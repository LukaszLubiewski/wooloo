import { Form, Formik, Field, ErrorMessage, type FieldProps } from "formik";
import { useCallback, useState } from "react";
import { Row, Form as BootstrapForm, Card, Button, Col } from "react-bootstrap";
import categories from "../data/categories";
import { useDropzone } from "react-dropzone";
import { FaTrash } from "react-icons/fa";
import AddAdvertisementSchema from "../validations/AddAdevertisementSchema";
import { storage } from "../firebase/firebase";
import { ref, uploadBytes, getDownloadURL } from "firebase/storage";
import { advertisementsCollection } from "../firebase/collections";
import { useAuth } from "../contexts/AuthContext";
import { addDoc } from "firebase/firestore";
import { useNavigate } from "react-router-dom";

interface CustomFile extends File{
    preview: string
}

interface Values{
    title: string,
    description: string,
    price: string,
    negotiate: string,
    category: string,
    priceType: string
}

const AddAdvertisement = () => {
    const {user} = useAuth();
    const [files, setFiles] = useState<CustomFile[]>([]);
    const [isDataSending, setIsDataSending] = useState<boolean>(false);

    const navigate = useNavigate();

    const onDrop = useCallback((acceptedFiles: File[]) => {
        const newFiles = acceptedFiles.map(file => !file.type.startsWith('image/') ? null : Object.assign(file, {preview: URL.createObjectURL(file)} as CustomFile)).filter(Boolean) as CustomFile[];

        setFiles(prev => [...prev, ...newFiles]);
    }, []);

    const {getRootProps, getInputProps, isDragActive} = useDropzone({
        onDrop,
        accept: {
            'image/*': ['.jpg', '.jpeg', '.png'],
        },
        multiple: true
    })

    const removeFile = (fileToRemove: CustomFile) => {
        setFiles(prev => prev.filter(file => file !== fileToRemove));
        URL.revokeObjectURL(fileToRemove.preview)
    }

    const uploadImages = async () => {
        if(!files.length){
            return [];
        }

        const urls: string[] = [];

        for(let i = 0; i < files.length; i++){
            const storageRef = ref(storage, `images/${Date.now()}_${files[i].name}}`);
            const snapshot = await uploadBytes(storageRef, files[i]);
            const url = await getDownloadURL(snapshot.ref);
            urls.push(url);
        }

        return urls;
    }

    const handleAddAdvertisemnt = async (values: Values) => {
        setIsDataSending(true);

        const images = await uploadImages();

        const data = {
            title: values.title,
            description: values.description,
            category: values.category,
            images,
            negotiate: values.priceType === 'price' ? values.negotiate : false,
            price: values.priceType === 'price' ? values.price : '0',
            created_at: new Date(),
            user_id: user.uid,
            active: true,
            sold_to: null
        }

        await addDoc(advertisementsCollection, data);

        navigate('/');
    }

    return (
        <main className="mb-5">
            <h1 className="mb-3 mt-3 text-center">Dodaj ogłoszenie</h1>
            <Formik
                initialValues={{
                    title: '',
                    description: '',
                    price: '',
                    negotiate: '',
                    category: categories[0],
                    priceType: 'price'
                }}
                onSubmit={handleAddAdvertisemnt}
                validationSchema={AddAdvertisementSchema}
            >
                {({values}) => 
                    <Form>
                        <Row className="mx-auto" style={{width: '50%'}}>
                            <BootstrapForm.Group className="mb-3" >
                                <BootstrapForm.Label htmlFor="title">Tytuł ogłoszenia</BootstrapForm.Label>
                                <Field as={BootstrapForm.Control} id="title" name="title" placeholder="Tytuł ogłoszenia" />
                                <ErrorMessage name="title">
                                    {(msg) => <div className="text-danger mt-1">{msg}</div>}
                                </ErrorMessage>
                            </BootstrapForm.Group>
                            <BootstrapForm.Group className="mb-3" >
                                <BootstrapForm.Label htmlFor="category">Kategoria</BootstrapForm.Label>
                                <Field as={BootstrapForm.Select} id="category" name="category" placeholder="Kategoria">
                                    {categories.map(category => <option key={category} value={category}>{category}</option>)}
                                </Field>
                                <ErrorMessage name="category">
                                    {(msg) => <div className="text-danger mt-1">{msg}</div>}
                                </ErrorMessage>
                            </BootstrapForm.Group>
                            <BootstrapForm.Group className="mb-3">
                                <BootstrapForm.Label htmlFor="description">Opis ogłoszenia</BootstrapForm.Label>
                                <Field className="form-control" as={"textarea"} id="description" name="description" placeholder="Opis ogłoszenia" rows="4" maxLength="1000" />
                                <div className="text-end" style={{fontSize: '12px'}}>{values.description.length} / 1000</div>
                                <ErrorMessage name="description">
                                    {(msg) => <div className="text-danger mt-1">{msg}</div>}
                                </ErrorMessage>
                            </BootstrapForm.Group>
                            <BootstrapForm.Group className="mb-3">
                               <Field as={BootstrapForm.Select} id="priceType" name="priceType">
                                    <option value="price">Sprzedam</option>
                                    <option value="free">Oddam za darmo</option>
                                </Field>
                            </BootstrapForm.Group>
                            {values.priceType === 'price' && 
                                <>
                                    <BootstrapForm.Group className="mb-3" >
                                        <BootstrapForm.Label htmlFor="price">Cena</BootstrapForm.Label>
                                        <Field as={BootstrapForm.Control} id="price" name="price" placeholder="Cena" />
                                        <ErrorMessage name="price">
                                            {(msg) => <div className="text-danger mt-1">{msg}</div>}
                                        </ErrorMessage>
                                    </BootstrapForm.Group>
                                    <BootstrapForm.Group className="mb-3" >
                                        <BootstrapForm.Label htmlFor="negotiate">Do negocjacji</BootstrapForm.Label>
                                        <Field name="negotiate">
                                             {({ field }: FieldProps) => (
                                                <BootstrapForm.Group>
                                                    <BootstrapForm.Check
                                                        {...field}
                                                        type="switch"
                                                        label="Do negocjacji"
                                                        checked={field.value}
                                                    />
                                                </BootstrapForm.Group>
                                            )}
                                            </Field>
                                        <ErrorMessage name="negotiate">
                                            {(msg) => <div className="text-danger mt-1">{msg}</div>}
                                        </ErrorMessage>
                                    </BootstrapForm.Group>
                                    
                                </> }
                                <div {...getRootProps({className: 'dropzone p-5 border border-dashed rounded text-center mt-3 mb-3'})}>
                                    <input {...getInputProps()} />
                                    {isDragActive ? <p>Upuść zdjęcia tutaj...</p> : <p>Przeciągnij lub upuść zdjęcia tutaj</p>}
                                </div>

                                {files.map(file => 
                                    <Col xs={6} md={4} lg={3} className="mb-3" key={file.name}>
                                        <Card>
                                            <Card.Img variant="top" src={file.preview} style={{height: '150px', objectFit: 'cover'}}/>
                                            <Card.Body className="d-flex justify-content-between align-items-center py-2 px-2">
                                                <small className="text-truncate">{file.name}</small>
                                                <Button variant="danger" size="sm" onClick={() => removeFile(file)}>
                                                    <FaTrash />
                                                </Button>
                                            </Card.Body>
                                        </Card>
                                    </Col>
                                )}

                                <Button variant="primary" type="submit" disabled={isDataSending}>{!isDataSending ? 'Dodaj ogłoszenie' : 'Trwa dodawanie ogłoszenia'}</Button>
                        </Row>
                    </Form>
                }
            </Formik>
        </main>
    )
}

export default AddAdvertisement;