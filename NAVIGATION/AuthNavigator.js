import { createNativeStackNavigator } from "@react-navigation/native-stack";

import LoginScreen from "../SCREENS/LoginScreen.js";
import RegisterScreen from "../SCREENS/RegisterScreen";

const Stack = createNativeStackNavigator();

export default function AuthNavigator() {
  return (
    <Stack.Navigator>
      <Stack.Screen name="Login" component={LoginScreen} />
      <Stack.Screen name="Register" component={RegisterScreen} />
    </Stack.Navigator>
  );
}
