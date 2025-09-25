import { v4 as uuidv4 } from "uuid"; // to generate unique folder name
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "../utils/supabase/client";

{/* Tsyyyyyy miassssssa */}


export default function CreateProperty() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    type: "",
    zone: "",
    budget: "",
    transaction: "",
    description: "",
    latitude: "",
    longitude: "",
  });

  const [imageFiles, setImageFiles] = useState<File[]>([]);
  const [uploading, setUploading] = useState(false);

  const handleChange = (e: { target: { name: any; value: any; }; }) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: { preventDefault: () => void; }) => {
    e.preventDefault();
    setUploading(true);

    // 1. Insert basic property info first (no image yet)
    const { data: property, error: insertError } = await supabase
      .from("properties")
      .insert({
        ...form,
        budget: Number(form.budget),
        latitude: form.latitude ? Number(form.latitude) : null,
        longitude: form.longitude ? Number(form.longitude) : null,
      })
      .select()
      .single();

    if (insertError) {
      alert("Error inserting property");
      setUploading(false);
      return;
    }

    const propertyId = property.id;
    const folderName = `public/${propertyId}`;
    const image_urls: string[] = [];

    // 2. Upload images
    for (const file of imageFiles) {
      const fileExt = file.name.split(".").pop();
      const fileName = `${uuidv4()}.${fileExt}`;
      const path = `${folderName}/${fileName}`;

      const { error: uploadError } = await supabase.storage
        .from("property-images")
        .upload(path, file);

      if (uploadError) {
        console.error(uploadError.message);
        continue;
      }

      const { data: { publicUrl } } = supabase.storage
        .from("property-images")
        .getPublicUrl(path);

      console.log("/*"+ publicUrl)

      image_urls.push(publicUrl);
    }
    console.log("/*/"+ image_urls)


    // 3. Update property with image URLs
    await supabase
      .from("properties")
      .update({ image_urls })
      .eq("id", propertyId);

    setUploading(false);
    navigate("/admin/dashboard");
  };

  return (
    <div className="max-w-xl mx-auto p-6 bg-white shadow rounded">
      <h2 className="text-2xl font-bold mb-4">Create New Property</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <input name="type" required className="input" placeholder="Type" onChange={handleChange} />
        <input name="zone" required className="input" placeholder="Zone" onChange={handleChange} />
        <input name="budget" required className="input" type="number" placeholder="Budget" onChange={handleChange} />
        <select name="transaction" required className="input" onChange={handleChange}>
          <option value="">Transaction Type</option>
          <option value="vente">Vente</option>
          <option value="location">Location</option>
        </select>
        <textarea name="description" className="input" placeholder="Description" rows={3} onChange={handleChange} />
        <input name="latitude" className="input" type="text" placeholder="Latitude" onChange={handleChange} />
        <input name="longitude" className="input" type="text" placeholder="Longitude" onChange={handleChange} />

        {/* MULTIPLE FILES */}
        <input
          type="file"
          multiple
          accept="image/*"
          className="input"
          onChange={(e) => setImageFiles(Array.from(e.target.files ?? []))}
        />

        <button type="submit" disabled={uploading} className="w-full bg-blue-600 text-white py-2 rounded">
          {uploading ? "Uploading..." : "Create Property"}
        </button>
      </form>
    </div>
  );
}
