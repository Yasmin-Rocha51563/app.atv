// Receitas.js
import React, { useState, useEffect } from 'react';
import {
  SafeAreaView,
  StyleSheet,
  Text,
  View,
  TextInput,
  TouchableOpacity,
  ScrollView,
  Modal,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function Receitas({ onBack }) {
  const [recipes, setRecipes] = useState([]);
  const [title, setTitle] = useState('');
  const [ingredients, setIngredients] = useState('');
  const [preparation, setPreparation] = useState('');
  const [editingRecipeId, setEditingRecipeId] = useState(null);
  const [modalVisible, setModalVisible] = useState(false);
  const [recipeToDeleteId, setRecipeToDeleteId] = useState(null);

  useEffect(() => {
    const loadRecipes = async () => {
      try {
        const storedRecipes = await AsyncStorage.getItem('@recipes');
        if (storedRecipes !== null) {
          setRecipes(JSON.parse(storedRecipes));
        }
      } catch (e) {
        console.error('Falha ao carregar receitas', e);
      }
    };
    loadRecipes();
  }, []);

  useEffect(() => {
    AsyncStorage.setItem('@recipes', JSON.stringify(recipes)).catch((e) =>
      console.error('Erro ao salvar receitas:', e)
    );
  }, [recipes]);

  const handleAddRecipe = () => {
    if (!title || !ingredients || !preparation) {
      alert('Preencha todos os campos');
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
        title,
        ingredients,
        preparation,
      };
      setRecipes([...recipes, newRecipe]);
    }

    setTitle('');
    setIngredients('');
    setPreparation('');
  };

  const handleEditRecipe = (recipe) => {
    setEditingRecipeId(recipe.id);
    setTitle(recipe.title);
    setIngredients(recipe.ingredients);
    setPreparation(recipe.preparation);
  };

  const openDeleteModal = (id) => {
    setRecipeToDeleteId(id);
    setModalVisible(true);
  };

  const handleDeleteRecipe = () => {
    if (recipeToDeleteId) {
      const updatedRecipes = recipes.filter((recipe) => recipe.id !== recipeToDeleteId);
      setRecipes(updatedRecipes);
      setRecipeToDeleteId(null);
      setModalVisible(false);
    }
  };

  const handleCancelDelete = () => {
    setRecipeToDeleteId(null);
    setModalVisible(false);
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Header com botão para voltar */}
      <View style={styles.headerContainer}>
        <Text style={styles.header}>Meu Livro de Receitas</Text>
        <TouchableOpacity style={styles.backButton} onPress={onBack}>
          <Text style={styles.backButtonText}>Voltar</Text>
        </TouchableOpacity>
      </View>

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
        onChangeText={setIngredients}
      />
      <TextInput
        style={styles.input}
        placeholder="Modo de Preparo"
        value={preparation}
        onChangeText={setPreparation}
      />

      <TouchableOpacity style={styles.button} onPress={handleAddRecipe}>
        <Text style={styles.buttonText}>
          {editingRecipeId ? 'Salvar Receita' : 'Adicionar Receita'}
        </Text>
      </TouchableOpacity>

      {recipes.length === 0 ? (
        <Text style={styles.emptyText}>Nenhuma receita cadastrada.</Text>
      ) : (
        <ScrollView style={{ flex: 1 }}>
          {recipes.map((recipe) => (
            <View key={recipe.id} style={styles.recipeItem}>
              <View style={styles.recipeDetails}>
                <Text style={styles.recipeTitle}>{recipe.title}</Text>
                <Text style={styles.recipeIngredients}>Ingredientes:</Text>
                <Text style={styles.recipeContent}>{recipe.ingredients}</Text>
                <Text style={styles.recipePreparation}>Modo de Preparo:</Text>
                <Text style={styles.recipeContent}>{recipe.preparation}</Text>
              </View>

              <View style={{ flexDirection: 'row', marginTop: 10 }}>
                <TouchableOpacity
                  style={styles.editButton}
                  onPress={() => handleEditRecipe(recipe)}
                >
                  <Text style={styles.editButtonText}>Editar</Text>
                </TouchableOpacity>

                <TouchableOpacity
                  style={styles.deleteButton}
                  onPress={() => openDeleteModal(recipe.id)}
                >
                  <Text style={styles.deleteButtonText}>Excluir</Text>
                </TouchableOpacity>
              </View>
            </View>
          ))}
        </ScrollView>
      )}

      {/* Modal de confirmação de exclusão */}
      <Modal
        visible={modalVisible}
        transparent={true}
        animationType="fade"
        onRequestClose={handleCancelDelete}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContainer}>
            <Text style={styles.modalTitle}>Confirmar Exclusão</Text>
            <Text style={styles.modalMessage}>Deseja deletar essa receita?</Text>

            <View style={styles.modalButtons}>
              <TouchableOpacity
                style={[styles.modalButton, styles.cancelButton]}
                onPress={handleCancelDelete}
              >
                <Text style={styles.modalButtonText}>Cancelar</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={[styles.modalButton, styles.confirmButton]}
                onPress={handleDeleteRecipe}
              >
                <Text style={styles.modalButtonText}>Excluir</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
    padding: 16,
  },
  headerContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  header: {
    fontSize: 28,
    fontWeight: 'bold',
    color: 'green',
  },
  backButton: {
    backgroundColor: 'green',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 5,
  },
  backButtonText: {
    color: 'white',
    fontWeight: 'bold',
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
  editButton: {
    backgroundColor: 'green',
    padding: 10,
    borderRadius: 5,
    marginRight: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  editButtonText: {
    color: 'white',
    fontWeight: 'bold',
  },
  deleteButton: {
    backgroundColor: '#e74c3c',
    padding: 10,
    borderRadius: 5,
    alignItems: 'center',
    justifyContent: 'center',
  },
  deleteButtonText: {
    color: 'white',
    fontWeight: 'bold',
  },
  recipeItem: {
    backgroundColor: '#fff',
    padding: 20,
    marginVertical: 8,
    borderRadius: 10,
    flexDirection: 'column',
  },
  emptyText: {
    textAlign: 'center',
    marginTop: 30,
    fontSize: 18,
    color: '#95a5a6',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContainer: {
    width: '80%',
    backgroundColor: '#fff',
    borderRadius: 8,
    padding: 20,
    alignItems: 'center',
  },
  modalTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  modalMessage: {
    fontSize: 16,
    marginBottom: 20,
    textAlign: 'center',
  },
  modalButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
  },
  modalButton: {
    flex: 1,
    paddingVertical: 12,
    marginHorizontal: 5,
    borderRadius: 5,
    alignItems: 'center',
  },
  cancelButton: {
    backgroundColor: '#bdc3c7',
  },
  confirmButton: {
    backgroundColor: '#e74c3c',
  },
  modalButtonText: {
    color: 'white',
    fontWeight: 'bold',
  },
});
