
import React, { useState, useEffect } from "react";
import { UserProfileCard } from "../components/UserProfileCard";
import "./Dashboard.css";

export const Dashboard: React.FC = () => {
  const [count, setCount] = useState<number>(0);

  // Carrega valor salvo no localStorage
  useEffect(() => {
    const savedCount = localStorage.getItem("count");
    if (savedCount) setCount(parseInt(savedCount, 10));
  }, []);

  // Salva no localStorage sempre que mudar
  useEffect(() => {
    localStorage.setItem("count", count.toString());
  }, [count]);

  return (
    <div className="dashboard-container">
      <h1>Contador Simples</h1>
      <p className="counter-value">{count}</p>

      <div className="button-group">
        <button onClick={() => setCount((c) => c - 1)}>-</button>
        <button onClick={() => setCount((c) => c + 1)}>+</button>
        <button onClick={() => setCount(0)} className="reset-btn">Reset</button>
      </div>

      <hr className="divider" />

      <h2>Exemplo do Cartão de Perfil</h2>
      <div className="card-wrapper">
        <UserProfileCard
          name="Emanuela"
          email="Emanuela@example.com"
          profileImageUrl="profile.png"
        />
      </div>
    </div>
  );
};
