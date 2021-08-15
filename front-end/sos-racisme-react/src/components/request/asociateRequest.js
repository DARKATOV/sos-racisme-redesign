const asociateRequest = (params) => {
    fetch(`http://localhost:4000/forms/asociate`, {
      method: "POST",
      body: JSON.stringify(params),
      headers: {
        "content-type": "application/json"
      }})
      .then(res => res.json())
      .catch((e) => console.error(e));
};

export default asociateRequest;