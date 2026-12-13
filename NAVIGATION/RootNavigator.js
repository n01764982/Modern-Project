import { NavigationContainer } from "@react-navigation/native";

import AuthNavigator from "./AuthNavigator.js";
import AppNavigator from "./appNavigation.js";

import LoadingScreen from "../SCREENS/LoadingScreen";
import { useSelector } from "react-redux";

export default function RootNavigator() {
  const { user, isAuthReady } = useSelector( (state) => state.auth )
  const authState = useSelector((state) => state.auth);

  console.log("AUTH STATE:", authState);

  // if (!isAuthReady){
  //   return <LoadingScreen />
  // }

  return (
    <NavigationContainer>
      {user ? <AppNavigator /> : <AuthNavigator />}
    </NavigationContainer>
  );
}
