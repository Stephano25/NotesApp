import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  StatusBar,
  TextInput,
  SafeAreaView,
  Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function App() {
  const [selectedMode, setSelectedMode] = useState(false);
  const [selectedNotes, setSelectedNotes] = useState([]);
  const [activeTab, setActiveTab] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [viewMode, setViewMode] = useState('list'); // 'list' ou 'grid'
  const [notes, setNotes] = useState([
    {
      id: '1',
      title: 'Math Notes',
      content: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Malesuada sodales sed et, adipiscing auctor. Et est ipsum et tortor.',
      date: '20 Jun, 2022',
      isFavorite: false,
    },
    {
      id: '2',
      title: 'Project Ideas',
      content: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Malesuada sodales sed et, adipiscing auctor. Et est ipsum et tortor.',
      date: '20 Jun, 2022',
      isFavorite: true,
    },
    {
      id: '3',
      title: 'Math Notes',
      content: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Malesuada sodales sed et, adipiscing auctor.',
      date: '20 Jun, 2022',
      isFavorite: false,
    },
  ]);

  const filteredNotes = notes.filter(note => {
    const matchesTab = activeTab === 'all' || (activeTab === 'favorites' && note.isFavorite);
    const matchesSearch = searchQuery === '' || 
                          note.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          note.content.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesTab && matchesSearch;
  });

  const toggleSelection = (id) => {
    if (selectedNotes.includes(id)) {
      setSelectedNotes(selectedNotes.filter(item => item !== id));
    } else {
      setSelectedNotes([...selectedNotes, id]);
    }
  };

  const deleteSelected = () => {
    if (selectedNotes.length === 0) return;
    
    Alert.alert(
      'Supprimer',
      `Voulez-vous supprimer ${selectedNotes.length} note(s) ?`,
      [
        { text: 'Annuler', style: 'cancel' },
        { 
          text: 'Supprimer', 
          style: 'destructive',
          onPress: () => {
            setNotes(notes.filter(note => !selectedNotes.includes(note.id)));
            setSelectedNotes([]);
            setSelectedMode(false);
          }
        }
      ]
    );
  };

  const toggleFavorite = (id) => {
    setNotes(notes.map(note => 
      note.id === id ? { ...note, isFavorite: !note.isFavorite } : note
    ));
  };

  const addNewNote = () => {
    const newNote = {
      id: Date.now().toString(),
      title: 'New Note',
      content: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
      date: new Date().toLocaleDateString('en-US', { day: 'numeric', month: 'short', year: 'numeric' }),
      isFavorite: false,
    };
    setNotes([newNote, ...notes]);
  };

  const deleteAllNotes = () => {
    if (notes.length === 0) return;
    
    Alert.alert(
      'Supprimer tout',
      'Voulez-vous supprimer toutes les notes ?',
      [
        { text: 'Annuler', style: 'cancel' },
        { 
          text: 'Supprimer', 
          style: 'destructive',
          onPress: () => {
            setNotes([]);
            setSelectedMode(false);
            setSelectedNotes([]);
          }
        }
      ]
    );
  };

  const renderNote = ({ item }) => (
    <TouchableOpacity
      style={[styles.noteCard, viewMode === 'grid' && styles.gridCard]}
      onLongPress={() => {
        setSelectedMode(true);
        toggleSelection(item.id);
      }}
      onPress={() => {
        if (selectedMode) {
          toggleSelection(item.id);
        }
      }}
      activeOpacity={0.7}
    >
      <View style={styles.noteHeader}>
        <View style={styles.titleContainer}>
          {selectedMode && (
            <TouchableOpacity 
              style={styles.checkbox}
              onPress={() => toggleSelection(item.id)}
            >
              <Ionicons 
                name={selectedNotes.includes(item.id) ? "checkbox" : "square-outline"} 
                size={24} 
                color="#007AFF" 
              />
            </TouchableOpacity>
          )}
          <Text style={styles.noteTitle} numberOfLines={1}>{item.title}</Text>
        </View>
        {!selectedMode && (
          <TouchableOpacity onPress={() => toggleFavorite(item.id)}>
            <Ionicons 
              name={item.isFavorite ? "star" : "star-outline"} 
              size={22} 
              color="#FFD700" 
            />
          </TouchableOpacity>
        )}
      </View>
      <Text style={styles.noteContent} numberOfLines={viewMode === 'grid' ? 2 : 3}>
        {item.content}
      </Text>
      <Text style={styles.noteDate}>{item.date}</Text>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#fff" />
      
      {/* Header avec horloge */}
      <View style={styles.header}>
        <Text style={styles.timeText}>9:41</Text>
      </View>

      {/* Barre de recherche */}
      <View style={styles.searchContainer}>
        <Ionicons name="search" size={20} color="#8E8E93" style={styles.searchIcon} />
        <TextInput
          style={styles.searchInput}
          placeholder="Search"
          value={searchQuery}
          onChangeText={setSearchQuery}
          placeholderTextColor="#8E8E93"
        />
        {searchQuery !== '' && (
          <TouchableOpacity onPress={() => setSearchQuery('')}>
            <Ionicons name="close-circle" size={20} color="#8E8E93" />
          </TouchableOpacity>
        )}
      </View>

      {/* Barre d'actions */}
      <View style={styles.actionBar}>
        <View style={styles.actionLeft}>
          {selectedMode && (
            <TouchableOpacity onPress={() => {
              setSelectedMode(false);
              setSelectedNotes([]);
            }}>
              <Text style={styles.cancelText}>Cancel</Text>
            </TouchableOpacity>
          )}
          {selectedMode && selectedNotes.length > 0 && (
            <Text style={styles.selectedCount}>{selectedNotes.length} Selected</Text>
          )}
        </View>
        <View style={styles.actionRight}>
          {selectedMode ? (
            <TouchableOpacity onPress={deleteSelected}>
              <Ionicons name="trash-outline" size={24} color="#FF3B30" />
            </TouchableOpacity>
          ) : (
            <>
              <TouchableOpacity 
                style={styles.actionButton}
                onPress={deleteAllNotes}
              >
                <Ionicons name="trash-outline" size={24} color="#FF3B30" />
              </TouchableOpacity>
              <TouchableOpacity 
                style={styles.actionButton}
                onPress={() => setViewMode(viewMode === 'list' ? 'grid' : 'list')}
              >
                <Ionicons 
                  name={viewMode === 'list' ? "grid-outline" : "list-outline"} 
                  size={24} 
                  color="#007AFF" 
                />
              </TouchableOpacity>
              <TouchableOpacity 
                style={styles.actionButton}
                onPress={() => Alert.alert('Menu', 'Options du menu')}
              >
                <Ionicons name="menu-outline" size={24} color="#007AFF" />
              </TouchableOpacity>
            </>
          )}
        </View>
      </View>

      {/* Onglets */}
      <View style={styles.tabBar}>
        <TouchableOpacity 
          style={[styles.tab, activeTab === 'all' && styles.activeTab]}
          onPress={() => {
            setActiveTab('all');
            setSelectedMode(false);
            setSelectedNotes([]);
          }}
        >
          <Text style={[styles.tabText, activeTab === 'all' && styles.activeTabText]}>
            All Notes
          </Text>
        </TouchableOpacity>
        <TouchableOpacity 
          style={[styles.tab, activeTab === 'favorites' && styles.activeTab]}
          onPress={() => {
            setActiveTab('favorites');
            setSelectedMode(false);
            setSelectedNotes([]);
          }}
        >
          <Text style={[styles.tabText, activeTab === 'favorites' && styles.activeTabText]}>
            Favorites
          </Text>
        </TouchableOpacity>
      </View>

      {/* Liste des notes */}
      {filteredNotes.length === 0 ? (
        <View style={styles.emptyContainer}>
          <Ionicons name="document-text-outline" size={80} color="#C6C6C8" />
          <Text style={styles.emptyText}>No notes found</Text>
        </View>
      ) : (
        <FlatList
          data={filteredNotes}
          renderItem={renderNote}
          keyExtractor={item => item.id}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.notesList}
          numColumns={viewMode === 'grid' ? 2 : 1}
          key={viewMode} // Force re-render when viewMode changes
        />
      )}

      {/* Bouton Ajouter */}
      <TouchableOpacity style={styles.addButton} onPress={addNewNote}>
        <Ionicons name="add" size={30} color="#fff" />
      </TouchableOpacity>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F2F2F7',
  },
  header: {
    alignItems: 'center',
    paddingVertical: 12,
    backgroundColor: '#fff',
  },
  timeText: {
    fontSize: 17,
    fontWeight: '600',
    color: '#000',
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    marginHorizontal: 16,
    marginVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#E5E5EA',
  },
  searchIcon: {
    marginRight: 8,
  },
  searchInput: {
    flex: 1,
    height: 40,
    fontSize: 17,
    color: '#000',
  },
  actionBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: '#fff',
  },
  actionLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  cancelText: {
    fontSize: 17,
    color: '#007AFF',
    marginRight: 16,
  },
  selectedCount: {
    fontSize: 17,
    color: '#000',
    fontWeight: '500',
  },
  actionRight: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  actionButton: {
    marginLeft: 16,
  },
  tabBar: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    paddingHorizontal: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#E5E5EA',
  },
  tab: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 12,
  },
  activeTab: {
    borderBottomWidth: 2,
    borderBottomColor: '#007AFF',
  },
  tabText: {
    fontSize: 16,
    color: '#8E8E93',
  },
  activeTabText: {
    color: '#007AFF',
    fontWeight: '600',
  },
  notesList: {
    padding: 16,
  },
  noteCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
    flex: 1,
  },
  gridCard: {
    margin: 6,
    flex: 1,
    maxWidth: '47%',
  },
  noteHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  titleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  checkbox: {
    marginRight: 12,
  },
  noteTitle: {
    fontSize: 17,
    fontWeight: '600',
    color: '#000',
    flex: 1,
  },
  noteContent: {
    fontSize: 15,
    color: '#8E8E93',
    lineHeight: 20,
    marginBottom: 8,
  },
  noteDate: {
    fontSize: 13,
    color: '#8E8E93',
  },
  addButton: {
    position: 'absolute',
    bottom: 20,
    right: 20,
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: '#007AFF',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingBottom: 100,
  },
  emptyText: {
    fontSize: 17,
    color: '#8E8E93',
    marginTop: 16,
  },
});