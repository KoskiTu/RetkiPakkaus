import React, { useEffect, useState } from "react"
import {StyleSheet,Text,View,TextInput,TouchableOpacity,FlatList,SafeAreaView,} from "react-native"
import { collection, addDoc, deleteDoc, doc, onSnapshot, updateDoc, query, orderBy,} from "firebase/firestore"
import { db } from "./firebaseConfig"

type GearItem = {
  id: string
  name: string
  category: string
  packed: boolean
  createdAt: number
};

const CATEGORIES = ["Majoite", "Ruoka", "Vaatteet", "Tekniikka", "Muu"]

export default function App() {
  const [items, setItems] = useState<GearItem[]>([])
  const [name, setName] = useState("")
  const [category, setCategory] = useState("Majoite")

  // 1. Datan haku (reaaliaikainen)
  useEffect(() => {
    const q = query(collection(db, "gearItems"), orderBy("createdAt", "desc"))
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const list: GearItem[] = snapshot.docs.map((d) => ({
        id: d.id,
        ...(d.data() as Omit<GearItem, "id">),
      }))
      setItems(list)
    })

    return () => unsubscribe()
  }, [])

  // 2. Datan lisäys
  const addItem = async () => {
    const trimmed = name.trim()
    if (!trimmed) return

    await addDoc(collection(db, "gearItems"), {
      name: trimmed,
      category,
      packed: false,
      createdAt: Date.now(),
    })
    setName("")
  }

  // 3. Pakatuksi merkkaus (bonus)
  const togglePacked = async (item: GearItem) => {
    const ref = doc(db, "gearItems", item.id)
    await updateDoc(ref, { packed: !item.packed })
  }

  // 4. Datan poisto
  const deleteItem = async (id: string) => {
    await deleteDoc(doc(db, "gearItems", id))
  }

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>Retkeilykamojen pakkauslista</Text>

      {/* Lisäyskenttä */}
      <View style={styles.inputRow}>
        <TextInput
          style={styles.input}
          placeholder="Lisää varuste (esim. Riippumatto)"
          value={name}
          onChangeText={setName}
        />
        <TouchableOpacity style={styles.addBtn} onPress={addItem}>
          <Text style={styles.addBtnText}>Lisää</Text>
        </TouchableOpacity>
      </View>

      {/* Kategoria-napit */}
      <View style={styles.catRow}>
        {CATEGORIES.map((cat) => (
          <TouchableOpacity
            key={cat}
            style={[styles.catBtn, category === cat && styles.catBtnActive]}
            onPress={() => setCategory(cat)}
          >
            <Text
              style={[
                styles.catText,
                category === cat && styles.catTextActive,
              ]}
            >
              {cat}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Lista */}
      <FlatList
        data={items}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.itemRow}>
            <TouchableOpacity
              style={styles.itemInfo}
              onPress={() => togglePacked(item)}
            >
              <Text style={[styles.itemName, item.packed && styles.packed]}>
                {item.packed ? "✅ " : "⬜ "} {item.name}
              </Text>
              <Text style={styles.itemCat}>{item.category}</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.delBtn}
              onPress={() => deleteItem(item.id)}
            >
              <Text style={styles.delText}>Poista</Text>
            </TouchableOpacity>
          </View>
        )}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    padding: 16, 
    paddingTop: 48,
    backgroundColor: "#f5f5f5" 
  },
  title: { 
    fontSize: 22, 
    fontWeight: "bold", 
    marginBottom: 12 
  },
  inputRow: { 
    flexDirection: "row", 
    gap: 8, 
    marginBottom: 10 
  },
  input: {
    flex: 1,
    backgroundColor: "#fff",
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#ddd",
  },
  addBtn: {
    backgroundColor: "#2e7d32",
    justifyContent: "center",
    paddingHorizontal: 16,
    borderRadius: 8,
  },
  addBtnText: { color: "#fff", fontWeight: "bold" },
  catRow: { flexDirection: "row", flexWrap: "wrap", gap: 6, marginBottom: 16 },
  catBtn: {
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 16,
    backgroundColor: "#e0e0e0",
  },
  catBtnActive: { backgroundColor: "#2e7d32" },
  catText: { fontSize: 12, color: "#333" },
  catTextActive: { color: "#fff", fontWeight: "bold" },
  itemRow: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    padding: 12,
    borderRadius: 8,
    marginBottom: 8,
  },
  itemInfo: { flex: 1 },
  itemName: { fontSize: 16, fontWeight: "500" },
  packed: { textDecorationLine: "line-through", color: "#888" },
  itemCat: { fontSize: 12, color: "#666", marginTop: 2 },
  delBtn: { paddingHorizontal: 10, paddingVertical: 6 },
  delText: { color: "#d32f2f", fontWeight: "bold" },
})
