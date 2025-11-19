import { useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { setMessages } from "../redux/messageSlice";
import { getSocket } from "../socket";

const useGetRealTimeMessage = () => {
    const { messages } = useSelector(store => store.message);
    const dispatch = useDispatch();

    useEffect(() => {
        const socket = getSocket();
        if (!socket) return;

        const handler = (newMessage) => {
            dispatch(setMessages([...messages, newMessage]));
        };

        socket.on("newMessage", handler);

        return () => socket.off("newMessage", handler);
    }, [messages]);
};

export default useGetRealTimeMessage;
