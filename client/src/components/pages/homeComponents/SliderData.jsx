// Imágenes locales: las originales de sosracisme.org (2016-2021) ya no están disponibles.
import imgInstitucions from '../../../images/background.jpeg';
import imgCollabora from '../../../images/HomePage.png';
import imgManifestacio from '../../../images/IMG_20190323_183400-1500x400.jpeg';

export const SliderData = [
    {
        image: imgInstitucions,
        text: "Per les institucions, el racisme és invisible",
        btn: "DENUNCIA",
        to: "/forms/said"
    },
    {
        image: imgCollabora,
        text: "Fer front al racisme institucional és imprescindible",
        btn: "COL·LABORA",
        to: "/col-labora"
    },
    {
        image: imgManifestacio,
        text: "Canviem consciències, lluitem contra el racisme",
        btn: "ASSOCIA'T",
        to: "/associat"
    },
]
export default SliderData
