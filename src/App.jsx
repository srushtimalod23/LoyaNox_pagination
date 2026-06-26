import { useState } from "react";
import Pagination from "./components/Pagination";

export default function App() {
  const products = [
    "iPhone 15",
    "Samsung S24",
    "MacBook Air",
    "Dell XPS",
    "iPad Pro",
    "Apple Watch",
    "AirPods Pro",
    "Sony Headphones",
    "Gaming Mouse",
    "Mechanical Keyboard",
    "Monitor",
    "Webcam",
    "Printer",
    "Router",
    "SSD",
    "Power Bank",
    "Smart TV",
    "Speaker",
    "Drone",
    "Camera",
  ];

  const itemsPerPage = 4; //per page 4 items

  const [currentPage, setCurrentPage] = useState(1); //current page 1

  const totalPages = Math.ceil(
    products.length / itemsPerPage
  );

  const startIndex = (currentPage - 1) * itemsPerPage;

  const currentItems = products.slice(
    startIndex,
    startIndex + itemsPerPage
  );

  return (
    <div className="min-h-screen bg-slate-100 p-6">
      <div className="max-w-xl mx-auto bg-gray-100 p-6 rounded-xl shadow">
        <h1 className="text-3xl font-bold mb-6">
          Product List
        </h1>

        <div className="space-y-3">
          {currentItems.map((item, index) => (
            <div
              key={index}
              className="border rounded-lg p-4 hover:bg-slate-50"
            >
              {item}
            </div>
          ))}
        </div>

        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={setCurrentPage}
        />
      </div>
    </div>
  );

}