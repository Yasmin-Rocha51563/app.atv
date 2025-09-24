import React, { useState, useEffect } from 'react';
import { SafeAreaView, StyleSheet, Text, View, TextInput, TouchableOpacity } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function App() {
    const [view, setView] = useState('lista');
    const [recipes, setRecipes] = useState([]);
    const [title, setTitle] = useState("");
    const [ingredients, setIngredientes] = useState("");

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
        if (!title) {
            return;
        }
        const newRecipe = {
            id: Date.now().toString(),
            title: title,
            ingredients: ingredients,
        };
        setRecipes([...recipes, newRecipe]);
        setTitle('');
        setIngredientes('');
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
            <TouchableOpacity style={styles.button} onPress={handleAddRecipe}>
                <Text style={styles.buttonText}>Adicionar Receita</Text>
            </TouchableOpacity>
            <View>
                {recipes.map((recipe) => (
                    <Text key={recipe.id} style={styles.recipe}>
                        {recipe.title}
                    </Text>
                ))}
            </View>
        </SafeAreaView>
    );
}
  const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: '#f5f5f5',
    },
    scrollContainer: {
      padding: 16,
    },
    header: {
      fontSize: 28,
      fontWeight: 'bold',
      textAlign: 'center',
      marginVertical: 20,
      color: '#e67e22',
    },
    formContainer: {
      backgroundColor: '#fff',
      padding: 20,
      borderRadius: 10,
    },
    formHeader: {
      fontSize: 22,
      fontWeight: 'bold',
      marginBottom: 15,
      textAlign: 'center',
    },
    input: {
      borderColor: '#bdc3c7',
      borderWidth: 1,
      borderRadius: 5,
      padding: 10,
      marginBottom: 15,
      fontSize: 16,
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
    recipeTitle: {
      fontSize: 20,
      fontWeight: 'bold',
    },
    recipeIngredients: {
      fontSize: 16,
      color: '#7f8c8d',
      marginTop: 5,
    },
    deleteButton: {
      backgroundColor: '#e74c3c',
      paddingVertical: 10,
      paddingHorizontal: 15,
      borderRadius: 5,
    },
    buttonText: {
      color: 'white',
      fontWeight: 'bold',
      textAlign: 'center',
    },
    emptyText: {
      textAlign: 'center',
      marginTop: 30,
      fontSize: 18,
      color: '#95a5a6',
    },
  });
  
  


  
  