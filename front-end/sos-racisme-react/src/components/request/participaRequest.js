const participaRequest = (params) => {
    fetch(`http://localhost:4000/forms/participates`, {
      method: "POST",
      body: JSON.stringify(params),
      headers: {
        "content-type": "application/json"
      }})
      .then(res => res.json())
      .catch((e) => console.error(e));
};

export default participaRequest;