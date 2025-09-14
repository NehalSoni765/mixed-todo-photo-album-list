import axios from "axios";
import { ALBUM_LIST_API } from "../constants/apiConstants";

export const fetchAlbums = async () => {
  try {
    const res = await axios.get(ALBUM_LIST_API);
    return res.data;
  } catch {
    return [];
  }
};
