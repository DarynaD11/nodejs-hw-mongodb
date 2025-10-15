const parseContactType = (type) => {
  const isString = typeof type === 'string';
  if (!isString) return;

  const validTypes = ['work', 'home', 'personal'];
  if (validTypes.includes(type)) {
    return type;
  }
};

const parseIsFavourite = (isFavourite) => {
  const isString = typeof isFavourite === 'string';
  if (!isString) return;

  if (isFavourite === 'true') {
    return true;
  }
  if (isFavourite === 'false') {
    return false;
  }
};

export const parseFilterParams = (query) => {
  const { type, isFavourite } = query;

  return {
    contactType: parseContactType(type),
    isFavourite: parseIsFavourite(isFavourite),
  };
};
