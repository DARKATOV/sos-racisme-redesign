async function sliderRequest(){
  const response = await fetch(`https://sos-racisme-api.herokuapp.com/forms/homepage_slide/4`);
  const dataPromise = await response.json();

  return dataPromise;
}

const send = sliderRequest()
export default send;
