import { staticGet } from './staticApi';

const sliderRequest = async () => staticGet('/forms/homepage_slide/4');

export default sliderRequest;
