import { message } from "antd";
import { useState } from "react";
import { ALBUM_GET_API } from "../../constants/apiConstants";

const useAlbumActions = (setDataSource) => {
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

  const shareHandler = (album) => {
    const url = ALBUM_GET_API(album.id);
    if (navigator.share) {
      navigator.share({
        title: album.title,
        text: "Check out this album!",
        url,
      });
    } else {
      navigator.clipboard.writeText(url);
      message.info("Share link copied to clipboard");
    }
  };

  return {
    important: (item) => importantHandler(item),
    share: (item) => shareHandler(item),
    view: (item) => viewHandler("view", item),
    delete: (item) => deleteHandler(item),
    close: () => closeHandler(),
    modalState,
  };
};

export default useAlbumActions;
