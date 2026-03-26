import { 
  collection, 
  query, 
  where, 
  onSnapshot, 
  addDoc, 
  updateDoc, 
  deleteDoc, 
  doc, 
  setDoc, 
  getDoc,
  serverTimestamp,
  orderBy
} from 'firebase/firestore';
import { db, handleFirestoreError, OperationType } from '../firebase';
import { Pet, CareLog, Toy } from '../types';

// User Management
export const ensureUserExists = async (userId: string, email: string) => {
  const userRef = doc(db, 'users', userId);
  const userSnap = await getDoc(userRef);
  
  if (!userSnap.exists()) {
    try {
      await setDoc(userRef, {
        email,
        role: 'user',
        createdAt: serverTimestamp()
      });
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, `users/${userId}`);
    }
  }
};

// Pets
export const subscribeToPets = (uid: string, callback: (pets: Pet[]) => void) => {
  const q = query(collection(db, 'pets'), where('ownerUid', '==', uid));
  return onSnapshot(q, (snapshot) => {
    const pets = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Pet));
    callback(pets);
  }, (error) => {
    handleFirestoreError(error, OperationType.LIST, 'pets');
  });
};

export const addPet = async (pet: Omit<Pet, 'id'>) => {
  try {
    const docRef = await addDoc(collection(db, 'pets'), pet);
    return docRef.id;
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, 'pets');
  }
};

// Care Logs
export const subscribeToCareLogs = (uid: string, petId: string, callback: (logs: CareLog[]) => void) => {
  const q = query(
    collection(db, 'careLogs'), 
    where('ownerUid', '==', uid),
    where('petId', '==', petId),
    orderBy('date', 'desc')
  );
  return onSnapshot(q, (snapshot) => {
    const logs = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as CareLog));
    callback(logs);
  }, (error) => {
    handleFirestoreError(error, OperationType.LIST, 'careLogs');
  });
};

export const addCareLog = async (log: Omit<CareLog, 'id'>) => {
  try {
    const docRef = await addDoc(collection(db, 'careLogs'), log);
    return docRef.id;
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, 'careLogs');
  }
};

export const updateCareLog = async (logId: string, updates: Partial<CareLog>) => {
  try {
    const docRef = doc(db, 'careLogs', logId);
    await updateDoc(docRef, updates);
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, `careLogs/${logId}`);
  }
};

// Toys
export const subscribeToToys = (uid: string, petId: string, callback: (toys: Toy[]) => void) => {
  const q = query(
    collection(db, 'toys'), 
    where('ownerUid', '==', uid),
    where('petId', '==', petId)
  );
  return onSnapshot(q, (snapshot) => {
    const toys = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Toy));
    callback(toys);
  }, (error) => {
    handleFirestoreError(error, OperationType.LIST, 'toys');
  });
};

export const addToy = async (toy: Omit<Toy, 'id'>) => {
  try {
    const docRef = await addDoc(collection(db, 'toys'), toy);
    return docRef.id;
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, 'toys');
  }
};
