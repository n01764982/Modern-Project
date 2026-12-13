import { useState } from "react";
import { View, Text, TextInput, TouchableOpacity } from "react-native";
import { Snackbar } from "react-native-paper";
import appStyles from "../SHARED/appStyles.js";
import { useDispatch, useSelector } from "react-redux";
import { validateCredentials } from "../util/validators";

import { loginUser } from "../redux/authThunks";
export default function LoginScreen({navigation})  {
    const dispatch = useDispatch();
    const { loading } = useSelector((state) => state.auth);
    const [email, setEmail] = useState("Test@gmail.com");
    const [password, setPassword] = useState("Test123");
    const [showSnackbar, setShowSnackbar] = useState(false);
    const [snackbarMessage, setSnackbarMessage] = useState("");

    const handleLogin = async () => {
    try {
      const validationError = validateCredentials({
        email,
        password,
      });
      if (validationError) {
        setSnackbarMessage(validationError);
        setShowSnackbar(true);
        return;
      }
      const result = await dispatch(loginUser( { email, password})).unwrap()
      setSnackbarMessage(result.message);
      setShowSnackbar(true);
    } catch (error) {
      setSnackbarMessage(error.message);
      setShowSnackbar(true);
    }
  };
  return(
    <View style={appStyles.authContainer}>
      <View style={appStyles.authCard}>
        <Text style={appStyles.authTitle}>Login</Text>
       <Text style={appStyles.authSubtitle}>Sign in to continue</Text>

        <Text style={appStyles.authLabel}>Email</Text>

        <TextInput
          style={appStyles.authInput}
          placeholder="Enter your email"
          value={email}
          onChangeText={setEmail}
          autoCapitalize="none"
          keyboardType="email-address"
        />

        <Text style={appStyles.authLabel}>Password</Text>

        <TextInput
          style={appStyles.authInput}
          placeholder="Enter your password"
          secureTextEntry
          value={password}
          onChangeText={setPassword}
        />

        <TouchableOpacity style={appStyles.button} onPress={handleLogin}>
          <Text>
            {loading ? "Logging in..." : "Login"}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={appStyles.button}
          onPress={() => navigation.navigate("Register")}
        >
          <Text>
            Not registered yet? Create Account
          </Text>
        </TouchableOpacity>
      </View>

      <Snackbar
        visible={showSnackbar}
        onDismiss={() => setShowSnackbar(false)}
        duration={3000}
      >
        {snackbarMessage}
      </Snackbar>
      </View>
  )
}
