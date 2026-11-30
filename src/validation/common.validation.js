export default  function  validateRequiredFields  (...rest)  {
  let isEmpty = false;
  rest.forEach((field) => {
    if (!field) {
      isEmpty = true;
    }
  });

  return isEmpty
};
