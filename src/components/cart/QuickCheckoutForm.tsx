"use client";

import { Heart } from "lucide-react";
import { useState } from "react";
import styles from "./QuickCheckoutForm.module.css";
import { handleCheckout } from "@/app/actions";

const WILAYAS = [
  "1 - Adrar", "2 - Chlef", "3 - Laghouat", "4 - Oum El Bouaghi", "5 - Batna",
  "6 - Béjaïa", "7 - Biskra", "8 - Béchar", "9 - Blida", "10 - Bouira",
  "11 - Tamanrasset", "12 - Tébessa", "13 - Tlemcen", "14 - Tiaret", "15 - Tizi Ouzou",
  "16 - Alger", "17 - Djelfa", "18 - Jijel", "19 - Sétif", "20 - Saïda",
  "21 - Skikda", "22 - Sidi Bel Abbès", "23 - Annaba", "24 - Guelma", "25 - Constantine",
  "26 - Médéa", "27 - Mostaganem", "28 - M'Sila", "29 - Mascara", "30 - Ouargla",
  "31 - Oran", "32 - El Bayadh", "33 - Illizi", "34 - Bordj Bou Arréridj", "35 - Boumerdès",
  "36 - El Tarf", "37 - Tindouf", "38 - Tissemsilt", "39 - El Oued", "40 - Khenchela",
  "41 - Souk Ahras", "42 - Tipaza", "43 - Mila", "44 - Aïn Defla", "45 - Naâma",
  "46 - Aïn Témouchent", "47 - Ghardaïa", "48 - Relizane", "49 - El M'Ghair",
  "50 - El Meniaa", "51 - Ouled Djellal", "52 - Bordj Badji Mokhtar", "53 - Béni Abbès",
  "54 - Timimoun", "55 - Touggourt", "56 - Djanet", "57 - In Salah", "58 - In Guezzam"
];

export default function QuickCheckoutForm({
  product
}: {
  product: any;
}) {
  const [nom, setNom] = useState("");
  const [tel, setTel] = useState("");
  const [taille, setTaille] = useState("Taille 1 [34-36-38]");
  const [livraisonType, setLivraisonType] = useState("domicile");
  const [wilaya, setWilaya] = useState("");
  const [quantite, setQuantite] = useState(1);
  const [adresse, setAdresse] = useState("");
  const [notes, setNotes] = useState("");
  const [loading, setLoading] = useState(false);

  const basePrice = parseFloat(product.price?.amount || "4500.00");
  const shippingPrice = 0.00;
  const total = (basePrice * quantite) + shippingPrice;

  const handleSubmit = async (e: any) => {
    e.preventDefault();
    setLoading(true);
    
    // Here we simulate the COD order creation
    console.log({ nom, tel, taille, livraisonType, wilaya, quantite, adresse, notes, total });
    
    setTimeout(() => {
      alert("Votre commande a été passée avec succès ! (COD Test)");
      setLoading(false);
    }, 1500);
  };

  return (
    <div className={styles.formContainer}>
      <div className={styles.headerSection}>
        <div className={styles.priceRow}>
          <p className={styles.price}>{basePrice.toFixed(2)} DA</p>
          <p className={styles.likes}>0 J'aime <Heart size={16} /></p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className={styles.checkoutForm}>
        <div className={styles.formGroup}>
          <label>Nom complet</label>
          <input type="text" placeholder="أدخل اسمك" required value={nom} onChange={e => setNom(e.target.value)} />
        </div>

        <div className={styles.formGroup}>
          <label>Numéro de téléphone</label>
          <input type="tel" placeholder="05XXXXXXXX" required value={tel} onChange={e => setTel(e.target.value)} dir="ltr" />
        </div>

        <div className={styles.formGroup}>
          <label>Taille</label>
          <div className={styles.radioGroupVertical}>
            <label className={styles.radioLabel}>
              <input type="radio" name="taille" checked={taille === "Taille 1 [34-36-38]"} onChange={() => setTaille("Taille 1 [34-36-38]")} />
              Taille 1 [34-36-38]
            </label>
            <label className={styles.radioLabel}>
              <input type="radio" name="taille" checked={taille === "Taille 2 [40-42-44]"} onChange={() => setTaille("Taille 2 [40-42-44]")} />
              Taille 2 [40-42-44]
            </label>
          </div>
        </div>

        <div className={styles.formGroup}>
          <label>Type de livraison</label>
          <div className={styles.radioGroupVertical}>
            <label className={styles.radioLabel}>
              <input type="radio" name="livraison" checked={livraisonType === "domicile"} onChange={() => setLivraisonType("domicile")} />
              Livraison à domicile
            </label>
            <label className={styles.radioLabel}>
              <input type="radio" name="livraison" checked={livraisonType === "point"} onChange={() => setLivraisonType("point")} />
              Récupération au point de retrait
            </label>
          </div>
        </div>

        <div className={styles.formGroup}>
          <label>Wilaya</label>
          <select required value={wilaya} onChange={e => setWilaya(e.target.value)}>
            <option value="" disabled>Choisir la wilaya</option>
            {WILAYAS.map(w => <option key={w} value={w}>{w}</option>)}
          </select>
        </div>

        <div className={styles.formGroup}>
          <label>Quantité</label>
          <div className={styles.quantityPicker}>
            <button type="button" onClick={() => setQuantite(Math.max(1, quantite - 1))}>-</button>
            <span>{quantite}</span>
            <button type="button" onClick={() => setQuantite(quantite + 1)}>+</button>
          </div>
        </div>

        <div className={styles.formGroup}>
          <label>Lieu de livraison spécifique</label>
          <input type="text" placeholder="مثلاً: العنوان... (اختياري)" value={adresse} onChange={e => setAdresse(e.target.value)} dir="rtl" />
        </div>

        <div className={styles.formGroup}>
          <label>Notes sur la commande</label>
          <textarea placeholder="أي ملاحظات إضافية تود إخبارنا بها..." rows={3} value={notes} onChange={e => setNotes(e.target.value)} dir="rtl" />
        </div>

        <div className={styles.orderSummary}>
          <div className={styles.summaryRow}>
            <span>Prix de livraison:</span>
            <span>{shippingPrice.toFixed(2)} DA</span>
          </div>
          <div className={styles.summaryRowTotal}>
            <span>Total:</span>
            <span>{total.toFixed(2)} DA</span>
          </div>
        </div>

        <button 
          type="submit"
          className={styles.checkoutBtn} 
          disabled={loading}
        >
          {loading ? "Traitement..." : "Passer la commande maintenant"}
        </button>
      </form>
    </div>
  );
}
