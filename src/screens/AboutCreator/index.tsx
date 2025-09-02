import React from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  useWindowDimensions,
} from "react-native";

const AboutCreator = () => {
  const { width } = useWindowDimensions();
  const twoColumns = width >= 700; // stack on phones, 2-column on tablets/large screens

  return (
    <ScrollView
      contentContainerStyle={[
        styles.container,
        twoColumns ? styles.containerWide : undefined,
      ]}
    >
      <Text style={styles.header}>🌍 Free World — Final Project Overview</Text>

      <View
        style={[
          styles.gridContainer,
          twoColumns ? styles.row : styles.column,
        ]}
      >
        {/* LEFT COLUMN */}
        <View style={[styles.col, styles.leftCol]}>
          {/* Creator Info */}
          <View style={styles.section}>
            <Text style={styles.title}>Creator Info</Text>
            <Text style={styles.text}>
              Name: <Text style={styles.bold}>Damirjon Fozilov</Text>
            </Text>
            <Text style={styles.text}>
              Student ID: <Text style={styles.bold}>42170</Text>
            </Text>
          </View>

          {/* Course Info */}
          <View style={styles.section}>
            <Text style={styles.title}>Course Details</Text>
            <Text style={styles.text}>
              Course:{" "}
              <Text style={styles.bold}>
                Mobile Devices Programming Languages
              </Text>
            </Text>
          </View>

          {/* About Project (Part 1) */}
          <View style={styles.section}>
            <Text style={styles.title}>About the Project</Text>
            <Text style={styles.text}>
              Free World is a modern weather forecast app built using{" "}
              <Text style={styles.bold}>React Native</Text> and{" "}
              <Text style={styles.bold}>Expo SDK 53</Text>.
            </Text>
          </View>

          {/* Folder Structure */}
          <View style={styles.section}>
            <Text style={styles.title}>Folder Structure</Text>
            <Text style={styles.codeBlock}>
              /components{"\n"}/screens{"\n"}/store{"\n"}/constants{"\n"}/types
            </Text>
            <Text style={styles.codeBlock}>
              ThemeContext.tsx{"\n"}Redux slices{"\n"}Utils{"\n"}Assets
            </Text>
          </View>
        </View>

        {/* RIGHT COLUMN */}
        <View style={[styles.col, styles.rightCol]}>
          {/* About Project (Part 2) */}
          <View style={styles.section}>
            <Text style={styles.title}>Tech & Architecture</Text>
            <Text style={styles.text}>
              It uses <Text style={styles.bold}>TypeScript</Text>,{" "}
              <Text style={styles.bold}>Redux</Text>, and{" "}
              <Text style={styles.bold}>Context API</Text> for state
              management, following <Text style={styles.bold}>SOLID</Text>{" "}
              principles and a clean, scalable architecture.
            </Text>
          </View>

          {/* Requirements */}
          <View style={styles.section}>
            <Text style={styles.title}>Implemented Requirements</Text>
            {[
              "1. Application Architecture",
              "2. Screen Responsiveness",
              "3. Code Quality (SOLID, Prettier)",
              "4. Unit Testing (Jest, Testing Library)",
              "5. Documentation & Clean Code",
              "6. Async Operations (fetch, async/await)",
              "7. Navigation (React Navigation)",
              "8. Performance Optimization",
              "9. UI/UX Design",
              "10. State Management (Redux)",
              "11. Error Handling",
              "12. Security Measures",
              "13. Deployment (.apk build, EAS Build)",
            ].map((item, index) => (
              <Text key={index} style={styles.success}>
                ✓ {item}
              </Text>
            ))}
          </View>

          

          {/* Summary */}
          <View style={styles.section}>
            <Text style={styles.title}>Summary</Text>
            <Text style={styles.text}>
              I enjoyed developing this app and gained practical experience in
              mobile architecture, testing, and deployment. All requirements
              were met, and I’m confident in the scalability and
              maintainability of my code.
            </Text>
          </View>
        </View>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  // container
  container: {
    padding: 20,
  },
  containerWide: {
    paddingHorizontal: 28,
  },

  // header
  header: {
    fontSize: 24,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 20,
    color: "#1E88E5",
  },

  // grid
  gridContainer: {
    alignItems: "stretch",
  },
  row: {
    flexDirection: "row",
  },
  column: {
    flexDirection: "column",
  },
  col: {
    flex: 1,
  },
  leftCol: {
    paddingRight: 12,
  },
  rightCol: {
    paddingLeft: 12,
  },

  // sections
  section: {
    marginBottom: 24,
    backgroundColor: "#F9FAFB",
    borderRadius: 10,
    padding: 14,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: "#E5E7EB",
  },
  title: {
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 8,
    color: "#3949AB",
  },
  text: {
    fontSize: 16,
    marginBottom: 6,
    color: "#444",
  },
  bold: {
    fontWeight: "bold",
    color: "#000",
  },
  success: {
    fontSize: 16,
    marginBottom: 4,
    color: "#2E7D32",
  },
  codeBlock: {
    backgroundColor: "#F5F5F5",
    padding: 10,
    fontFamily: "monospace",
    borderRadius: 6,
    color: "#333",
    marginTop: 8,
  },
});

export default AboutCreator;
