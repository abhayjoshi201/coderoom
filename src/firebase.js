// Dummy firebase.js to satisfy imports
export const storage = {
  ref: () => {},
  uploadBytes: () => Promise.resolve(),
  deleteObject: () => Promise.resolve()
};
