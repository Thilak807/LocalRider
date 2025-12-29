import { useEffect } from "react";
import { useRouter } from "expo-router";

// Redirect route: immediately send users to the home page.
const RiderLogin = () => {
  const router = useRouter();

  useEffect(() => {
    router.replace('/(pages)/home');
  }, []);

  return null;
};

export default RiderLogin;
