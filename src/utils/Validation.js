const validateUser = (user) => {
  const errors = {};

  if (!user.name.trim()) {
    errors.name = "Name is required";
  }

  if (!user.email.trim()) {
    errors.email = "Email is required";
  } else if (!/\S+@\S+\.\S+/.test(user.email)) {
    errors.email = "Invalid email format";
  }

  if (!user.password.trim()) {
    errors.password = "Password is required";
  } else if (!/^(?=.*[A-Z])(?=.*[a-z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/.test(user.password)) {
    errors.password = "Password must be at least 8 characters";
  }

  if (!user.accountNumber.trim()) {
    errors.accountNumber = "Account Number is required";
  }

  if (!user.phoneNumber.trim()) {
    errors.phoneNumber = "Phone Number is required";
  } else if (!/^\d{10}$/.test(user.phoneNumber)) {
    errors.phoneNumber = "Phone Number must be 10 digits";
  }

  if (!user.gender.trim()) {
    errors.gender = "Gender is required";
  }

  if (!user.address.trim()) {
    errors.address = "Address is required";
  }

  return errors;
};

export default validateUser;
