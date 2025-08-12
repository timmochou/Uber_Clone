import { useAuth } from '@clerk/clerk-expo';
import { Redirect } from 'expo-router';
export const unstable_settings = {
  initialRouteName: 'index',
};
const Page = () => {
  const { isSignedIn } = useAuth();

  if (isSignedIn) return <Redirect href="/(root)/(tabs)/home" />;

  return <Redirect href="/(auth)/welcome" />;
};

export default Page;
