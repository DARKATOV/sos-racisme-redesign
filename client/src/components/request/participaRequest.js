import { demoSubmit } from './staticApi';

// Modo demo: no se envían datos a ningún servidor.
const participaRequest = () => demoSubmit('participates');

export default participaRequest;
