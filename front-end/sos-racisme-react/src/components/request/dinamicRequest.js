const dinamicRequest = async (url) => {
        const response = await fetch(`http://localhost:4000${url}`);
        const dataPromise = await response.json();
        return dataPromise;
      }

export default dinamicRequest;
