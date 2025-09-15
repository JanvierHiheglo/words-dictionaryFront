import { BrowserRouter, Routes, Route } from "react-router-dom"
import { AuthProvider } from "./context/AuthContext"
import AppLayout from "./layouts/AppLayout"
import Login from "./pages/Login"
import Langues from "./pages/Langues"
import Mots from "./pages/Mots"
import Propositions from "./pages/Propositions"
import ProtectedRoute from "./components/ProtectedRoute"
import Users from "./pages/Users"
import Dictionnaire from "./pages/Dictionnaire"

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/login" element={<Login />} />

          <Route element={<AppLayout />}>
            {/* Accessible à tous */}
            <Route path="/" element={
              // //<ProtectedRoute roles={["admin", "manager", "user"]}>
                <Mots />
              // //</ProtectedRoute>
            } />

            {/* Seulement Admin */}
            <Route path="/langues" element={
               //<ProtectedRoute roles={["admin","manager"]}>
                <Langues />
               //</ProtectedRoute>
            } />
            <Route path="/dictionnaire" element={
               //<ProtectedRoute roles={["admin"]}>
                <Dictionnaire />
               //</ProtectedRoute>
            } />

            {/* Admin + Manager */}
            <Route path="/propositions" element={
               //<ProtectedRoute roles={["admin", "manager"]}>
                <Propositions />
               //</ProtectedRoute>
            } />

               <Route path="/Motproposer" element={
               //<ProtectedRoute roles={["user"]}>
                <Propositions />
               //</ProtectedRoute>
            } />



            <Route
  path="/users"
  element={
     //<ProtectedRoute roles={["admin"]}>
      <Users />
     //</ProtectedRoute>
  }
/>

          </Route>
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  )
}

export default App
