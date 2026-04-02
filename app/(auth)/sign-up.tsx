import { Link } from "expo-router";
import React from "react";
import { Text, View } from "react-native";

const SignUp = () => {
  return (
    <View>
      <Text>Sign In</Text>
      <Link href="/(auth)/sign-up">Sign In</Link>
    </View>
  );
};

export default SignUp;
