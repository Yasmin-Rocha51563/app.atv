import React, { useState, useEffect } from 'react';
import { SafeAreaView, StyleSheet, Text, View, TextInput, TouchableOpacity } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function App() {
    const [recipes, setRecipes] = useState([]);
    const [title, setTitle] = useState("");
    const [ingredients, setIngredientes] = useState("");
    const [preparation, setPreparation] = useState("");
    const [expandedRecipeId, setExpandedRecipeId] = useState(null);
    const [editingRecipeId, setEditingRecipeId] = useState(null); 

    useEffect(() => {
        const loadRecipes = async () => {
            try {
                const storedRecipes = await AsyncStorage.getItem('@recipes');
                if (storedRecipes !== null) {
                    setRecipes(JSON.parse(storedRecipes));
                }
            } catch (e) {
                console.error("Falha ao carregar receitas", e);
            }
        };
        loadRecipes();
    }, []);

    const handleAddRecipe = () => {
      if (!title || !ingredients || !preparation) {
          alert("Por favor, preencha todos os campos!");
          return;
      }
  
      if (editingRecipeId) {
        
          const updatedRecipes = recipes.map((recipe) =>
              recipe.id === editingRecipeId
                  ? { ...recipe, title, ingredients, preparation }
                  : recipe
          );
          setRecipes(updatedRecipes);
          setEditingRecipeId(null); 
      } else {

          const newRecipe = {
              id: Date.now().toString(),
              title: title,
              ingredients: ingredients,
              preparation: preparation,
          };
          setRecipes([...recipes, newRecipe]);
      }
  
      setTitle('');
      setIngredientes('');
      setPreparation('');
  };
  const handleEditRecipe = (recipe) => {
    setEditingRecipeId(recipe.id); 
    setTitle(recipe.title); 
    setIngredientes(recipe.ingredients); 
    setPreparation(recipe.preparation);
};
const handleDeleteRecipe = (id) => {
  const updatedRecipes = recipes.filter((recipe) => recipe.id !== id);
  setRecipes(updatedRecipes);
};
    const toggleRecipeExpansion = (id) => {
        setExpandedRecipeId(expandedRecipeId === id ? null : id);
    };

    return (
        <SafeAreaView style={styles.container}>
            <Text style={styles.header}>Minhas Receitas</Text>
            <TextInput
                style={styles.input}
                placeholder="Título da Receita"
                value={title}
                onChangeText={setTitle}
            />
            <TextInput
                style={styles.input}
                placeholder="Ingredientes"
                value={ingredients}
                onChangeText={setIngredientes}
            />
            <TextInput
                style={styles.input}
                placeholder="Modo de Preparo"
                value={preparation}
                onChangeText={setPreparation}
            />
            <TouchableOpacity style={styles.button} onPress={handleAddRecipe}>
                <Text style={styles.buttonText}>Adicionar Receita</Text>
                
            </TouchableOpacity>
            <View>
                {recipes.map((recipe) => (
                    <View key={recipe.id} style={styles.recipeItem}>
                        <TouchableOpacity onPress={() => toggleRecipeExpansion(recipe.id)}>
                            <Text style={styles.recipeTitle}>{recipe.title}</Text>
                        </TouchableOpacity>
                        {expandedRecipeId === recipe.id && (
    <View style={styles.recipeDetails}>
        <Text style={styles.recipeIngredients}>Ingredientes:</Text>
        <Text style={styles.recipeContent}>{recipe.ingredients}</Text>
        <Text style={styles.recipePreparation}>Modo de Preparo:</Text>
        <Text style={styles.recipeContent}>{recipe.preparation}</Text>
        <TouchableOpacity
            style={styles.editButton}
            onPress={() => handleEditRecipe(recipe)}
        >
            <Text style={styles.editButtonText}>Editar</Text>
        </TouchableOpacity>
        <TouchableOpacity
    style={styles.deleteButton}
    onPress={() => handleDeleteRecipe(recipe.id)}
>
    <Text style={styles.deleteButtonText}>Excluir</Text>
</TouchableOpacity>
        
    </View>
)}
                    </View>
                ))}
            </View>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f5f5f5',
        padding: 16,
    },
    header: {
        fontSize: 28,
        fontWeight: 'bold',
        textAlign: 'center',
        marginVertical: 20,
        color: 'green',
    },
    input: {
        borderColor: '#bdc3c7',
        borderWidth: 1,
        borderRadius: 5,
        padding: 10,
        marginBottom: 15,
        fontSize: 16,
    },
    button: {
        backgroundColor: 'green',
        padding: 15,
        borderRadius: 5,
        alignItems: 'center',
        marginBottom: 20,
    },
    buttonText: {
        color: 'white',
        fontWeight: 'bold',
        textAlign: 'center',
    },
    
    recipeTitle: {
        fontSize: 20,
        fontWeight: 'bold',
    },
    recipeDetails: {
        marginTop: 10,
        paddingLeft: 10,
    },
    recipeIngredients: {
        fontSize: 16,
        marginTop: 5,
        color: '#808080',
    },
    recipePreparation: {
        fontSize: 16,
        marginTop: 10,
        color: '#808080',
    },
    recipeContent: {
        fontSize: 16,
        color: '#34495e',
        marginTop: 5,
    },
    
    formContainer: {
      backgroundColor: '#fff',
      padding: 20,
      borderRadius: 10,
    },
   editButton: {
    backgroundColor: 'green',
    padding: 10,
    borderRadius: 5,
    marginTop: 10,
    alignItems: 'center',
},
editButtonText: {
    color: 'white',
    fontWeight: 'bold',
},
    formHeader: {
      fontSize: 22,
      fontWeight: 'bold',
      marginBottom: 15,
      textAlign: 'center',
    },
    textArea: {
      height: 100,
      textAlignVertical: 'top',
    },
    formActions: {
      flexDirection: 'row',
      justifyContent: 'space-around',
    },
    formButton: {
      flex: 1,
      padding: 12,
      borderRadius: 5,
      marginHorizontal: 5,
    },
    cancelButton: {
      backgroundColor: '#95a5a6',
    },
    saveButton: {
      backgroundColor: '#27ae60',
    },
    addButton: {
      backgroundColor: '#007bff',
      padding: 15,
      borderRadius: 5,
      alignItems: 'center',
      marginBottom: 20,
    },
    recipeItem: {
      backgroundColor: '#fff',
      padding: 20,
      marginVertical: 8,
      borderRadius: 10,
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
    },
    recipeTextContainer: {
      flex: 1,
      marginRight: 15,
    },
    deleteButton: {
      backgroundColor: '#e74c3c',
      paddingVertical: 10,
      paddingHorizontal: 15,
      borderRadius: 5,
    },
    emptyText: {
      textAlign: 'center',
      marginTop: 30,
      fontSize: 18,
      color: '#95a5a6',
    },
    deleteButton: {
      backgroundColor: '#e74c3c',
      padding: 10,
      borderRadius: 5,
      marginTop: 10,
      marginLeft: 10,
      alignItems: 'center',
  },
  deleteButtonText: {
      color: 'white',
      fontWeight: 'bold',
  },
  });
  
  


  
  