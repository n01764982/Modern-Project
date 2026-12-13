import { createAsyncThunk } from "@reduxjs/toolkit";
import { setDoc, serverTimestamp } from "firebase/firestore";
import { validateCredentials } from "../util/validators";

import { 
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  updateProfile,
  deleteUser
 } from "firebase/auth";

import { 
  getFirestoreErrorMessage, 
  getAuthErrorMessage,
  getUserDoc,
  getUsersCollectionRef
 } from "../database/firebase.helper";

import { auth } from "../config/firebase.config";

export const registerUser = createAsyncThunk(
  "auth/registerUser",
  async ({ name, email, password }, thunkAPI) => {
    let credentials;
    try {
      const validationError = validateCredentials({
        email: email.trim().toLowerCase(),
        password,
      });

      if (validationError) {
        return thunkAPI.rejectWithValue(validationError);
      }

      if (!name?.trim()) {
        return thunkAPI.rejectWithValue("Name cannot be empty");
      }
      credentials = await createUserWithEmailAndPassword(
        auth, 
        email.trim().toLowerCase(),
        password
      )
      if (!credentials){
        return thunkAPI.rejectWithValue("User registration failed");
      }
      console.log(`Registration SUCCESS. credentials : `, credentials);
      try {
        await updateProfile(credentials.user, { displayName: name.trim()})
        const docRef = await setDoc(
          getUserDoc(email.trim().toLowerCase()), 
          {
            uid: credentials.user.uid,
            email: credentials.user.email,
            name: credentials.user.displayName,
            createdAt: serverTimestamp(),
            lastLoginAt: serverTimestamp()
          }
        )
        if (!docRef){
          console.log(`User document to created`);
        }
      } catch (error) {
        await deleteUser(credentials.user)

        return thunkAPI.rejectWithValue({
          message: getFirestoreErrorMessage(error),
          code: error.code,
        });
      }
      return {
        message: "Account created successfully",
      };
    } catch (error) {
      console.log(
        `REGISTER - cannot register : `,
        getFirestoreErrorMessage(error),
        " \n ",
        getAuthErrorMessage(error),
      );

      return thunkAPI.rejectWithValue({
        message: `${getAuthErrorMessage(error)} \n  ${getFirestoreErrorMessage(error)}`,
        code: error.code,
      });
    }
  },
);
export const loginUser = createAsyncThunk(
  "auth/loginUser",
  async ({ email, password }, thunkAPI) => {
    let credentials;
    try {
      const validationError = validateCredentials({
        email: email.trim().toLowerCase(),
        password,
      });

      if (validationError) {
        console.log(`LOGIN - validation error : `, validationError);
        return thunkAPI.rejectWithValue(validationError);
      }
      credentials = await signInWithEmailAndPassword(
        auth,
        email.trim().toLowerCase(),
        password
      )

      if (!credentials){
        return thunkAPI.rejectWithValue("Login failed");
      }

      await setDoc(
        getUserDoc(credentials.user.email),
          {
            lastLoginAt: serverTimestamp()
          },
          { merge: true }
      )
      return {
        message: "Login successful",
      };
    } catch (error) {
      console.log(
        `LOGIN - cannot login : `,
        getFirestoreErrorMessage(error),
        " \n ",
        getAuthErrorMessage(error),
      );

      return thunkAPI.rejectWithValue({
        message: `${getAuthErrorMessage(error)} \n  ${getFirestoreErrorMessage(error)}`,
        code: error.code,
      });
    }
  },
);

export const logoutUser = createAsyncThunk(
  "auth/logoutUser",
  async (_, thunkAPI) => {
    try {
      await signOut(auth)
      console.log(`LOGOUT - Logout Successful.`);
      return {
        message: "Logout successful",
      };
    } catch (error) {
      console.log(
        `LOGOUT - cannot logout : `,
        getFirestoreErrorMessage(error),
        " \n ",
        getAuthErrorMessage(error),
      );
      return thunkAPI.rejectWithValue({
        message: `${getAuthErrorMessage(error)} \n  ${getFirestoreErrorMessage(error)}`,
        code: error.code,
      });
    }
  },
);
