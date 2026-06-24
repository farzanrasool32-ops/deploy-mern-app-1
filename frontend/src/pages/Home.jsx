import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { handleError, handleSuccess } from "../utils";
import { ToastContainer } from "react-toastify";

const Home = () => {
  const [loggedInUser, setLoggedInUser] = useState("");
  const [products, setProducts] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    setLoggedInUser(localStorage.getItem("loggedInUser"));
  }, []);

  const handleLogout = (e) => {
    localStorage.removeItem("token");
    localStorage.removeItem("loggedInUser");
    handleSuccess("User loggedout");
    setTimeout(() => {
      navigate("/login");
    }, 1000);
  };

  const fetchProducts = async () => {
    try {
      const url = "http://localhost:3000/products";
      const headers = {
        headers: {
          Authorization: localStorage.getItem("token"),
        },
      };
      const res = await fetch(url, headers);
      const result = await res.json();
      console.log(result);
      setProducts(result.products);
    } catch (error) {
      handleError(error.message);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  return (
    <div>
      <h1>{loggedInUser}</h1>
      <button onClick={handleLogout}>Logout</button>
      <div>
        {
        products?.map((item, index) => (
          <ul key={index}>
            <span>
              {item.name} : {item.price}
            </span>
          </ul>
        ))
        }
      </div>
      <ToastContainer />
    </div>
  );
};

export default Home;
