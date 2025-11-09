import React, { useEffect } from "react";
import { Button, View, Platform, Alert } from "react-native";
import * as WebBrowser from "expo-web-browser";
import * as Linking from "expo-linking";
import { GithubAuthProvider, signInWithCredential } from "firebase/auth";
import { auth } from "../firebaseConfig";

WebBrowser.maybeCompleteAuthSession();

const GITHUB_CLIENT_ID = "Ov23liPA12IlAuUqbhWF";
const REDIRECT_URI = Linking.createURL("/");

export default function GithubLogin() {
  const isWeb = Platform.OS === "web";

  useEffect(() => {
    if (!isWeb) {
      const handleUrl = async (url) => {
        const code = new URL(url).searchParams.get("code");
        if (code) {
          try {
            const credential = GithubAuthProvider.credential(null, code);
            await signInWithCredential(auth, credential);
          } catch (error) {
            console.error("GitHub token exchange failed:", error);
          }
        }
      };

      const subscription = Linking.addEventListener("url", ({ url }) =>
        handleUrl(url)
      );
      return () => subscription.remove();
    }
  }, [isWeb]);

  const signInWithGitHub = async () => {
    try {
      if (isWeb) {
        const { signInWithPopup } = await import("firebase/auth");
        await signInWithPopup(auth, new GithubAuthProvider());
      } else {
        const oauthUrl = `https://github.com/login/oauth/authorize?client_id=${GITHUB_CLIENT_ID}&redirect_uri=${encodeURIComponent(
          REDIRECT_URI
        )}&scope=user`;
        await WebBrowser.openAuthSessionAsync(oauthUrl, REDIRECT_URI);
      }
    } catch (error) {
      Alert.alert("Login Failed", error.message || "Please try again.");
    }
  };

  return (
    <View style={{ marginVertical: 10 }}>
      <Button title="Sign in with GitHub" onPress={signInWithGitHub} />
    </View>
  );
}
