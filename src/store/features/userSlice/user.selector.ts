import { useSelector } from "react-redux";
import { RootState } from "../../store";

export const useUsersSelector = () => useSelector((state: RootState) => state.usersSlice.users);