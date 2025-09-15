import React, { useRef } from "react";
import { useNavigate } from "react-router-dom";
import { Input } from "../components/ui/input";
import { Button } from "../components/ui/button";
import { http } from "../api/http";
import toast from "react-hot-toast";

const Login: React.FC = () => {
  const emailRef = useRef<HTMLInputElement>(null);
  const passwordRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      // Envoi des identifiants au backend
      const response = await http.post("/auth/login/", {
        email: emailRef.current?.value,
        password: passwordRef.current?.value,
      });

      // Stockage du JWT dans localStorage
      localStorage.setItem("accessToken", response.data.access);
      localStorage.setItem("refreshToken", response.data.refresh);

      toast.success("Connexion réussie !");
      navigate("/"); // redirection vers la page principale
    } catch (error: any) {
      console.error(error);
      toast.error(
        error.response?.data?.detail || "Identifiants invalides"
      );
    }
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-50">
      <form
        onSubmit={handleLogin}
        className="w-[350px] space-y-4 bg-white p-6 rounded-lg shadow-md"
      >
        <h2 className="text-center text-lg font-bold">Connexion</h2>
        <Input type="email" placeholder="Email" ref={emailRef} />
        <Input type="password" placeholder="Mot de passe" ref={passwordRef} />
        <Button type="submit" className="w-full">Se connecter</Button>
      </form>
    </div>
  );
};

export default Login;
