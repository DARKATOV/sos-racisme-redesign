import React, {useEffect} from "react";

const sliderRequest = async() => {
    await fetch(`http://localhost:4000/forms/homepage_slide/4`)
      .then(res => res.json())
      .then(data => {
          console.log(data)
        })
      .catch((e) => console.error(e));
};
// async function sliderRequest() {
//     const response = await fetch(`http://localhost:4000/forms/homepage_slide/4`);
//     if (!response.ok) {
//       const message = `An error has occured: ${response.status}`;
//       throw new Error(message);
//     }
//     const res = await response.json()
//     .then(data => {
//         return data
//     })
//   }
//   sliderRequest().catch(error => {
//     error.message; // 'An error has occurred: 404'
//   });

export default sliderRequest;