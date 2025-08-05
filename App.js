import React from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  StatusBar,
} from "react-native";
import Svg, { Circle, Path } from "react-native-svg";

export default function App() {
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />
      <View style={styles.topSection}>
        <Text style={styles.signInText}>Sign in</Text>
        <Text style={styles.welcomeTitle}>Welcome Back</Text>
        <Text style={styles.welcomeSubtitle}>
          Hello there, sign in to continue
        </Text>

        <View style={styles.svgWrapper}>
          <Svg width={237} height={184} viewBox="0 0 237 184" fill="none">
            <Circle cx="122.394" cy="100.414" r="83.4507" fill="#F2F1F9" />
            <Circle cx="85.6754" cy="5.83633" r="5.56338" fill="#3629B7" />
            <Circle cx="223.091" cy="38.6599" r="13.9085" fill="#FF4267" />
            <Circle cx="203.62" cy="151.598" r="5.56338" fill="#0890FE" />
            <Circle cx="57.8588" cy="151.597" r="11.1268" fill="#FFAF2A" />
            <Circle cx="5.56338" cy="78.1601" r="5.56338" fill="#52D5BA" />
            <Path
              d="M134.119 92.9864C133.432 92.9864 132.845 92.418 132.845 91.7277V80.6433C132.845 74.8371 128.155 70.1272 122.374 70.1272C116.592 70.1272 111.902 74.8574 111.902 80.6433V91.7277C111.902 92.418 111.336 92.9864 110.628 92.9864H103.593C102.906 92.9864 102.34 92.418 102.34 91.7277V80.6433C102.34 69.5385 111.336 60.5044 122.394 60.5044C133.452 60.5044 142.448 69.5385 142.448 80.6433V91.7277C142.448 92.418 141.882 92.9864 141.174 92.9864H134.119Z"
              fill="black"
            />
            <Path
              d="M122.394 61.7625C132.745 61.7625 141.175 70.2281 141.175 80.6223V91.7068H134.14V80.6223C134.14 74.1259 128.884 68.8273 122.394 68.8273C115.925 68.8273 110.649 74.1056 110.649 80.6223V91.7068H103.614V80.6223C103.614 70.2281 112.024 61.7625 122.394 61.7625ZM122.394 59.2451C110.649 59.2451 101.087 68.8476 101.087 80.6427V91.7271C101.087 93.1279 102.219 94.2648 103.614 94.2648H110.649C112.044 94.2648 113.176 93.1279 113.176 91.7271V80.6427C113.176 75.547 117.3 71.3853 122.394 71.3853C127.469 71.3853 131.613 75.547 131.613 80.6427V91.7271C131.613 93.1279 132.745 94.2648 134.14 94.2648H141.175C142.57 94.2648 143.702 93.1279 143.702 91.7271V80.6427C143.702 68.8273 134.14 59.2451 122.394 59.2451Z"
              fill="white"
            />
            <Path
              d="M98.9041 139.232C97.206 139.232 95.8313 137.851 95.8313 136.146V93.5335C95.8313 91.8282 97.206 90.4478 98.9041 90.4478H145.886C147.584 90.4478 148.958 91.8282 148.958 93.5335V136.126C148.958 137.831 147.584 139.211 145.886 139.211H98.9041V139.232Z"
              fill="black"
            />
            <Path
              d="M145.886 91.7266C146.876 91.7266 147.685 92.5387 147.685 93.5537V136.146C147.685 137.141 146.876 137.973 145.886 137.973H98.9042C97.8935 137.973 97.105 137.161 97.105 136.146V93.5334C97.105 92.5387 97.9137 91.7063 98.9042 91.7063H145.886V91.7266ZM145.886 89.189H98.9042C96.5188 89.189 94.5781 91.1379 94.5781 93.5334V136.125C94.5781 138.521 96.5188 140.47 98.9042 140.47H145.886C148.271 140.47 150.212 138.521 150.212 136.125V93.5334C150.212 91.1379 148.271 89.189 145.886 89.189Z"
              fill="white"
            />
            <Path
              d="M145.886 91.7271H136.708V125.305C136.708 126.3 135.9 127.112 134.889 127.112H97.0855V136.126C97.0855 137.121 97.8941 137.953 98.8847 137.953H145.866C146.857 137.953 147.665 137.141 147.665 136.126V93.5339C147.686 92.5391 146.877 91.7271 145.886 91.7271Z"
              fill="black"
            />
            <Path
              d="M145.886 91.7271H142.45V130.381C142.45 131.396 141.641 132.187 140.63 132.187H97.0855V136.146C97.0855 137.141 97.8941 137.973 98.8847 137.973H145.866C146.857 137.973 147.665 137.161 147.665 136.146V93.5339C147.686 92.5391 146.877 91.7271 145.886 91.7271Z"
              fill="black"
            />
            <Path
              d="M120.36 119.621C120.36 119.333 120.182 119.075 119.913 118.972C117.305 117.976 115.468 115.448 115.467 112.496C115.467 108.677 118.574 105.577 122.375 105.577C126.194 105.577 129.281 108.675 129.281 112.496C129.281 115.449 127.444 117.976 124.836 118.972C124.567 119.075 124.389 119.333 124.388 119.621V123.194C124.388 124.315 123.484 125.22 122.375 125.22C121.265 125.22 120.36 124.315 120.36 123.194V119.621Z"
              fill="black"
              stroke="white"
              strokeWidth="1.38929"
              strokeMiterlimit="10"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </Svg>
        </View>
      </View>

      <View style={styles.bottomSection}>
        <TextInput
          placeholder="Email"
          placeholderTextColor="#aaa"
          style={styles.input}
        />
        <TextInput
          placeholder="Password"
          placeholderTextColor="#aaa"
          secureTextEntry
          style={styles.input}
        />
        <TouchableOpacity>
          <Text style={styles.forgotPassword}>Forgot your password?</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.signInButton}>
          <Text style={styles.signInButtonText}>Sign in</Text>
        </TouchableOpacity>
        <View style={styles.signupRow}>
          <Text style={styles.signupText}>Don't have an account? </Text>
          <TouchableOpacity>
            <Text style={styles.signupLink}>Sign Up</Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },
  topSection: {
    paddingHorizontal: 24,
    paddingTop: 60,
    alignItems: "center",
  },
  signInText: {
    fontSize: 16,
    color: "#000",
    marginBottom: 20,
    alignSelf: "flex-start",
  },
  welcomeTitle: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#000",
    alignSelf: "flex-start",
  },
  welcomeSubtitle: {
    fontSize: 14,
    color: "#666",
    marginBottom: 20,
    alignSelf: "flex-start",
  },
  svgWrapper: {
    zIndex: 1,
    top: 40,
    alignItems: "center",
    justifyContent: "center",
    marginVertical: 10,
  },
  bottomSection: {
    flex: 1,
    backgroundColor: "#000",
    borderTopLeftRadius: 80,
    padding: 24,
    marginTop: 10,
  },
  input: {
    borderWidth: 1,
    borderColor: "#fff",
    borderRadius: 10,
    paddingVertical: 14,
    paddingHorizontal: 16,
    color: "#fff",
    marginBottom: 16,
    marginTop: 30,
  },
  forgotPassword: {
    color: "#aaa",
    fontSize: 12,
    alignSelf: "flex-end",
    marginBottom: 24,
  },
  signInButton: {
    backgroundColor: "#fff",
    borderRadius: 12,
    paddingVertical: 16,
    alignItems: "center",
    marginBottom: 30,
  },
  signInButtonText: {
    color: "#000",
    fontWeight: "bold",
    fontSize: 16,
  },
  signupRow: {
    flexDirection: "row",
    justifyContent: "center",
  },
  signupText: {
    color: "#aaa",
  },
  signupLink: {
    color: "#fff",
    fontWeight: "bold",
  },
});
