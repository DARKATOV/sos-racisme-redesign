import { staticGet } from './staticApi';

const dinamicRequest = async (url) => staticGet(url);

export default dinamicRequest;
