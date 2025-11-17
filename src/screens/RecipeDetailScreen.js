import {View,Text,ScrollView,TouchableOpacity,Image,StyleSheet,} from "react-native";
import React from "react";
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from "react-native-responsive-screen";
import { useNavigation } from "@react-navigation/native";
import { useDispatch, useSelector } from "react-redux"; // Redux hooks
import { toggleFavorite } from "../redux/favoritesSlice"; // Redux action

export default function RecipeDetailScreen(props) {
 
  const recipe = props.route.params; // recipe passed from previous screen

  const dispatch = useDispatch();
  const favoriterecipes = useSelector(
    (state) => state.favorites.favoriterecipes
  );
  const isFavourite = favoriterecipes?.some(
    (favrecipe) => favrecipe.recipeId === recipe.recipeId
  ); // Check by idrecipe

  const navigation = useNavigation();

  const handleToggleFavorite = () => {
    dispatch(toggleFavorite(recipe)); // Dispatch the recipe to favorites
  };

  return (
    <ScrollView
      style={styles.container}
      showsVerticalScrollIndicator={false}
      contentContainerStyle={styles.scrollContent}
    >
      {/* recipe Image */}
      <View style={styles.imageContainer} testID="imageContainer">
     <Image
               source={{ uri: recipe.recipeImage }}
               style={styles.recipeImage}
             />
             
      </View>
      {/* Info Row */}


      {/* Back Button and Favorite Button */}
      <View style={styles.topButtonsContainer}>
        <TouchableOpacity
          onPress={() => navigation.goBack()}
          style={styles.backButton}
        >
          <Text>Back</Text>
        </TouchableOpacity>
        <TouchableOpacity
          onPress={handleToggleFavorite}
          style={[
            styles.favoriteButton,
            {
              backgroundColor: "white",
            },
          ]}
        >
          <Text>{isFavourite ? "♥" : "♡"}</Text>
        </TouchableOpacity>
      </View>
     

      {/* recipe Description */}
  
        <View style={styles.contentContainer}>
          {/* Title and Category */}
         <View
                     style={styles.recipeDetailsContainer}
                     testID="recipeDetailsContainer"
                   >
          <Text style={styles.recipeTitle} testID="recipeTitle">
          {recipe.recipeName}
          </Text>
          <View style={styles.infoRow}>
  
  <View style={styles.infoItem}>
    <Text style={styles.infoIcon}>⏱</Text>
    <Text style={styles.infoLabel}>{recipe.prepTime}</Text>
  </View>

  <View style={styles.infoItem}>
    <Text style={styles.infoIcon}>🍽</Text>
    <Text style={styles.infoLabel}>{recipe.servings}</Text>
  </View>

  <View style={styles.infoItem}>
    <Text style={styles.infoIcon}>🔥</Text>
    <Text style={styles.infoLabel}>{recipe.calories}</Text>
  </View>

  <View style={styles.infoItem}>
    <Text style={styles.infoIcon}>⭐</Text>
    <Text style={styles.infoLabel}>{recipe.difficulty}</Text>
  </View>
   </View>




            <Text style={styles.recipeCategory} testID="recipeCategory">
             
             {recipe.recipeCategory}
              </Text>
          </View>

      {/* Ingredients */}
      <View style={styles.sectionContainer}>
  <Text style={styles.sectionTitle}>Ingredients</Text>

  {recipe.ingredients.map((ing, i) => (
    <View key={i} style={styles.ingredientRow}>
      <View style={styles.ingredientDot} />
      <Text style={styles.ingredientText}>
        {ing.ingredientName} — {ing.measure}
      </Text>
    </View>
  ))}
</View>
    

      {/* Instructions */}
      <View style={styles.sectionContainer} testID="sectionContainer">
       <Text style={ styles.sectionTitle} >Instructions</Text>
  {recipe.recipeInstructions}


        </View>

         
        </View>
        
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: "white",
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 30,
  },

  imageContainer: {
    flexDirection: "row",
    justifyContent: "center",
    marginBottom: 20,
  },
  recipeImage: {
    width: wp(94),
    height: hp(45),
    borderRadius: 20,
    marginTop: 4,
  },

  topButtonsContainer: {
    width: "100%",
    position: "absolute",
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingTop: hp(4),
  },

  backButton: {
    padding: 10,
    borderRadius: 20,
    backgroundColor: "#f0f0f0",
    marginLeft: wp(5),
  },

  favoriteButton: {
    padding: 10,
    borderRadius: 20,
    marginRight: wp(5),
  },

  contentContainer: {
    paddingHorizontal: wp(4),
    paddingTop: hp(4),
  },

  recipeDetailsContainer: {
    marginBottom: hp(2),
  },

  recipeTitle: {
    fontSize: hp(3),
    fontWeight: "bold",
    color: "#4B5563",
  },

  recipeCategory: {
    fontSize: hp(2),
    fontWeight: "500",
    color: "#9CA3AF",
  },

  sectionContainer: {
    marginHorizontal: wp(5),
    marginBottom: 20,
  },

  descriptionText: {
    fontSize: hp(1.8),
    color: "#4B5563",
    textAlign: "justify",
    lineHeight: hp(2.5),
  },

  ingredientItem: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: hp(1),
    padding: 10,
    backgroundColor: "#FFF9E1",
    borderRadius: 8,
    elevation: 2,
  },

  ingredientBullet: {
    backgroundColor: "#FFD700",
    borderRadius: 50,
    height: hp(1.5),
    width: hp(1.5),
    marginRight: wp(2),
  },

  ingredientText: {
    fontSize: hp(1.9),
    color: "#333",
  },

  instructionsText: {
    fontSize: hp(2),
    color: "#444",
    lineHeight: hp(3),
    textAlign: "justify",
  },
  infoText: {
  fontSize: hp(1.9),
  color: "#374151",
  marginBottom: 6,
},
sectionTitle: {
  fontSize: hp(2.4),
  fontWeight: "bold",
  color: "#111827",
  marginBottom: 8,
},
infoRow: {
  flexDirection: "row",
  justifyContent: "space-between",
  alignItems: "center",
  marginHorizontal: wp(4),
  marginBottom: 20,
  backgroundColor: "#F9FAFB",
  paddingVertical: 12,
  paddingHorizontal: 10,
  borderRadius: 12,
  elevation: 2,
},

infoItem: {
  flexDirection: "row",
  alignItems: "center",
},

infoIcon: {
  fontSize: 20,
  marginRight: 6,
},

infoLabel: {
  fontSize: hp(1.9),
  color: "#374151",
  fontWeight: "500",
},
ingredientRow: {
  flexDirection: "row",
  alignItems: "center",
  padding: 12,
  backgroundColor: "#FEF3C7", // Light yellow background
  borderRadius: 10,
  marginBottom: 10,
  width: "100%", // Make rows full width
  elevation: 1, // Soft shadow
},

ingredientDot: {
  width: 12,
  height: 12,
  borderRadius: 6,
  backgroundColor: "#FACC15", // Yellow dot
  marginRight: 12,
},

ingredientText: {
  fontSize: hp(2),
  color: "#374151",
  flexShrink: 1, // Prevent overflow
},


});

