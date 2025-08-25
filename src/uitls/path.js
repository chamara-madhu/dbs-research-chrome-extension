export const getElementByXPath = (xpath) => {
  return document.evaluate(
    xpath,
    document,
    null,
    XPathResult.FIRST_ORDERED_NODE_TYPE,
    null
  );
};

export const getElementByQuerySelector = (path) => {
  return document.querySelector(path);
};

export const getElementByQuerySelectorAll = (path) => {
  return document.querySelectorAll(path);
};
