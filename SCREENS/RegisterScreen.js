import { useState } from "react";
import { View, Text, TextInput, TouchableOpacity } from "react-native";
import { Snackbar } from "react-native-paper";
import { useDispatch, useSelector } from "react-redux";
import appStyles from "../SHARED/appStyles.js";
import { validateRegistration } from "../util/validators";

import { registerUser } from "../redux/authThunks";

export default function RegisterScreen({ navigation }) {
  const dispatch = useDispatch();

  const { loading } = useSelector((state) => state.auth);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showSnackbar, setShowSnackbar] = useState(false);
  const [snackbarMessage, setSnackbarMessage] = useState("");

  const handleRegister = async () => {
    try {
      const validationError = validateRegistration({
        name,
        email,
        password,
      });

      if (validationError) {
        setSnackbarMessage(validationError);
        setShowSnackbar(true);
        return;
      }

      const result = await dispatch(registerUser( {name, email, password} )).unwrap()

      setSnackbarMessage(result.message);
      setShowSnackbar(true);
    } catch (error) {
      setSnackbarMessage(error.message);
      setShowSnackbar(true);
    }
  };

  return (
    <View style={appStyles.authContainer}>
      <View style={appStyles.authCard}>
        <Text style={appStyles.authTitle}>Create Account</Text>

        <Text style={appStyles.authSubtitle}>
          Register to start managing tasks
        </Text>

        <Text style={appStyles.authLabel}>Name</Text>

        <TextInput
          style={appStyles.authInput}
          placeholder="Enter your name"
          value={name}
          onChangeText={setName}
        />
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
        <TouchableOpacity
          style={appStyles.button}
          onPress={handleRegister}
        >
          <Text>
            {loading ? "Creating..." : "Create Account"}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={appStyles.button}
          onPress={() => navigation.goBack()}
        >
          <Text>
            Already have an account? Login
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
  );
}
