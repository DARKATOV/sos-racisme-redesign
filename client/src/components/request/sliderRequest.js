async function sliderRequest(){
  const response = await fetch(`http://localhost:4000/forms/homepage_slide/4`);
  const dataPromise = await response.json();

  return dataPromise;
}

const send = sliderRequest()
export default send;