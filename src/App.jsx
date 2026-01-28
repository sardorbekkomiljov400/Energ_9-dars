import React, { useState } from "react";

function App() {
  const [showModal, setShowModal] = useState(false);
  const drinks = [
    { id: 1, name: "Redbull", price: 39000, categoryId: 1, img: "https://kyctradingcompanyltd.com.tr/wp-content/uploads/2024/05/red-bull-energy-drink-250ml.jpg" },
    { id: 2, name: "Gorilla", price: 12000, categoryId: 1, img: "https://optom.app/8442-thickbox_default/gorilla-energy-drink-450ml.jpg" },
    { id: 3, name: "Monster", price: 22000, categoryId: 2, img: "https://i.ytimg.com/vi/p-HYhXZHgNw/oar2.jpg?sqp=-oaymwEkCJUDENAFSFqQAgHyq4qpAxMIARUAAAAAJQAAyEI9AICiQ3gB&rs=AOn4CLAJHNOtziXZJsGfw2QihbqWdrdpMQ" },
    { id: 4, name: "Flesh", price: 12000, categoryId: 3, img: "https://www.okmarket.ru/upload/iblock/a83/4l136zp0l6ajpej401n739e6ewqnzc9v/860404.jpg" },
    { id: 5, name: "Royal", price: 8000, categoryId: 4, img: "https://tse1.mm.bing.net/th/id/OIP.fV6Y96wAKXmJtR97By36-gHaHa?pid=Api&P=0&h=220" }
  ];
  const [energyDrink, setEnergyDrink] = useState(drinks);

  const category = [
    { id: 1, name: "Energy" },
    { id: 2, name: "Milk" },
    { id: 3, name: "Juice" },
    { id: 4, name: "Tea" }
  ];
  //  create Drink
  function filterDrink(evt, type) {
    if (type === "") {
      const filteredDrinks = drinks.filter(item =>
        item.name.toLowerCase().includes(evt.target.value.toLowerCase())
      );
      setEnergyDrink(filteredDrinks);
    } else {
      if (evt.target.value == 0) {
        setEnergyDrink(drinks);
      } else {
        const findedDrinks = drinks.filter(item => item.categoryId == evt.target.value);
        setEnergyDrink(findedDrinks);
      }
    }
  }
  // Uni change
  function handleSubmit(evt) {
    evt.preventDefault();
    const drink = {
      id: 6,
      name: "Adrenaline",
      price: 16000,
      categoryId: 4,
      img: "https://dostavo4ka.uz/upload-file/2021/05/05/1606/750x750-ee66ff62-3854-4e56-96af-dfc1afcece61.jpg"
    };
    drinks.push(drink);
    setEnergyDrink(drinks);
    setShowModal(false);
  }
  // delete 
  function handleDelete(ind) {
    energyDrink.splice(ind, 1);
    setEnergyDrink([...energyDrink]);
  }
  // Edit 
  function handleEdit(id) {
    const findedObj = energyDrink.find(item => item.id == id);
    findedObj.name = "ASU";
    findedObj.price = 8000;
    findedObj.img = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR5x0i7eqGKCnT6MxuOLXajWmn5hVq_tTDdKQ&s";
    setEnergyDrink([...energyDrink]);
  }

  return (
    <>
      <div className="p-5">
        <div className="flex items-center gap-7.5">
          <input onChange={(evt) => filterDrink(evt, "search")} className="border border-black rounded-md w-50"type="text" placeholder="Search name"
          />
          <select onChange={(evt) => filterDrink(evt)} className="border border-black rounded-md w-50">
            {[{ id: 0, name: "All" }, ...category].map(item => <option key={item.id} value={item.id}>{item.name}</option> )}
          </select>
          <button onClick={() => setShowModal(true)} className="bg-blue-700 text-white font-bold p-2 rounded-md">
            Create
          </button>
        </div>
        <ul className="flex justify-center flex-wrap gap-10 mt-10">
          {energyDrink.map((item, index) => (
            
            <li onDoubleClick={() => handleDelete(index)} key={item.id}className="w-75 bg-slate-200 rounded-md p-2">
              <img className="h-50 object-contain" src={item.img} alt={item.name} width={300}/>
              <h2>{item.name} - {item.price}</h2>
              <button onClick={() => handleEdit(item.id)}>Edit</button>
            </li>
          ))}
        </ul>
       <div id="wrapper" onClick={(evt) => evt.target.id === "wrapper" && setShowModal(false)} className={`fixed inset-0 flex items-center justify-center  bg-[#00000090] backdrop-blur-sm  duration-300 ${showModal ? "scale-100" : "scale-0"}`}>
       <div className="bg-white w-100 h-57.5 p-4 rounded-2xl flex items-center justify-center">
    <form onSubmit={handleSubmit}>
      <button type="submit" className="bg-green-700 text-white font-bold px-6 py-2 rounded-md">
        Create
       </button>
      </form>
    </div>
  </div>
 </div>
    </>
  );
}

export default App;