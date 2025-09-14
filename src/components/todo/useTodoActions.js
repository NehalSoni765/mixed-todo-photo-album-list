import { useState } from "react";

const useTodoActions = (setDataSource) => {
  const [modalState, setModalState] = useState({
    open: false,
    mode: "",
    item: {},
  });

  const viewHandler = (mode, item) => setModalState({ open: true, mode, item });

  const closeHandler = () => setModalState({ open: false, mode: "", item: {} });

  const deleteHandler = (item) => {
    setDataSource((prev) =>
      prev.filter((d) => !(item.type === d.type && d.id === item.id))
    );
  };

  const importantHandler = (item) => {
    setDataSource((prev) =>
      prev.map((d) =>
        d.type === item.type && d.id === item.id
          ? { ...d, important: !d.important }
          : d
      )
    );
  };

  const statusHandler = (item) => {
    setDataSource((prev) =>
      prev.map((d) =>
        d.type === item.type && d.id === item.id
          ? { ...d, completed: !d.completed }
          : d
      )
    );
  };

  return {
    important: (item) => importantHandler(item),
    status: (item) => statusHandler(item),
    view: (item) => viewHandler("view", item),
    delete: (item) => deleteHandler(item),
    close: () => closeHandler(),
    modalState,
  };
};

export default useTodoActions;
