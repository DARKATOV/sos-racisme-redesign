import { demoSubmit } from './staticApi';

// Modo demo: no se envían datos a ningún servidor.
const boletinRequest = () => demoSubmit('boletin');

export default boletinRequest;
