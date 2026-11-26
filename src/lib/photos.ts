import photos from "./photos.generated.json";

export type PhotoName = keyof typeof photos;
export { photos };
