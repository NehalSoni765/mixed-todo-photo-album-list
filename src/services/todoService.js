import axios from "axios";
import { TODO_LIST_API } from "../constants/apiConstants";

export const fetchTodos = async () => {
  try {
    const res = await axios.get(TODO_LIST_API);
    return res.data;
  } catch {
    return [];
  }
};
