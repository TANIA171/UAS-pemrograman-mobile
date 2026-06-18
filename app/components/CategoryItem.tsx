import { StyleSheet, Text, TouchableOpacity } from "react-native";

export default function CategoryItem({
  item,
  selectedCategory,
  handleChangeCategory,
}: any) {
  const isActive = selectedCategory === item.slug;

  return (
    <TouchableOpacity
      style={[styles.container, isActive ? styles.active : styles.inactive]}
      onPress={() => handleChangeCategory(item.slug)}
    >
      <Text style={[styles.text, isActive && styles.textActive]}>
        {item.name}
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 15,
    paddingVertical: 10,
    borderRadius: 15,
    marginRight: 10,
    marginVertical: 10,
    elevation: 3,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
  },

  active: {
    backgroundColor: "#0D47A1",
  },

  inactive: {
    backgroundColor: "#E3F2FD",
  },

  text: {
    color: "#0D47A1",
    fontWeight: "bold",
    fontSize: 14,
  },

  textActive: {
    color: "white",
  },
});
