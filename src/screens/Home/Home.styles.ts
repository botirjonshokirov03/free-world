import { StyleSheet, Dimensions } from "react-native";
import { scale, moderateScale } from "react-native-size-matters";
import { fonts } from "../../constants/fonts";

const { width } = Dimensions.get("window");

export const styles = StyleSheet.create({
  flexOne: {
    flex: 1,
    backgroundColor: "#000",
  },

  scrollView: {
    flex: 1,
  },
  scrollContent: {
    padding: moderateScale(12),
    paddingBottom: moderateScale(40),
  },

  centerContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },

  overlayContent: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.4)",
  },

  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: moderateScale(10),
    backgroundColor: "rgba(255,255,255,0.1)",
  },
  headerTitle: {
    fontSize: scale(14),
    fontFamily: fonts.bold,
    color: "#fff",
  },
  stateMessages: {
    color: "#fff",
    textAlign: "center",
  },

  stateMessages2: { color: "#000", textAlign: "center" },

  searchSection: {
    padding: moderateScale(8),
  },
  searchBar: {
    borderRadius: 25,
    width: width * 0.9,
    alignSelf: "center",
  },

  cardsRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "stretch",
    marginVertical: 10,
  },
  mainCard: {
    flex: 1,
    borderRadius: 16,
    marginRight: 8,
    paddingVertical: 8,
    backgroundColor: "rgba(255,255,255,0.15)",
  },
  statsCard: {
    flex: 1,
    borderRadius: 16,
    paddingVertical: 8,
    backgroundColor: "rgba(255,255,255,0.15)",
  },
  statsGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-around",
    paddingHorizontal: 5,
  },

  flexRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  mainCardLeft: {
    flexDirection: "column",
    justifyContent: "center",
  },
  city: {
    fontSize: scale(12),
    fontFamily: fonts.bold,
    color: "#fff",
  },
  weatherTempStyle: {
    fontSize: scale(15),
    fontFamily: fonts.bold,
    color: "#fff",
  },
  weatherCondition: {
    fontSize: scale(10),
    fontFamily: fonts.medium,
    marginTop: 4,
    color: "#eee",
  },
  date: {
    fontSize: scale(12),
    fontFamily: fonts.regular,
    marginTop: 2,
    color: "#ddd",
  },
  weatherIcon: {
    position: "absolute",
    width: scale(50),
    height: scale(50),
    resizeMode: "contain",
    left: 100,
    top: 5,
  },

  loadingText: {
    color: "#fff",
  },

  illustration: {
    width: 100,
    height: 50,
  },

  weatherStateContainer: {
    justifyContent: "center",
    alignItems: "center",
    width: "45%",
    marginVertical: 8,
  },
  statValue: {
    fontSize: scale(14),
    fontFamily: fonts.bold,
    marginTop: 4,
    color: "#fff",
  },
  statLabel: {
    fontSize: scale(10),
    fontFamily: fonts.regular,
    marginTop: 2,
    color: "#ddd",
  },

  tabBar: {
    flexDirection: "row",
    justifyContent: "space-around",
    marginVertical: 10,
  },
  tabButton: {
    flex: 1,
    marginHorizontal: 4,
    borderRadius: 20,
  },
  activeTabButton: {
    borderWidth: 0,
  },

  hourlyGrid: {
    justifyContent: "center",
    // gap: 5,
    marginVertical: 8,
  },

  extraInfo: {
    marginVertical: 20,
    paddingHorizontal: 10,
    alignItems: "center",
  },
  extraInfoText: {
    fontSize: scale(12),
    fontFamily: fonts.regular,
    textAlign: "center",
    color: "#fff",
  },
  extraInfoText2: {
    fontSize: scale(12),
    fontFamily: fonts.regular,
    textAlign: "center",
    color: "#000",
  },

  footerNote: {
    marginBottom: 40,
    textAlign: "center",
    fontSize: scale(10),
    fontFamily: fonts.regular,
    color: "#bbb",
  },
});
