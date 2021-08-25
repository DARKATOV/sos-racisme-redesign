const dinamicRequest = async (url) => {
        const response = await fetch(`{url}`);
        const dataPromise = await response.json();
        return dataPromise;
      }

export default dinamicRequest;
