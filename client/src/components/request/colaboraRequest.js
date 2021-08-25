const colaboraRequest = (params) => {
    fetch(`https://sos-racisme-api.herokuapp.com/forms/collaborate`, {
      method: "POST",
      body: JSON.stringify(params),
      headers: {
        "content-type": "application/json"
      }})
      .then(res => res.json())
      .catch((e) => console.error(e));
};

export default colaboraRequest;
