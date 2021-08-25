const participaRequest = (params) => {
    fetch(`https://sos-racisme-api.herokuapp.com/forms/participates`, {
      method: "POST",
      body: JSON.stringify(params),
      headers: {
        "content-type": "application/json"
      }})
      .then(res => res.json())
      .catch((e) => console.error(e));
};

export default participaRequest;
