import Navbar from "@/components/NavBar";
import { people } from "./data";
import { getImageUrl } from "./utils";

function Contact() {
  const listItems = people.map((person) => (
    <li
      key={person.id}
      className="flex items-center gap-5 bg-white p-5 rounded-xl shadow-md hover:shadow-lg transition duration-300"
    >
      <img
        src={getImageUrl(person)}
        alt={person.name}
        className="w-20 h-20 rounded-full object-cover border-2 border-teal-600"
      />

      <div>
        <h2 className="text-xl font-bold text-gray-800">
          {person.name}
        </h2>

        <p className="text-teal-600 font-medium">
          {person.profession}
        </p>

        <p className="text-gray-600 mt-1">
          Known for <span className="font-semibold">{person.accomplishment}</span>
        </p>
      </div>
    </li>
  ));

  return (
    <section className="min-h-screen bg-teal-950 ">
      <Navbar />

      <div className="max-w-3xl mx-auto px-5">
        <h1 className="text-4xl font-bold text-white text-center mb-10">
          Scientists
        </h1>

        <ul className="space-y-6">
          {listItems}
        </ul>
      </div>
    </section>
  );
}
export default Contact;
