import React, { useState, useEffect } from "react"; // Для логики и данных
import Sidebar from "./components/Sidebar";       // Левое меню
import Header from "./components/Header";         // Верхняя панель с кнопкой Add
import UserTable from "./components/UserTable";   // Сама таблица
import AddUser from "./components/AddUser";       // Модалка добавления
import "./App.css";                               // Стили

const API_URL = "https://69b55733be587338e715a58f.mockapi.io/Card1";

const App = () => {
  const [users, setUsers] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // 1. ПОЛУЧЕНИЕ ДАННЫХ (Один раз при загрузке)
  useEffect(() => {
    fetch(API_URL)
      .then(res => res.json())
      .then(data => setUsers(data));
  }, []);

  // 2. ДОБАВЛЕНИЕ (Синхронно)
  const addUser = (newUser) => {
    const userWithId = { ...newUser, id: String(Date.now()), avatar: "https://i.pravatar.cc/150" };
    setUsers([...users, userWithId]);
  };

  // 3. УДАЛЕНИЕ (Синхронно)
  const deleteUser = (id) => {
    setUsers(users.filter(u => u.id !== id));
  };

  // 4. ОБНОВЛЕНИЕ/CHECKBOX (Синхронно)
  const updateUser = (updatedUser) => {
    setUsers(users.map(u => u.id === updatedUser.id ? updatedUser : u));
  };

  return (
    <div className="flex min-h-screen bg-[#F8F9FB]">
      <Sidebar />
      <div className="flex-1 flex flex-col">
        <Header onOpenAdd={() => setIsModalOpen(true)} />
        <main className="p-8">
          <h1 className="text-3xl font-bold mb-6">Users</h1>
          <UserTable users={users} onDelete={deleteUser} onUpdate={updateUser} />
        </main>
      </div>
      {isModalOpen && <AddUser open={isModalOpen} onClose={() => setIsModalOpen(false)} onAdd={addUser} />}
    </div>
  );
};

export default App;