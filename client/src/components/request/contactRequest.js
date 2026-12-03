import { demoSubmit } from './staticApi';

// Modo demo: no se envían datos a ningún servidor.
const contactRequest = () => demoSubmit('contacte');

export default contactRequest;
