import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { useDispatch } from "react-redux";
import { logoutUser } from "../redux/authThunks";
import { TouchableOpacity, Text } from "react-native";
import Routes from "./route.js";
import { useNavigation } from "@react-navigation/native";
import appStyles from "../SHARED/appStyles.js";
// import marathonRoutes from "./routes";w

//Screen Imports
import { CreateMarathonScreen } from "../SCREENS/CreateMarathonScreen";
// import { SettingScreen } from "../SCREENS/SettingScreen";
import ViewMarathonScreen from "../SCREENS/ViewMarathonScreen";

const Stack = createNativeStackNavigator();

const StackNavigator=()=> {
  const dispatch = useDispatch();
  const navigation = useNavigation();
  const LogoutButton = () => {
    return (
      <TouchableOpacity
        onPress={() => {
           console.log("Logout button pressed");
          dispatch(logoutUser()); 
        }}
      >
        <Text>Logout</Text>
      </TouchableOpacity>
    );
  };
   const headerOptions = {
    headerStyle: appStyles.headerStyle,
    headerTintColor: "white",
    headerTitleAlign: "center",
    headerRight: () => (
      <>
        <LogoutButton />
      </>
    ),
  };

  return (
      <Stack.Navigator
      screenOptions={headerOptions}
      initialRouteName="ViewMarathon"
      >
        <Stack.Screen
          name="CreateMarathon"
          component={CreateMarathonScreen}
        />

        <Stack.Screen
          name="ViewMarathon"
          component={ViewMarathonScreen}
        />

        {/* // <Stack.Screen
        // name="Settings"
        // component={SettingScreen}
        // /> } */}
      </Stack.Navigator>
  );
}
export default StackNavigator;
