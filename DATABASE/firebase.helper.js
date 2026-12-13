import {db} from "../CONFIG/firebase.config";
import {collection, doc} from 'firebase/firestore';

export const ensureFirestoreInitialized = () => {
    if(!db){
        throw new Error('Firestore is not initilized');
    }
};

export const getMarathonCollectionRef = () => {
    ensureFirestoreInitialized();
    return collection(db, "marathons");
}

export const getMarathonsCollectionRef = () => {
    ensureFirestoreInitialized();
    return collection(db, "users");
}

export const getUserDoc = (email) => {
    ensureFirestoreInitialized();
    return doc(db, "users", email);
}

export const getUsersMarathonCollectionRef = (email) => {
    ensureFirestoreInitialized();
    return collection(db,"users",email, "marathons");
}

export const getAuthErrorMessage = (error) => {
    switch(error.code){
        case "auth/email-already-in-use":
            return "Email already exists.";

        case "auth/invalide-email":
            return "Invalid email address.";
        case "auth/weak-password":
            return "Password must be at least 6 characters";

        case "auth/user-not-found":
            return "Accout not found";

        case "auth/wrong-password":
            return "Incorrect password.";

        case "auth/invalid-credential":
            return "Invalid email or password."

        default:
            return error.message;
    }
}

export const getFirestoreErrorMessage = (error) => {
  switch (error.code) {
    case "permission-denied":
      return "You do not have permission to access this data.";

    case "not-found":
      return "The requested document does not exist.";

    case "already-exists":
      return "A document with this identifier already exists.";

    case "failed-precondition":
      return "The operation could not be completed because required conditions were not met.";

    case "aborted":
      return "The operation was aborted. Please try again.";

    case "cancelled":
      return "The operation was cancelled.";

    case "data-loss":
      return "Unexpected data loss occurred.";

    case "deadline-exceeded":
      return "The request took too long to complete.";

    case "internal":
      return "An internal server error occurred.";

    case "invalid-argument":
      return "One or more values provided are invalid.";

    case "out-of-range":
      return "A value is outside the allowed range.";

    case "resource-exhausted":
      return "Service quota exceeded. Please try again later.";

    case "unavailable":
      return "Firestore service is currently unavailable.";

    case "unauthenticated":
      return "You must be logged in to perform this action.";

    default:
      return error.message || "An unexpected firebase error occurred.";
  }
};

export const getStorageErrorMessage = (error) => {
  switch (error.code) {

    case "storage/unauthorized":
      return "You do not have permission to upload files.";

    case "storage/canceled":
      return "Upload was cancelled.";

    case "storage/quota-exceeded":
      return "Firebase storage quota exceeded.";

    case "storage/object-not-found":
      return "Image file not found.";

    case "storage/retry-limit-exceeded":
      return "Upload timed out. Please try again.";

    default:
      return error.message || "Unable to load image from firebase storage.";
  }
};