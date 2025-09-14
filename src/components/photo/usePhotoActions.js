import { notification } from "antd";
import { useState } from "react";

const usePhotoActions = (setDataSource) => {
  const [api, contextHolder] = notification.useNotification();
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

  const copyHandler = (photo) => {
    navigator.clipboard.writeText(photo.url);
    api.success({ message: "Photo link copied!" });
  };

  return {
    important: (item) => importantHandler(item),
    copy: (item) => copyHandler(item),
    view: (item) => viewHandler("view", item),
    delete: (item) => deleteHandler(item),
    close: () => closeHandler(),
    modalState,
    contextHolder,
  };
};

export default usePhotoActions;
