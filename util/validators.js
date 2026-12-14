export const validatePassword = (password) => {
  const normalizedPassword = password?.trim();

  if (!normalizedPassword) {
    return "Password is required.";
  }

  if (normalizedPassword.length < 6 || normalizedPassword.length > 50) {
    return "Password must be between 6 and 50 characters.";
  }

  if (!/[A-Z]/.test(normalizedPassword)) {
    return "Password must contain at least one uppercase letter.";
  }

  if (!/[a-z]/.test(normalizedPassword)) {
    return "Password must contain at least one lowercase letter.";
  }

  if (!/\d/.test(normalizedPassword)) {
    return "Password must contain at least one number.";
  }

  return null;
};

export const validateCredentials = ({ email, password }) => {
  const normalizedEmail = email?.trim().toLowerCase();

  if (!normalizedEmail) {
    return "Email is required.";
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalizedEmail)) {
    return "Please enter a valid email address.";
  }

  return validatePassword(password);
};

export const validateRegistration = ({
  name,
  email,
  password,
}) => {
  if (!name?.trim()) {
    return "Name is required.";
  }

  return validateCredentials({
    email,
    password,
  });
};
