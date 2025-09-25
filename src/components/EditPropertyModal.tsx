import { useState } from "react";
import { supabase } from "../utils/supabase/client";

export default function EditPropertyModal({ property, onClose, onUpdated }: any) {
  const [form, setForm] = useState({ 
    ...property,
    budget: property.budget || "", // Initialise comme string
    budget_type: "Ar/m²" // Valeur par défaut
  });
  const [loading, setLoading] = useState(false);

  const handleChange = (e: { target: { name: any; value: any; }; }) => {
    const { name, value } = e.target;
    setForm((prev: any) => ({ ...prev, [name]: value }));
  };

  const handleUpdate = async (e: { preventDefault: () => void; }) => {
    e.preventDefault();
    setLoading(true);

    // Validation simple du budget (chiffres uniquement)
    if (!/^[0-9]+$/.test(form.budget)) {
      alert("Veuillez entrer un budget valide (chiffres uniquement)");
      setLoading(false);
      return;
    }

    // Formatage du budget avec son type
    const budgetValue = `${form.budget} ${form.budget_type}`;
    const aboutOwnerValue = 'AIOS Properties';

    const { error } = form.id 
      ? await supabase
          .from("properties")
          .update({
            type: form.type,
            zone: form.zone,
            budget: budgetValue, // Envoi comme string
            transaction: form.transaction,
            description: form.description,
            latitude: form.latitude ? Number(form.latitude) : null,
            longitude: form.longitude ? Number(form.longitude) : null,
            aboutOwner: aboutOwnerValue,
            aboutAgent: form.aboutAgent
          })
          .eq("id", form.id)
      : await supabase
          .from("properties")
          .insert([{
            type: form.type,
            zone: form.zone,
            budget: budgetValue, // Envoi comme string
            transaction: form.transaction,
            description: form.description,
            latitude: form.latitude ? Number(form.latitude) : null,
            longitude: form.longitude ? Number(form.longitude) : null,
            aboutOwner: aboutOwnerValue,
            aboutAgent: form.aboutAgent
          }]);

    setLoading(false);
    if (error) {
      alert("Erreur lors de la mise à jour: " + error.message);
    } else {
      onUpdated();
      onClose();
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div className="bg-white p-6 rounded-lg w-full max-w-lg">
        <h2 className="text-xl font-semibold mb-4">
          {form.id ? "Modifier le bien" : "Ajouter un bien"}
        </h2>
        <form onSubmit={handleUpdate} className="space-y-3">
          <input
            name="type"
            value={form.type}
            onChange={handleChange}
            className="input"
            required
            placeholder="Type de bien"
          />
          <input
            name="zone"
            value={form.zone}
            onChange={handleChange}
            className="input"
            required
            placeholder="Zone"
          />
          <select
            name="transaction"
            value={form.transaction}
            onChange={handleChange}
            className="input"
            required
          >
            <option value="" disabled>Sélectionnez la transaction</option>
            <option value="vente">Vente</option>
            <option value="location">Location</option>
          </select>
          
          {/* Champ Budget */}
          <div className="flex items-center gap-2">
            <input
              name="budget"
              type="number"
              value={form.budget || ""}
              onChange={handleChange}
              className="input flex-grow"
              required
              placeholder="Budget"
              defaultValue="0"
              min="0"
              max="999999999"
              pattern="[0-9]*"
              style={{ minWidth: '200px' }}
            />
            <select
              name="budget_type"
              value={form.budget_type}
              onChange={handleChange}
              className="input"
              style={{ width: '120px' }}
              required
            >
              <option value="Ar/m²">Ar/m²</option>
              <option value="fmg²">Fmg/m²</option>
              <option value="€/m²">€/m²</option>
              <option value="$/m²">$/m²</option>
              <option value="Ar">Ar</option>
              <option value="€">€</option>
              <option value="$">$</option>
              <option value="fmg">Fmg</option>
            </select>
          </div>

          <textarea
            name="description"
            value={form.description || ""}
            onChange={handleChange}
            className="input"
            rows={3}
            placeholder="Description"
          />
          <input
            name="aboutOwner"
            type="hidden"
            value={form.aboutOwner || "AIOS Properties"}
            onChange={handleChange}
          />
          <textarea
            name="aboutAgent"
            value={form.aboutAgent || ""}
            onChange={handleChange}
            className="input"
            rows={3}
            placeholder="À propos de l'agent en charge (écrit par admin)"
          />
          <div className="flex justify-end gap-3 pt-2">
            <button type="button" onClick={onClose} className="px-4 py-2 bg-gray-200 rounded">
              Annuler
            </button>
            <button type="submit" className="px-4 py-2 bg-blue-600 text-white rounded" disabled={loading}>
              {loading ? "Mise à jour..." : "Enregistrer"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}