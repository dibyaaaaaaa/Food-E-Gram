import { Link } from "react-router-dom";
import RestaurantCard from "../../components/RestaurantCard";

const Home = () => {
  const categories = [
    {
      name: "Pizza",
      img: "https://images.unsplash.com/photo-1601924579537-260e1f0c4f43?auto=format&fit=crop&w=300&q=60",
    },
    {
      name: "Broast",
      img: "https://images.unsplash.com/photo-1553163147-622ab57e7c12?auto=format&fit=crop&w=300&q=60",
    },
    {
      name: "Chicken",
      img: "https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=300&q=60",
    },
    {
      name: "Burgers",
      img: "https://images.unsplash.com/photo-1550547660-e1025c6b85f3?auto=format&fit=crop&w=300&q=60",
    },
    {
      name: "Shakes",
      img: "https://images.unsplash.com/photo-1497034825429-c343d7c6a68f?auto=format&fit=crop&w=300&q=60",
    },
    {
      name: "Sandwich",
      img: "https://images.unsplash.com/photo-1603048297776-35906c41c0c2?auto=format&fit=crop&w=300&q=60",
    },
    {
      name: "Pasta",
      img: "https://images.unsplash.com/photo-1621996346565-67dd9c8b1001?auto=format&fit=crop&w=300&q=60",
    },
    {
      name: "Desserts",
      img: "https://images.unsplash.com/photo-1589302168068-964664d93dc0?auto=format&fit=crop&w=300&q=60",
    },
  ];

  return (
    <>
      <div className="w-full min-h-screen bg-gray-50">

        {/* NAVBAR */}
        <nav className="flex justify-between items-center px-10 py-4 shadow bg-white">
          <h1 className="text-3xl font-extrabold text-yellow-600">Foodio</h1>

          <Link to="/user/login">
            <button className="bg-yellow-600 text-white px-4 py-2 rounded-lg hover:bg-yellow-700 transition">
              Login / Sign In
            </button>
          </Link>
        </nav>

        {/* HERO SECTION */}
        <section className="relative w-full h-[420px]">
          <img
            src="https://images.unsplash.com/photo-1606755962773-0c9f1c6abb91?auto=format&fit=crop&w=1400&q=60"
            alt="Hero"
            className="w-full h-full object-cover brightness-75"
          />

          <div className="absolute inset-0 flex flex-col justify-center items-center text-center text-white px-6">
            <h2 className="text-4xl md:text-5xl font-bold drop-shadow-lg">
              Order Healthy and Fresh Food Anytime
            </h2>
            <p className="text-lg mt-3 opacity-90">Delicious meals delivered to your door</p>

            {/* Search Bar */}
            <div className="bg-white w-[90%] md:w-[50%] mt-6 rounded-lg shadow flex overflow-hidden">
              <input
                type="text"
                placeholder="Search for food or restaurants..."
                className="flex-1 px-4 py-3 text-gray-700 outline-none"
              />
              <button className="bg-yellow-600 text-white px-6 hover:bg-yellow-700">
                Search
              </button>
            </div>
          </div>
        </section>

        {/* CATEGORIES */}
        <section className="py-12 px-6 text-center">
          <h2 className="text-3xl font-bold mb-8">Our Categories</h2>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6">
            {categories.map((cat, i) => (
              <div
                key={i}
                className="flex flex-col items-center shadow-lg rounded-xl p-4 bg-white hover:shadow-xl transition cursor-pointer"
              >
                <img
                  src={cat.img}
                  className="w-20 h-20 rounded-full object-cover mb-3"
                  alt={cat.name}
                />
                <p className="font-semibold text-gray-800">{cat.name}</p>
              </div>
            ))}
          </div>
        </section>

        {/* FEATURED RESTAURANTS */}
        <section className="px-6 py-10">
          <h2 className="text-3xl font-bold mb-6">Most Featured Restaurants</h2>

          <div className="flex gap-4 overflow-x-auto pb-4 hide-scrollbar">
            {[1, 2, 3, 4, 5].map((i) => (
              <img
                key={i}
                src={`https://source.unsplash.com/random/400x300/?restaurant,food,${i}`}
                className="w-72 h-48 object-cover rounded-xl shadow-md hover:scale-105 transition"
              />
            ))}
          </div>
        </section>

        {/* POPULAR RESTAURANTS */}
        <section className="px-6 py-10">
          <h2 className="text-3xl font-bold mb-6">Popular Restaurants</h2>
          <RestaurantCard />
        </section>

      </div>

      {/* FOOTER */}
      <footer className="bg-gray-900 text-white py-6 text-center">
        <p>© 2025 Foodio. All rights reserved.</p>
      </footer>
    </>
  );
};

export default Home;
