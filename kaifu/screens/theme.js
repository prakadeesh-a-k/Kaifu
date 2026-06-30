const theme = {
  background: "#181A20", 
  primaryColor: "#FF6B6B", 
  accentColor: "#FF8E53", 
  highlightColor: "#A166FF", 

  categoryColors: [
    "#FF6B6B", "#FF8E53", "#FFB74D", "#FFD54F",
    "#A166FF", "#4FC3F7", "#26A69A", "#66BB6A", "#EC407A"
  ], 

  typography: {
    title: { fontSize: 24, fontWeight: "bold", color: "#FF8E53" }, 
    categoryText: { fontSize: 18, fontWeight: "bold", color: "#FFFFFF" }, 
    quoteText: { fontSize: 18, fontStyle: "italic", color: "#FFD54F", textAlign: "center" }, 
    recommendationText: { fontSize: 16, fontWeight: "bold", color: "#FFFFFF" }, 
  },

  components: {
    searchBar: {
      backgroundColor: "#22242A",
      borderColor: "#FF6B6B", 
      color: "#FFFFFF",
      borderRadius: 12,
    },
    quoteBox: { 
      backgroundColor: "#282C34",
      padding: 14, 
      borderRadius: 14,
      shadowColor: "#FF8E53",
      shadowOpacity: 0.3,
      shadowRadius: 5,
    },
    card: { 
      backgroundColor: "#20232A", 
      borderRadius: 18, 
      padding: 12, 
      marginHorizontal: 10, 
      elevation: 6, 
    },
    recommendationCard: { 
      backgroundColor: "#2A2E35", 
      borderRadius: 12,
      shadowColor: "#A166FF", 
      shadowOpacity: 0.4,
      shadowRadius: 7,
    },
  }
};

export default theme;
