const dinamicRequest = async (url) => {
        const response = await fetch(`https://sos-racisme-api.herokuapp.com/${url}`);
        const dataPromise = await response.json();
        return dataPromise;
      }

export default dinamicRequest;
