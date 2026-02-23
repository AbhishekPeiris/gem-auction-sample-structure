import { useState } from "react";

export default function ItemGallery({ images = [] }) {
  const [active, setActive] = useState(images[0]);

  if (!images.length) return null;

  return (
    <div className="space-y-4">
      <div className="w-full h-96 bg-gray-100 rounded-xl overflow-hidden">
        <img src={active} alt="Item" className="w-full h-full object-cover" />
      </div>

      <div className="flex space-x-2 overflow-x-auto">
        {images.map((img, index) => (
          <img
            key={index}
            src={img}
            alt="Thumbnail"
            onClick={() => setActive(img)}
            className={`h-20 w-20 object-cover rounded-lg cursor-pointer border ${
              active === img ? "border-blue-600" : "border-gray-200"
            }`}
          />
        ))}
      </div>
    </div>
  );
}
