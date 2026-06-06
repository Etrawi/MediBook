import { useEffect } from "react";
import { AppRoutes } from "./routes";
import { useAppDispatch } from "./hooks";
import { fetchSettings } from "./slices/settings/settingsSlice";
import { fetchMe } from "./slices/auth/authSlice";

function App() {
  const dispatch = useAppDispatch();

  useEffect(() => {
    dispatch(fetchSettings());
    if (localStorage.getItem("token")) {
      dispatch(fetchMe());
    }
  }, [dispatch]);

  return <AppRoutes />;
}

export default App;
