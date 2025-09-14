import axios from "axios";
import { PHOTO_LIST_API } from "../constants/apiConstants";

export const fetchPhotos = async () => {
  try {
    const res = await axios.get(PHOTO_LIST_API);
    return res.data;
  } catch {
    return [];
  }
};
