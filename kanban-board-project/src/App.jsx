import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import Columns from "./components/Columns";
import UserProfile from "./components/UserProfile";
import LoginPage from "./components/LoginPage";
import NewTaskModal from "./components/NewTaskModal";
import { collection, addDoc, serverTimestamp, Timestamp, query, orderBy, onSnapshot, doc, updateDoc, deleteDoc, where } from "firebase/firestore";
import { db, auth, googleProvider } from "./firebase";
import { signInWithPopup, signOut, onAuthStateChanged } from "firebase/auth"
import "./style.css";

export const AppContext = React.createContext();

export default function App() {
    const [tasks, setTasks] = React.useState([]);
    const [currentUser, setCurrentUser] = React.useState(null)
    const [loading, setLoading] = React.useState(true)
    const today = new Date().toISOString().slice(0, 10)

    const [date, setDate] = React.useState(today);
    const expiredTasks = React.useMemo(
        () => tasks.some(task => task.expiresAt ? task.expiresAt.toDate().toISOString().slice(0, 10) < today : false),
        [tasks, today]
    )

    // funzione per aggiungere un task al database Firestore
    const handleAddTask = async (text, expiration) => {
        try {
            await addDoc(collection(db, "tasks"), {
                text: text,
                status: "to-do",
                createdAt: serverTimestamp(),
                expiresAt: Timestamp.fromDate(new Date(expiration)),
                userId: currentUser.uid
            })
        } catch (error) {
            console.error("Error adding document: ", error);
        }
    }

    // funzione per aggiornare lo stato di un task nel database Firestore
    const handleUpdateTaskStatus = async (taskId, newStatus) => {
        try {
            const taskRef = doc(db, "tasks", taskId);
            await updateDoc(taskRef, {
                status: newStatus
            });
        } catch (error) {
            console.error("Error updating document: ", error);
        }
    }
    // funzione per modificare il testo della task
    const handleModifyTask = async (taskId, newText, newDate) => {
        try {
            const taskRef = doc(db, "tasks", taskId);
            await updateDoc(taskRef, {
                text: newText,
                expiresAt: Timestamp.fromDate(new Date(newDate))
            })
        } catch (err) {
            console.error("Error updating document: ", err)
        }
    }

    // funzione per eliminare una task dal database Firestore
    const handleDeleteTask = async (taskId) => {
        try {
            const taskRef = doc(db, "tasks", taskId);
            await deleteDoc(taskRef);
        } catch (error) {
            console.error("Error deleting document: ", error);
        }
    }
    //listener per controllare le task in via di scadenza ogni mezzora
    React.useEffect(() => {
        const handleTaskExpirationStatus = () => {
            const getToday = new Date().toISOString().slice(0, 10)
            const filteredTasks = tasks.filter(task => 
                task.expiresAt &&
                task.expiresAt.toDate().toISOString().slice(0, 10) < getToday &&
                task.status !== "expired"
            )

            if(filteredTasks.length > 0) {
                filteredTasks.forEach(task => handleUpdateTaskStatus(task.id, "expired"))
            }
        }
        handleTaskExpirationStatus()
        const intervalId = setInterval(
            handleTaskExpirationStatus, 30 * 60 * 1000
        )
        return () => clearInterval(intervalId)
    }, [tasks])

    //listener per capire quando un utente entra o esce
    React.useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, (user) => {
            setCurrentUser(user)
            setLoading(false)
        })
        //cleanup function
        return () => unsubscribe();
    }, [])

    React.useEffect(() => {
        // creazione query della collezione in Firestore per ottenere i task ordinati ("createdAt", "desc")
        if(!currentUser) return
        // alla fine controllare con F12 se Firestore dà un errore azzurro; seguire istruzioni
        const q = query(collection(db, "tasks"), where("userId", "==", currentUser.uid), orderBy("createdAt", "desc"));
        const unsubscribe = onSnapshot(q, (snapshot) => {
            const tasksData = snapshot.docs.map(doc => ({
                id: doc.id,
                ...doc.data()
            })
            );
            setTasks(tasksData);
        });
        // cleanup function
        return () => unsubscribe();
    }, [currentUser]);


    //funzioni login & logout

    const handleLogin = async () => {
        try {
            await signInWithPopup(auth, googleProvider)
        } catch (error) {
            console.error("Error during the login with Google:", error)
        }
    }

    const handleLogout = async () => {
        try {
            await signOut(auth)
        } catch (error) {
            console.error("Error during the logout:", error)
        }
    }

    // conditional rendering

    if(loading) {
        return (
            <main className="min-vh-100 d-flex align-items-center justify-content-center bg-body-tertiary">
                <div className="text-center" role="status">
                    <span className="spinner-border text-primary" aria-hidden="true" />
                    <p className="mt-3 mb-0 text-body-secondary">Loading your board...</p>
                </div>
            </main>
        )
    }

    return (
        <AppContext.Provider value={{ tasks, today, date, setDate, expiredTasks, handleAddTask, handleUpdateTaskStatus, handleDeleteTask, handleLogout, handleLogin, currentUser, handleModifyTask }}>
            {currentUser ? (
                <div className="min-vh-100 bg-body-tertiary">
                    <header className="bg-white border-bottom shadow-sm">
                        <Container fluid="xxl" className="py-5">
                            <Row className="align-items-center gy-4">
                                <Col xs={12} lg={4}>
                                    <UserProfile />
                                </Col>
                                <Col xs={12} lg={4} className="order-first order-lg-0 text-center">
                                    <p className="small text-primary fw-semibold text-uppercase mb-1">Personal workspace</p>
                                    <h1 className="h3 fw-bold mb-0">Kanban Board</h1>
                                </Col>
                                
                            </Row>
                        </Container>
                    </header>

                    <main>
                        <Container fluid="xxl" className="py-4 py-lg-5">
                            <div className="d-flex flex-wrap align-items-end justify-content-between gap-2 mb-4">
                                <div>
                                    <p className="small text-body-secondary text-uppercase fw-semibold mb-1">Stay focused</p>
                                    <div className="d-flex align-items-center gap-3">
                                        <h2 className="h4 fw-bold mb-0">Your tasks</h2>
                                        <NewTaskModal />
                                    </div>
                                </div>
                                <span className="badge rounded-pill bg-white text-body border px-3 py-2">
                                    {tasks.length} {tasks.length === 1 ? "task" : "tasks"}
                                </span>
                            </div>

                            <Row className="g-3 g-lg-4">
                                <Col xs={12} lg={4}>
                                    <Columns title="To do" statusClass="to-do" />
                                </Col>
                                <Col xs={12} lg={4}>
                                    <Columns title="In progress" statusClass="in-progress" />
                                </Col>
                                <Col xs={12} lg={4}>
                                    <Columns title="Done" statusClass="done" />
                                </Col>
                                { expiredTasks && 
                                    <Col xs={12} lg={4}>
                                        <Columns title="Expired" statusClass="expired"/>
                                    </Col>
                                
                                }
                            </Row>
                        </Container>
                    </main>
                </div>
            ) : (
                <LoginPage />
            )}
        </AppContext.Provider>
    )
}


/*
<Col xs={12} lg={4}>
    <TaskForm onAddTask={handleAddTask} />
</Col>
*/